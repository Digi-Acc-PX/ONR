"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function CmsLiveEditBridge() {
  const searchParams = useSearchParams();
  const isEditMode = searchParams?.get("cms_edit") === "1";

  useEffect(() => {
    if (!isEditMode || typeof window === "undefined") return;

    const style = document.createElement("style");
    style.id = "cms-live-edit-styles";
    style.textContent = `
      [data-cms-field] {
        cursor: pointer !important;
        transition: outline 0.15s ease, filter 0.15s ease !important;
      }
      [data-cms-field]:hover {
        outline: 2px dashed #2563EB !important;
        outline-offset: 4px !important;
        border-radius: 4px;
      }
      img[data-cms-field]:hover {
        filter: brightness(0.88);
      }
      [data-cms-field][contenteditable="true"]:focus {
        outline: 2px solid #2563EB !important;
        outline-offset: 4px !important;
        background: rgba(37, 99, 235, 0.05) !important;
      }
    `;
    document.head.appendChild(style);

    const badge = document.createElement("div");
    badge.style.cssText =
      "position:fixed;z-index:9999;pointer-events:none;display:none;padding:3px 8px;border-radius:6px;background:#2563EB;color:#fff;font-size:11px;font-weight:600;font-family:system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,0.2);";
    document.body.appendChild(badge);

    function onMouseOver(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest?.("[data-cms-field]") as HTMLElement | null;
      if (!target) {
        badge.style.display = "none";
        return;
      }
      const rect = target.getBoundingClientRect();
      badge.textContent =
        target.tagName === "IMG" ? "Click to change photo" : "Click to edit text";
      badge.style.display = "block";
      badge.style.left = `${Math.max(8, rect.left)}px`;
      badge.style.top = `${Math.max(8, rect.top - 26)}px`;
    }

    function onMouseOut(e: MouseEvent) {
      const related = (e.relatedTarget as HTMLElement | null)?.closest?.("[data-cms-field]");
      if (!related) badge.style.display = "none";
    }

    function onClick(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest?.("[data-cms-field]") as HTMLElement | null;
      if (!target) return;
      const field = target.getAttribute("data-cms-field");
      if (!field) return;

      e.preventDefault();
      e.stopPropagation();

      if (target.tagName === "IMG") {
        window.parent.postMessage(
          {
            type: "CMS_IMAGE_CLICK",
            field,
            currentSrc: target.getAttribute("src") || "",
          },
          "*"
        );
        return;
      }

      if (target.getAttribute("contenteditable") !== "true") {
        target.setAttribute("contenteditable", "true");
        target.focus();

        const syncText = () => {
          window.parent.postMessage(
            {
              type: "CMS_FIELD_UPDATE",
              field,
              value: target.innerText.trim(),
            },
            "*"
          );
        };

        target.addEventListener("input", syncText);
        target.addEventListener(
          "blur",
          () => {
            syncText();
            target.removeAttribute("contenteditable");
          },
          { once: true }
        );
      }
    }

    function onMessage(e: MessageEvent) {
      if (e.data?.type === "CMS_APPLY_IMAGE" && e.data.field && e.data.url) {
        const els = document.querySelectorAll(`img[data-cms-field="${e.data.field}"]`);
        els.forEach((el) => {
          (el as HTMLImageElement).src = e.data.url;
        });
      }
    }

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    document.addEventListener("click", onClick, true);
    window.addEventListener("message", onMessage);

    return () => {
      style.remove();
      badge.remove();
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("message", onMessage);
    };
  }, [isEditMode]);

  return null;
}
