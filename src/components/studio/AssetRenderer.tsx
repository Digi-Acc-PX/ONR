"use client";

import React from "react";
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Compass,
  Cpu,
  Download,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  Plane,
  Play,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  Truck,
  Utensils,
} from "lucide-react";
import type { AssetProps, CanvasElement, DesignAssetDefinition } from "@/lib/assets/asset-types";

interface AssetRendererProps {
  asset: DesignAssetDefinition | CanvasElement;
  compact?: boolean;
  editable?: boolean;
  onUpdateProps?: (patch: Partial<AssetProps>) => void;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Briefcase,
  ShoppingBag,
  Share2,
  Compass,
  Cpu,
  TrendingUp,
  GraduationCap,
  Utensils,
  Plane,
  HeartPulse,
};

function shadowClass(shadow?: AssetProps["shadow"]) {
  if (shadow === "soft") return "shadow-sm";
  if (shadow === "medium") return "shadow-md";
  if (shadow === "strong") return "shadow-xl";
  return "";
}

export function AssetRenderer({
  asset,
  compact = false,
  editable = false,
  onUpdateProps,
}: AssetRendererProps) {
  const p: AssetProps = "defaultProps" in asset ? asset.defaultProps : asset.props;
  const assetType = asset.assetType;
  const assetId = "id" in asset ? asset.id : asset.assetId;

  const wrapperStyle: React.CSSProperties = {
    opacity: p.opacity !== undefined ? p.opacity / 100 : 1,
    transform: p.rotation ? `rotate(${p.rotation}deg)` : undefined,
    fontFamily: p.fontFamily ? `"${p.fontFamily}", sans-serif` : undefined,
  };

  // A. TEXT ASSETS
  if (asset.category === "text") {
    const isGradient = assetType === "text_gradient";
    const isOutline = assetType === "text_outline";
    const isQuote = assetType === "text_quote";

    return (
      <div
        style={{
          ...wrapperStyle,
          backgroundColor: p.bgColor && !isGradient ? p.bgColor : undefined,
          borderRadius: p.borderRadius ? `${p.borderRadius}px` : undefined,
          borderLeft: isQuote ? `4px solid ${p.borderColor || "#24547A"}` : undefined,
          border: !isQuote && p.borderWidth ? `${p.borderWidth}px solid ${p.borderColor || "#CBD5E1"}` : undefined,
          padding: p.padding ? `${compact ? Math.min(p.padding, 10) : p.padding}px` : undefined,
          textAlign: p.textAlign || "left",
        }}
      >
        {editable && onUpdateProps ? (
          <input
            type="text"
            value={p.text || ""}
            onChange={(e) => onUpdateProps({ text: e.target.value })}
            style={{
              fontSize: `${compact ? Math.min(p.fontSize || 18, 20) : p.fontSize || 24}px`,
              fontWeight: p.fontWeight || "600",
              lineHeight: p.lineHeight || 1.25,
              letterSpacing: p.letterSpacing ? `${p.letterSpacing}px` : undefined,
              color: isGradient ? "transparent" : p.textColor || "#0F172A",
              backgroundImage: isGradient ? p.gradient || "linear-gradient(90deg, #2563EB, #9333EA)" : undefined,
              WebkitBackgroundClip: isGradient ? "text" : undefined,
              WebkitTextStroke: isOutline ? `1.5px ${p.textColor || "#0F172A"}` : undefined,
            }}
            className="w-full border border-transparent bg-transparent outline-none focus:border-blue-400"
          />
        ) : (
          <div
            style={{
              fontSize: `${compact ? Math.min(p.fontSize || 18, 18) : p.fontSize || 24}px`,
              fontWeight: p.fontWeight || "600",
              lineHeight: p.lineHeight || 1.25,
              letterSpacing: p.letterSpacing ? `${p.letterSpacing}px` : undefined,
              color: isGradient ? "transparent" : isOutline ? "transparent" : p.textColor || "#0F172A",
              backgroundImage: isGradient ? p.gradient || "linear-gradient(90deg, #2563EB, #9333EA)" : undefined,
              WebkitBackgroundClip: isGradient ? "text" : undefined,
              WebkitTextStroke: isOutline ? `1.5px ${p.textColor || "#0F172A"}` : undefined,
            }}
            className={compact ? "line-clamp-2" : ""}
          >
            {p.text}
          </div>
        )}
        {p.subtitle && (
          <div className="mt-1 text-xs text-slate-500">{p.subtitle}</div>
        )}
      </div>
    );
  }

  // B. SHAPES
  if (asset.category === "shapes") {
    const fill = p.bgColor || "#24547A";
    const kind = p.shapeKind || "rect";
    return (
      <div style={wrapperStyle} className="flex items-center justify-center py-2">
        <svg viewBox="0 0 120 80" className={compact ? "h-14 w-24" : "h-24 w-36"}>
          {kind === "rect" && <rect x="10" y="12" width="100" height="56" fill={fill} />}
          {kind === "rounded_rect" && <rect x="10" y="12" width="100" height="56" rx="14" fill={fill} />}
          {kind === "circle" && <circle cx="60" cy="40" r="30" fill={fill} />}
          {kind === "ellipse" && <ellipse cx="60" cy="40" rx="48" ry="26" fill={fill} />}
          {kind === "triangle" && <polygon points="60,8 108,72 12,72" fill={fill} />}
          {kind === "polygon" && <polygon points="60,6 104,28 88,72 32,72 16,28" fill={fill} />}
          {kind === "star" && <polygon points="60,6 72,30 98,34 79,52 84,76 60,64 36,76 41,52 22,34 48,30" fill={fill} />}
          {kind === "hexagon" && <polygon points="60,6 98,24 98,56 60,74 22,56 22,24" fill={fill} />}
          {kind === "diamond" && <polygon points="60,6 106,40 60,74 14,40" fill={fill} />}
          {kind === "line" && <line x1="8" y1="40" x2="112" y2="40" stroke={fill} strokeWidth="5" strokeLinecap="round" />}
          {kind === "arrow" && (
            <g stroke={fill} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="40" x2="98" y2="40" />
              <polyline points="80,22 102,40 80,58" />
            </g>
          )}
          {kind === "curved_line" && <path d="M10,56 Q40,10 65,40 T110,24" stroke={fill} strokeWidth="4" fill="none" strokeLinecap="round" />}
          {kind === "blob" && <path d="M36,14 Q74,4 94,28 Q112,54 82,70 Q48,78 24,58 Q6,36 36,14 Z" fill={fill} />}
          {kind === "organic" && <path d="M25,22 C45,4 95,12 100,42 C104,68 58,78 30,66 C8,56 12,34 25,22 Z" fill={fill} />}
          {kind === "custom_svg" && <path d="M22,70 L22,38 A38,38 0 0,1 98,38 L98,70 Z" fill={fill} />}
        </svg>
      </div>
    );
  }

  // C. BUTTONS
  if (asset.category === "buttons") {
    const isGlass = p.variation === "glass";
    const isGradient = p.variation === "gradient";
    return (
      <div style={wrapperStyle} className="flex items-center justify-center py-1">
        <span
          className={`inline-flex items-center gap-2 transition hover:opacity-90 ${shadowClass(p.shadow)}`}
          style={{
            backgroundColor: isGradient ? undefined : isGlass ? "rgba(255,255,255,0.45)" : p.bgColor || "#24547A",
            backgroundImage: isGradient ? p.gradient || "linear-gradient(135deg, #4F46E5, #06B6D4)" : undefined,
            color: p.textColor || "#FFFFFF",
            border: `${p.borderWidth || (isGlass ? 1 : 0)}px solid ${p.borderColor || "rgba(255,255,255,0.5)"}`,
            borderRadius: `${p.borderRadius ?? 8}px`,
            padding: compact ? "8px 14px" : `${p.padding || 12}px ${(p.padding || 12) * 1.8}px`,
            fontSize: `${compact ? 12 : p.fontSize || 14}px`,
            fontWeight: p.fontWeight || "600",
            backdropFilter: isGlass ? "blur(10px)" : undefined,
          }}
        >
          {assetId === "btn-download" && <Download className="h-3.5 w-3.5" />}
          {assetId === "btn-add-cart" && <ShoppingBag className="h-3.5 w-3.5" />}
          {editable && onUpdateProps ? (
            <input
              type="text"
              value={p.buttonText || "Button"}
              onChange={(e) => onUpdateProps({ buttonText: e.target.value })}
              className="w-auto min-w-[60px] bg-transparent text-center outline-none"
              style={{ color: p.textColor || "#FFFFFF" }}
            />
          ) : (
            <span>{p.buttonText || "Button"}</span>
          )}
          {(assetId === "btn-arrow" || assetId === "btn-icon") && <ArrowRight className="h-3.5 w-3.5" />}
        </span>
      </div>
    );
  }

  // D. WEBSITE SECTIONS
  if (asset.category === "sections") {
    const isSplit = p.variation === "split";
    return (
      <div
        style={{
          ...wrapperStyle,
          backgroundColor: p.bgColor || "#FFFFFF",
          color: p.textColor || "#0F172A",
          borderRadius: `${p.borderRadius ?? 12}px`,
          padding: compact ? "12px" : `${p.padding || 24}px`,
        }}
        className={`border border-slate-200/80 ${shadowClass(p.shadow)}`}
      >
        <div className={isSplit && !compact ? "grid grid-cols-1 items-center gap-6 md:grid-cols-2" : "space-y-2"}>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
              {asset.name}
            </div>
            {editable && onUpdateProps ? (
              <input
                type="text"
                value={p.text || ""}
                onChange={(e) => onUpdateProps({ text: e.target.value })}
                className="mt-1 w-full bg-transparent font-heading text-xl font-semibold outline-none focus:bg-slate-50"
              />
            ) : (
              <div className={`mt-1 font-heading font-semibold ${compact ? "text-xs line-clamp-1" : "text-xl"}`}>
                {p.text}
              </div>
            )}
            <p className={`mt-1 text-slate-500 ${compact ? "text-[10px] line-clamp-2" : "text-sm"}`}>
              {p.subtitle}
            </p>
            {!compact && p.buttonText && (
              <span className="mt-3 inline-block rounded-lg bg-[var(--onr-deep-blue)] px-4 py-1.5 text-xs font-semibold text-white">
                {p.buttonText}
              </span>
            )}
          </div>
          {p.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.imageUrl}
              alt={p.text || asset.name}
              loading="lazy"
              className={`w-full rounded-lg object-cover ${compact ? "h-14" : "h-44"}`}
            />
          )}
        </div>
      </div>
    );
  }

  // E. CARDS
  if (asset.category === "cards") {
    const isGlass = p.variation === "glass";
    const isGradient = p.variation === "gradient";
    return (
      <div
        style={{
          ...wrapperStyle,
          backgroundColor: isGradient ? undefined : isGlass ? "rgba(255,255,255,0.65)" : p.bgColor || "#FFFFFF",
          backgroundImage: isGradient ? p.gradient || "linear-gradient(135deg, #4F46E5, #9333EA)" : undefined,
          color: p.textColor || "#0F172A",
          border: p.variation === "borderless" ? "none" : `${p.borderWidth ?? 1}px solid ${p.borderColor || "#E2E8F0"}`,
          borderRadius: `${p.borderRadius ?? 12}px`,
          padding: compact ? "10px" : `${p.padding || 16}px`,
          backdropFilter: isGlass ? "blur(12px)" : undefined,
        }}
        className={`space-y-2 ${shadowClass(p.shadow)}`}
      >
        {p.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.imageUrl}
            alt={p.text || asset.name}
            loading="lazy"
            className={`w-full rounded-lg object-cover ${compact ? "h-16" : "h-36"}`}
          />
        )}
        <div className={`font-semibold ${compact ? "text-xs line-clamp-1" : "text-base"}`}>{p.text}</div>
        {p.subtitle && (
          <div className={`opacity-75 ${compact ? "text-[10px] line-clamp-1" : "text-xs"}`}>{p.subtitle}</div>
        )}
        {!compact && p.buttonText && (
          <span className="inline-block rounded-md bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white">
            {p.buttonText}
          </span>
        )}
      </div>
    );
  }

  // F. ICONS & ILLUSTRATIONS
  if (asset.category === "icons") {
    const IconComp = ICON_MAP[p.iconName || "Briefcase"] || Sparkles;
    return (
      <div style={wrapperStyle} className="flex items-center justify-center py-2">
        <div
          className="inline-flex items-center justify-center"
          style={{
            backgroundColor: p.bgColor || "#EFF6FF",
            color: p.textColor || "#24547A",
            borderRadius: `${p.borderRadius ?? 12}px`,
            padding: compact ? "10px" : `${p.padding || 14}px`,
          }}
        >
          <IconComp className={compact ? "h-6 w-6" : "h-9 w-9"} />
        </div>
      </div>
    );
  }

  if (asset.category === "illustrations") {
    return (
      <div
        style={{
          ...wrapperStyle,
          backgroundColor: p.bgColor || "#EEF2FF",
          borderRadius: `${p.borderRadius ?? 14}px`,
        }}
        className="flex items-center justify-center p-4"
      >
        <svg viewBox="0 0 120 80" className={compact ? "h-14 w-24" : "h-28 w-44"}>
          <circle cx="42" cy="40" r="24" fill={p.textColor || "#4F46E5"} opacity="0.2" />
          <rect x="46" y="18" width="48" height="44" rx="10" fill={p.textColor || "#4F46E5"} opacity="0.85" />
          <circle cx="70" cy="36" r="8" fill="#FFFFFF" />
          <path d="M54,54 Q70,42 86,54" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // G. IMAGES
  if (asset.category === "images") {
    const isCircle = p.borderRadius && p.borderRadius >= 100;
    return (
      <div style={wrapperStyle} className="relative overflow-hidden">
        {p.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.imageUrl}
            alt={p.text || "Media"}
            loading="lazy"
            style={{ borderRadius: `${p.borderRadius ?? 12}px` }}
            className={`mx-auto object-cover ${
              isCircle ? (compact ? "h-16 w-16" : "h-36 w-36") : compact ? "h-20 w-full" : "h-48 w-full"
            }`}
          />
        ) : (
          <div className="flex h-24 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
            <ImageIcon className="h-6 w-6" />
          </div>
        )}
        {assetId === "img-video" && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow">
              <Play className="h-4 w-4 fill-slate-900" />
            </span>
          </span>
        )}
      </div>
    );
  }

  // H. ECOMMERCE
  if (asset.category === "ecommerce") {
    return (
      <div
        style={{
          ...wrapperStyle,
          backgroundColor: p.bgColor || "#FFFFFF",
          color: p.textColor || "#0F172A",
          border: `1px solid ${p.borderColor || "#E2E8F0"}`,
          borderRadius: `${p.borderRadius ?? 12}px`,
          padding: compact ? "10px" : `${p.padding || 16}px`,
        }}
        className="space-y-2"
      >
        {(assetId === "eco-showcase" || assetId === "eco-gallery" || assetId === "eco-add-cart" || assetId === "eco-zoom") && p.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.imageUrl} alt={p.text || "Product"} loading="lazy" className={`w-full rounded-lg object-cover ${compact ? "h-14" : "h-36"}`} />
        )}
        <div className="flex items-center justify-between gap-2">
          <span className={`font-semibold ${compact ? "text-xs line-clamp-1" : "text-sm"}`}>{p.text}</span>
          {p.discount && (
            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
              {p.discount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-slate-900">{p.price}</span>
          {p.comparePrice && <span className="text-slate-400 line-through">{p.comparePrice}</span>}
        </div>
        {!compact && (
          <div className="flex items-center justify-between pt-1">
            <span className="inline-flex items-center gap-1 text-[11px] text-amber-600">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {p.rating || 4.9}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-white">
              <ShoppingBag className="h-3 w-3" /> {p.buttonText || "Add to Cart"}
            </span>
          </div>
        )}
        {assetId === "eco-shipping" && !compact && (
          <div className="flex items-center gap-1.5 text-xs text-emerald-700">
            <Truck className="h-4 w-4" /> Free Express Shipping
          </div>
        )}
        {assetId === "eco-trust" && !compact && (
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> 100% Verified Checkout
          </div>
        )}
      </div>
    );
  }

  // I. FORMS
  if (asset.category === "forms") {
    return (
      <div
        style={{
          ...wrapperStyle,
          backgroundColor: p.bgColor || "#FFFFFF",
          border: `1px solid ${p.borderColor || "#CBD5E1"}`,
          borderRadius: `${p.borderRadius ?? 10}px`,
          padding: compact ? "10px" : `${p.padding || 14}px`,
        }}
        className="space-y-1.5"
      >
        <div className="text-xs font-semibold text-slate-700">{p.text}</div>
        {assetId === "frm-toggle" ? (
          <div className="inline-flex h-5 w-9 items-center rounded-full bg-emerald-500 p-0.5">
            <span className="ml-auto h-4 w-4 rounded-full bg-white shadow" />
          </div>
        ) : assetId === "frm-checkbox" || assetId === "frm-radio" ? (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-blue-600" /> {p.text}
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-400">
            {assetId === "frm-search" && <Search className="h-3.5 w-3.5" />}
            <span className="truncate">{p.subtitle || "Type here..."}</span>
          </div>
        )}
      </div>
    );
  }

  // J. BACKGROUNDS
  if (asset.category === "backgrounds") {
    const isDots = assetId === "bg-dots";
    const isGrid = assetId === "bg-grid";
    return (
      <div
        style={{
          ...wrapperStyle,
          backgroundColor: p.bgColor || "#EEF2FF",
          backgroundImage: isDots
            ? "radial-gradient(#94A3B8 1px, transparent 1px)"
            : isGrid
            ? "linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)"
            : p.gradient,
          backgroundSize: isDots || isGrid ? "14px 14px" : undefined,
          borderRadius: `${p.borderRadius ?? 14}px`,
          height: compact ? "72px" : p.height || "140px",
        }}
        className="flex items-end border border-slate-200/70 p-3"
      >
        <span className="rounded bg-white/85 px-2 py-0.5 text-[10px] font-semibold text-slate-700 backdrop-blur">
          {asset.name}
        </span>
      </div>
    );
  }

  // K. DATA VISUALIZATION
  const vals = p.chartValues || [42, 68, 54, 88, 95];
  return (
    <div
      style={{
        ...wrapperStyle,
        backgroundColor: p.bgColor || "#FFFFFF",
        border: `1px solid ${p.borderColor || "#E2E8F0"}`,
        borderRadius: `${p.borderRadius ?? 12}px`,
        padding: compact ? "10px" : `${p.padding || 16}px`,
      }}
      className="space-y-2"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-800">{p.text}</span>
        {p.chartKind === "counter" && <span className="text-sm font-bold text-blue-600">98.4%</span>}
      </div>
      {p.chartKind === "progress" ? (
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-3/4 rounded-full bg-[var(--onr-deep-blue)]" />
        </div>
      ) : p.chartKind === "steps" || p.chartKind === "milestone" ? (
        <div className="flex items-center gap-2 text-[11px] text-slate-600">
          {(p.items || ["Step 1", "Step 2", "Step 3"]).slice(0, 3).map((s, idx) => (
            <span key={idx} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5">
              <Check className="h-3 w-3 text-emerald-600" /> {s}
            </span>
          ))}
        </div>
      ) : (
        <div className={`flex items-end gap-1.5 ${compact ? "h-10" : "h-20"}`}>
          {vals.map((v, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-[var(--onr-deep-blue)]/85"
              style={{ height: `${v}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
