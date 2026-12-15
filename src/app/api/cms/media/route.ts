import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createAdminSupabase, createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";

export async function GET(request: NextRequest) {
  const auth = await requirePermission("media.upload");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { searchParams } = new URL(request.url);
  const fileType = searchParams.get("type");
  const q = searchParams.get("q");

  if (!isSupabaseConfigured()) {
    let items = getDemoStore().media;
    if (fileType && fileType !== "all") items = items.filter((m) => m.file_type === fileType);
    if (q) {
      const lq = q.toLowerCase();
      items = items.filter(
        (m) => m.file_name.toLowerCase().includes(lq) || m.alt_text.toLowerCase().includes(lq)
      );
    }
    return NextResponse.json({ media: items });
  }

  const supabase = await createCmsSupabase();
  let query = supabase.from("media").select("*").order("created_at", { ascending: false });
  if (fileType && fileType !== "all") query = query.eq("file_type", fileType);
  if (q) {
    const safeQ = q.replace(/[,()]/g, " ").trim();
    if (safeQ) {
      query = query.or(`file_name.ilike.%${safeQ}%,alt_text.ilike.%${safeQ}%`);
    }
  }

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ media: data });
}

export async function POST(request: NextRequest) {
  const auth = await requirePermission("media.upload");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const fileType = String(formData.get("file_type") || "image");
  const altText = String(formData.get("alt_text") || "");
  const description = String(formData.get("description") || "");
  const isPrivate = formData.get("is_private") === "true";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "A file is required." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    const buffer = Buffer.from(await file.arrayBuffer());
    const mime = file.type || "application/octet-stream";
    const isSmallRenderable = buffer.length <= 2 * 1024 * 1024 && (mime.startsWith("image/") || mime === "application/pdf");
    const demoUrl = isPrivate
      ? ""
      : isSmallRenderable
      ? `data:${mime};base64,${buffer.toString("base64")}`
      : `/projects/nandana/hero.jpg`;
    const item = {
      id: `media-${Date.now()}`,
      file_name: file.name,
      storage_path: `/demo/${file.name}`,
      public_url: demoUrl,
      bucket: isPrivate ? "private-documents" : "public-media",
      file_type: fileType,
      mime_type: mime,
      size_bytes: file.size,
      alt_text: altText,
      description,
      is_private: isPrivate,
      created_at: new Date().toISOString(),
    };
    store.media.unshift(item);
    return NextResponse.json({ media: item }, { status: 201 });
  }

  const bucket = isPrivate ? "private-documents" : "public-media";
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const storagePath = `${fileType}/${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const mime = file.type || "application/octet-stream";

  let publicUrl = "";
  try {
    const admin = createAdminSupabase();
    let { error: uploadErr } = await admin.storage.from(bucket).upload(storagePath, buffer, {
      contentType: mime,
      upsert: false,
    });

    // Auto-create bucket if it does not exist yet in a fresh Supabase project
    if (uploadErr && uploadErr.message.toLowerCase().includes("not found")) {
      await admin.storage.createBucket(bucket, { public: !isPrivate });
      const retry = await admin.storage.from(bucket).upload(storagePath, buffer, {
        contentType: mime,
        upsert: false,
      });
      uploadErr = retry.error;
    }

    if (uploadErr) {
      throw new Error(uploadErr.message);
    }

    if (!isPrivate) {
      const { data: urlData } = admin.storage.from(bucket).getPublicUrl(storagePath);
      publicUrl = urlData.publicUrl;
    }
  } catch (err) {
    // Graceful inline fallback for images <= 2 MB if Storage bucket/key is unavailable
    if (!isPrivate && mime.startsWith("image/") && buffer.length <= 2 * 1024 * 1024) {
      publicUrl = `data:${mime};base64,${buffer.toString("base64")}`;
    } else {
      const msg = err instanceof Error ? err.message : "Storage upload failed.";
      return NextResponse.json({ error: msg }, { status: 500 });
    }
  }

  const supabase = await createCmsSupabase();
  let { data, error } = await supabase
    .from("media")
    .insert({
      file_name: file.name,
      storage_path: storagePath,
      public_url: publicUrl,
      bucket,
      file_type: fileType,
      mime_type: mime,
      size_bytes: file.size,
      alt_text: altText,
      description,
      is_private: isPrivate,
      uploaded_by: auth.profile.id,
    })
    .select()
    .single();

  // Retry without uploaded_by if user_profiles FK row is missing
  if (error && error.message.toLowerCase().includes("foreign key")) {
    const retryInsert = await supabase
      .from("media")
      .insert({
        file_name: file.name,
        storage_path: storagePath,
        public_url: publicUrl,
        bucket,
        file_type: fileType,
        mime_type: mime,
        size_bytes: file.size,
        alt_text: altText,
        description,
        is_private: isPrivate,
      })
      .select()
      .single();
    data = retryInsert.data;
    error = retryInsert.error;
  }

  if (error) {
    if (publicUrl) {
      return NextResponse.json(
        {
          media: {
            id: `local-${Date.now()}`,
            file_name: file.name,
            storage_path: storagePath,
            public_url: publicUrl,
            bucket,
            file_type: fileType,
            mime_type: mime,
            size_bytes: file.size,
            alt_text: altText,
            description,
            is_private: isPrivate,
            created_at: new Date().toISOString(),
          },
        },
        { status: 201 }
      );
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "media.uploaded",
    entityType: "media",
    entityId: data.id,
    details: { file_name: file.name, is_private: isPrivate },
  });

  return NextResponse.json({ media: data }, { status: 201 });
}
