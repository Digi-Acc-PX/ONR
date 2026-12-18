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
        filter: brightness(0.92);
      }
      [data-cms-field][contenteditable="true"]:focus {
        outline: 2px solid #2563EB !important;
        outline-offset: 4px !important;
        background: rgba(37, 99, 235, 0.05) !important;
      }
      [data-cms-section] {
        position: relative;
      }
      [data-cms-section]:hover {
        outline: 1px dashed rgba(37, 99, 235, 0.45);
        outline-offset: -2px;
      }
    `;
    document.head.appendChild(style);

    // Ensure every text/image in <main> is editable (fallback auto-tagging for elements without explicit data-cms-field)
    const autoNodes = document.querySelectorAll(
      "main h1, main h2, main h3, main h4, main p, main blockquote, main img"
    );
    let autoCounter = 0;
    autoNodes.forEach((node) => {
      const el = node as HTMLElement;
      if (el.hasAttribute("data-cms-field")) return;
      if (el.closest("form, .leaflet-container, button, select, [data-cms-ignore]")) return;
      el.setAttribute("data-cms-field", `auto:${el.tagName.toLowerCase()}:${autoCounter++}`);
    });

    // Hover label badge
    const hoverBadge = document.createElement("div");
    hoverBadge.style.cssText =
      "position:fixed;z-index:9998;pointer-events:none;display:none;padding:3px 8px;border-radius:6px;background:#2563EB;color:#fff;font-size:11px;font-weight:600;font-family:system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,0.2);";
    document.body.appendChild(hoverBadge);

    // Floating Image Toolbar + Resize Handle
    const imgToolbar = document.createElement("div");
    imgToolbar.style.cssText =
      "position:fixed;z-index:9999;display:none;align-items:center;gap:4px;padding:5px 8px;border-radius:10px;background:#0F172A;color:#fff;font-size:11px;font-weight:600;font-family:system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.15);";
    document.body.appendChild(imgToolbar);

    const resizeHandle = document.createElement("div");
    resizeHandle.title = "Drag to resize photo";
    resizeHandle.style.cssText =
      "position:fixed;z-index:9999;display:none;width:16px;height:16px;border-radius:4px;background:#2563EB;border:2px solid #fff;cursor:nwse-resize;box-shadow:0 2px 8px rgba(0,0,0,0.35);";
    document.body.appendChild(resizeHandle);

    // Floating Section Layout Bar
    const secToolbar = document.createElement("div");
    secToolbar.style.cssText =
      "position:fixed;z-index:9997;display:none;align-items:center;gap:4px;padding:4px 8px;border-radius:8px;background:#1E293B;color:#fff;font-size:11px;font-weight:600;font-family:system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,0.25);";
    document.body.appendChild(secToolbar);

    let selectedImg: HTMLImageElement | null = null;
    let selectedField = "";
    let activeSectionEl: HTMLElement | null = null;
    let draggingCrop = false;

    function mkBtn(label: string, onClick: (e: MouseEvent) => void, accent = false) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = `padding:3px 7px;border-radius:5px;border:none;cursor:pointer;font-size:11px;font-weight:600;background:${
        accent ? "#2563EB" : "rgba(255,255,255,0.12)"
      };color:#fff;white-space:nowrap;`;
      b.onmouseenter = () => {
        b.style.background = accent ? "#1D4ED8" : "rgba(255,255,255,0.22)";
      };
      b.onmouseleave = () => {
        b.style.background = accent ? "#2563EB" : "rgba(255,255,255,0.12)";
      };
      b.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick(e);
      };
      return b;
    }

    function positionImgOverlay() {
      if (!selectedImg) {
        imgToolbar.style.display = "none";
        resizeHandle.style.display = "none";
        return;
      }
      const r = selectedImg.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) {
        imgToolbar.style.display = "none";
        resizeHandle.style.display = "none";
        return;
      }
      imgToolbar.style.display = "flex";
      imgToolbar.style.flexWrap = "wrap";
      imgToolbar.style.maxWidth = "calc(100vw - 16px)";
      imgToolbar.style.left = `${Math.max(8, Math.min(window.innerWidth - 520, r.left))}px`;
      imgToolbar.style.top = `${Math.max(8, r.top - 42)}px`;

      resizeHandle.style.display = "block";
      resizeHandle.style.left = `${r.right - 8}px`;
      resizeHandle.style.top = `${r.bottom - 8}px`;
    }

    function ensureScrim(imgCol: HTMLElement): HTMLElement {
      let scrim = imgCol.querySelector("[data-cms-scrim='true']") as HTMLElement | null;
      if (!scrim) {
        scrim = document.createElement("div");
        scrim.setAttribute("data-cms-scrim", "true");
        scrim.style.position = "absolute";
        scrim.style.inset = "0";
        scrim.style.pointerEvents = "none";
        scrim.style.zIndex = "1";
        imgCol.appendChild(scrim);
      }
      return scrim;
    }

    function applyOverlayPreview(
      field: string,
      overlay: "dark" | "light" | "glass" | "none",
      post = true
    ) {
      if (!selectedImg) return;
      const section = selectedImg.closest("section") as HTMLElement | null;
      const grid = selectedImg.closest(".grid") as HTMLElement | null;
      const imgCol = selectedImg.parentElement;
      const textCol = grid
        ? (Array.from(grid.children).find((c) => c !== imgCol) as HTMLElement | undefined)
        : undefined;

      if (imgCol) {
        const scrim = ensureScrim(imgCol);
        if (overlay === "dark") {
          scrim.style.background =
            "linear-gradient(120deg, rgba(8,15,26,0.84) 0%, rgba(15,23,42,0.62) 55%, rgba(15,23,42,0.42) 100%)";
          if (section) section.style.color = "#FFFFFF";
          if (textCol) {
            textCol.style.background = "";
            textCol.style.backdropFilter = "";
            textCol.style.padding = "";
            textCol.style.borderRadius = "";
          }
        } else if (overlay === "light") {
          scrim.style.background =
            "linear-gradient(120deg, rgba(255,255,255,0.92) 0%, rgba(248,250,252,0.82) 60%, rgba(255,255,255,0.68) 100%)";
          if (section) section.style.color = "#0F172A";
          if (textCol) {
            textCol.style.background = "";
            textCol.style.backdropFilter = "";
            textCol.style.padding = "";
            textCol.style.borderRadius = "";
          }
        } else if (overlay === "glass") {
          scrim.style.background = "rgba(15,23,42,0.18)";
          if (section) section.style.color = "#0F172A";
          if (textCol) {
            textCol.style.background = "rgba(255,255,255,0.88)";
            textCol.style.backdropFilter = "blur(12px)";
            textCol.style.padding = "2rem";
            textCol.style.borderRadius = "1rem";
          }
        } else {
          scrim.style.background = "transparent";
          if (section) section.style.color = "";
          if (textCol) {
            textCol.style.background = "";
            textCol.style.backdropFilter = "";
            textCol.style.padding = "";
            textCol.style.borderRadius = "";
          }
        }
      }

      if (post) {
        window.parent.postMessage(
          { type: "CMS_IMAGE_STYLE", field, imageOverlay: overlay },
          "*"
        );
      }
    }

    function applyPlacementPreview(field: string, pos: "left" | "right" | "top" | "background") {
      if (!selectedImg) return;
      const section = selectedImg.closest("section") as HTMLElement | null;
      const grid = selectedImg.closest(".grid") as HTMLElement | null;
      const imgCol = selectedImg.parentElement;

      if (pos === "background" && section && imgCol) {
        section.style.position = "relative";
        section.style.overflow = "hidden";
        imgCol.style.position = "absolute";
        imgCol.style.inset = "0";
        imgCol.style.zIndex = "0";
        imgCol.style.width = "100%";
        imgCol.style.height = "100%";
        selectedImg.style.width = "100%";
        selectedImg.style.height = "100%";
        selectedImg.style.borderRadius = "0";
        if (grid) {
          grid.style.position = "relative";
          grid.style.zIndex = "10";
          const cols = Array.from(grid.children) as HTMLElement[];
          const textCol = cols.find((c) => c !== imgCol);
          if (textCol) textCol.style.gridColumn = "1 / -1";
        }
        applyOverlayPreview(field, "dark", false);
        window.parent.postMessage(
          { type: "CMS_IMAGE_STYLE", field, imagePosition: pos, imageOverlay: "dark" },
          "*"
        );
        setTimeout(positionImgOverlay, 30);
        return;
      } else {
        if (imgCol) {
          imgCol.style.position = "";
          imgCol.style.inset = "";
          imgCol.style.zIndex = "";
          imgCol.style.width = "";
          imgCol.style.height = "";
          const scrim = imgCol.querySelector("[data-cms-scrim='true']") as HTMLElement | null;
          if (scrim) scrim.remove();
        }
        if (section) section.style.color = "";
        selectedImg.style.borderRadius = "";
        if (grid && imgCol) {
          grid.style.position = "";
          grid.style.zIndex = "";
          const cols = Array.from(grid.children) as HTMLElement[];
          if (cols.length === 2) {
            const textCol = cols.find((c) => c !== imgCol);
            if (textCol) {
              textCol.style.background = "";
              textCol.style.backdropFilter = "";
              textCol.style.padding = "";
              textCol.style.borderRadius = "";
              if (pos === "left") {
                imgCol.style.order = "1";
                textCol.style.order = "2";
                imgCol.style.gridColumn = "";
                textCol.style.gridColumn = "";
              } else if (pos === "right") {
                textCol.style.order = "1";
                imgCol.style.order = "2";
                imgCol.style.gridColumn = "";
                textCol.style.gridColumn = "";
              } else if (pos === "top") {
                imgCol.style.order = "1";
                textCol.style.order = "2";
                imgCol.style.gridColumn = "1 / -1";
                textCol.style.gridColumn = "1 / -1";
              }
            }
          }
        }
      }
      window.parent.postMessage(
        { type: "CMS_IMAGE_STYLE", field, imagePosition: pos },
        "*"
      );
      setTimeout(positionImgOverlay, 30);
    }

    function applyScalePreview(field: string, pct: number) {
      if (!selectedImg) return;
      selectedImg.style.width = `${pct}%`;
      selectedImg.style.marginLeft = pct < 100 ? "auto" : "";
      selectedImg.style.marginRight = pct < 100 ? "auto" : "";
      window.parent.postMessage({ type: "CMS_IMAGE_STYLE", field, imageScale: pct }, "*");
      setTimeout(positionImgOverlay, 30);
    }

    function applyOpacityPreview(field: string, pct: number) {
      if (!selectedImg) return;
      selectedImg.style.opacity = String(pct / 100);
      window.parent.postMessage({ type: "CMS_IMAGE_STYLE", field, imageOpacity: pct }, "*");
    }

    function applyBlurPreview(field: string, px: number) {
      if (!selectedImg) return;
      selectedImg.style.filter = px > 0 ? `blur(${px}px)` : "";
      window.parent.postMessage({ type: "CMS_IMAGE_STYLE", field, imageBlur: px }, "*");
    }

    function selectImage(img: HTMLImageElement, field: string) {
      selectedImg = img;
      selectedField = field;
      imgToolbar.innerHTML = "";
      imgToolbar.appendChild(
        mkBtn(
          "Change Photo",
          () => {
            window.parent.postMessage(
              { type: "CMS_IMAGE_CLICK", field, currentSrc: img.getAttribute("src") || "" },
              "*"
            );
          },
          true
        )
      );
      imgToolbar.appendChild(mkBtn("Left", () => applyPlacementPreview(field, "left")));
      imgToolbar.appendChild(mkBtn("Right", () => applyPlacementPreview(field, "right")));
      imgToolbar.appendChild(mkBtn("Top", () => applyPlacementPreview(field, "top")));
      imgToolbar.appendChild(mkBtn("Fill", () => applyPlacementPreview(field, "background")));
      imgToolbar.appendChild(mkBtn("S", () => applyScalePreview(field, 60)));
      imgToolbar.appendChild(mkBtn("M", () => applyScalePreview(field, 80)));
      imgToolbar.appendChild(mkBtn("L", () => applyScalePreview(field, 100)));
      imgToolbar.appendChild(mkBtn("100%", () => applyOpacityPreview(field, 100)));
      imgToolbar.appendChild(mkBtn("70%", () => applyOpacityPreview(field, 70)));
      imgToolbar.appendChild(mkBtn("35%", () => applyOpacityPreview(field, 35)));
      imgToolbar.appendChild(mkBtn("No Blur", () => applyBlurPreview(field, 0)));
      imgToolbar.appendChild(mkBtn("Soft Blur", () => applyBlurPreview(field, 6)));
      imgToolbar.appendChild(mkBtn("Glass Blur", () => applyBlurPreview(field, 14)));
      imgToolbar.appendChild(mkBtn("Dark Scrim", () => applyOverlayPreview(field, "dark")));
      imgToolbar.appendChild(mkBtn("Light Frost", () => applyOverlayPreview(field, "light")));
      imgToolbar.appendChild(mkBtn("Glass Card", () => applyOverlayPreview(field, "glass")));
      imgToolbar.appendChild(mkBtn("Clear", () => applyOverlayPreview(field, "none")));
      imgToolbar.appendChild(
        mkBtn(draggingCrop ? "Done Pan" : "Pan Crop", () => {
          draggingCrop = !draggingCrop;
          img.style.cursor = draggingCrop ? "grab" : "pointer";
          selectImage(img, field);
        })
      );
      imgToolbar.appendChild(
        mkBtn("Reset", () => {
          img.style.width = "";
          img.style.height = "";
          img.style.maxHeight = "";
          img.style.opacity = "";
          img.style.filter = "";
          img.style.objectPosition = "";
          img.style.marginLeft = "";
          img.style.marginRight = "";
          applyPlacementPreview(field, "right");
          window.parent.postMessage(
            {
              type: "CMS_IMAGE_STYLE",
              field,
              imageScale: 100,
              imageHeight: 0,
              imageOpacity: 100,
              imageBlur: 0,
              imageFocal: "50% 50%",
              imagePosition: "right",
            },
            "*"
          );
          setTimeout(positionImgOverlay, 30);
        })
      );
      positionImgOverlay();
    }

    function showSectionToolbar(sec: HTMLElement) {
      const secId = sec.getAttribute("data-cms-section");
      if (!secId) {
        secToolbar.style.display = "none";
        return;
      }
      activeSectionEl = sec;
      const r = sec.getBoundingClientRect();
      secToolbar.innerHTML = "";
      const tag = document.createElement("span");
      tag.textContent = secId.replace("about-", "").toUpperCase();
      tag.style.cssText = "color:#93C5FD;font-size:10px;letter-spacing:0.08em;margin-right:4px;";
      secToolbar.appendChild(tag);

      if (secId !== "hero") {
        secToolbar.appendChild(
          mkBtn("↑", () => {
            window.parent.postMessage(
              { type: "CMS_SECTION_MOVE", sectionId: secId, direction: -1 },
              "*"
            );
          })
        );
        secToolbar.appendChild(
          mkBtn("↓", () => {
            window.parent.postMessage(
              { type: "CMS_SECTION_MOVE", sectionId: secId, direction: 1 },
              "*"
            );
          })
        );
      }
      secToolbar.appendChild(
        mkBtn("Compact", () => {
          sec.style.paddingTop = "2.5rem";
          sec.style.paddingBottom = "2.5rem";
          window.parent.postMessage(
            { type: "CMS_SECTION_STYLE", sectionId: secId, sectionHeight: "compact" },
            "*"
          );
        })
      );
      secToolbar.appendChild(
        mkBtn("Normal", () => {
          sec.style.paddingTop = "";
          sec.style.paddingBottom = "";
          window.parent.postMessage(
            { type: "CMS_SECTION_STYLE", sectionId: secId, sectionHeight: "standard" },
            "*"
          );
        })
      );
      secToolbar.appendChild(
        mkBtn("Spacious", () => {
          sec.style.paddingTop = "6rem";
          sec.style.paddingBottom = "6rem";
          window.parent.postMessage(
            { type: "CMS_SECTION_STYLE", sectionId: secId, sectionHeight: "tall" },
            "*"
          );
        })
      );

      secToolbar.style.display = "flex";
      secToolbar.style.right = `${Math.max(12, window.innerWidth - r.right + 12)}px`;
      secToolbar.style.top = `${Math.max(8, r.top + 8)}px`;
    }

    // Drag-to-resize corner handle
    resizeHandle.addEventListener("mousedown", (e) => {
      if (!selectedImg) return;
      e.preventDefault();
      e.stopPropagation();
      const img = selectedImg;
      const field = selectedField;
      const startX = e.clientX;
      const startY = e.clientY;
      const startRect = img.getBoundingClientRect();
      const parentWidth = img.parentElement?.getBoundingClientRect().width || startRect.width;

      const onMove = (me: MouseEvent) => {
        const dx = me.clientX - startX;
        const dy = me.clientY - startY;
        const nextW = Math.max(180, Math.min(parentWidth, startRect.width + dx));
        const nextH = Math.max(150, Math.min(760, startRect.height + dy));
        const pct = Math.round((nextW / parentWidth) * 100);
        img.style.width = `${Math.min(100, Math.max(40, pct))}%`;
        img.style.height = `${Math.round(nextH)}px`;
        img.style.aspectRatio = "auto";
        positionImgOverlay();
      };

      const onUp = () => {
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
        const finalRect = img.getBoundingClientRect();
        const pct = Math.min(
          100,
          Math.max(40, Math.round((finalRect.width / parentWidth) * 100))
        );
        window.parent.postMessage(
          {
            type: "CMS_IMAGE_STYLE",
            field,
            imageScale: pct,
            imageHeight: Math.round(finalRect.height),
          },
          "*"
        );
      };

      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    });

    function onMouseOver(e: MouseEvent) {
      const sec = (e.target as HTMLElement | null)?.closest?.("[data-cms-section]") as HTMLElement | null;
      if (sec && sec !== activeSectionEl) {
        showSectionToolbar(sec);
      }
      const target = (e.target as HTMLElement | null)?.closest?.("[data-cms-field]") as HTMLElement | null;
      if (!target) {
        hoverBadge.style.display = "none";
        return;
      }
      const rect = target.getBoundingClientRect();
      hoverBadge.textContent =
        target.tagName === "IMG"
          ? "Click to resize, move, or change photo"
          : "Click to edit text";
      hoverBadge.style.display = "block";
      const badgeLeft =
        rect.width > 200 ? Math.max(8, rect.right - 132) : Math.max(8, rect.left);
      hoverBadge.style.left = `${badgeLeft}px`;
      hoverBadge.style.top = `${Math.max(8, rect.top - 26)}px`;
    }

    function onMouseOut(e: MouseEvent) {
      const related = (e.relatedTarget as HTMLElement | null)?.closest?.("[data-cms-field]");
      if (!related) hoverBadge.style.display = "none";
    }

    function onMouseDown(e: MouseEvent) {
      if (!draggingCrop || !selectedImg) return;
      if (e.target !== selectedImg) return;
      e.preventDefault();
      const img = selectedImg;
      const field = selectedField;
      const startX = e.clientX;
      const startY = e.clientY;
      const cur = (img.style.objectPosition || "50% 50%").split(" ");
      const baseX = parseFloat(cur[0]) || 50;
      const baseY = parseFloat(cur[1]) || 50;

      const onMove = (me: MouseEvent) => {
        const nx = Math.min(100, Math.max(0, Math.round(baseX - (me.clientX - startX) * 0.25)));
        const ny = Math.min(100, Math.max(0, Math.round(baseY - (me.clientY - startY) * 0.25)));
        img.style.objectPosition = `${nx}% ${ny}%`;
      };
      const onUp = () => {
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
        window.parent.postMessage(
          { type: "CMS_IMAGE_STYLE", field, imageFocal: img.style.objectPosition || "50% 50%" },
          "*"
        );
      };
      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    }

    function onClick(e: MouseEvent) {
      if ((e.target as HTMLElement)?.closest?.("[data-cms-overlay]") || imgToolbar.contains(e.target as Node) || secToolbar.contains(e.target as Node)) {
        return;
      }
      const target = (e.target as HTMLElement | null)?.closest?.("[data-cms-field]") as HTMLElement | null;
      if (!target) {
        selectedImg = null;
        positionImgOverlay();
        return;
      }
      const field = target.getAttribute("data-cms-field");
      if (!field) return;

      e.preventDefault();
      e.stopPropagation();

      if (target.tagName === "IMG") {
        selectImage(target as HTMLImageElement, field);
        return;
      }

      selectedImg = null;
      positionImgOverlay();

      if (target.getAttribute("contenteditable") !== "true") {
        target.setAttribute("contenteditable", "true");
        target.focus();

        const syncText = () => {
          window.parent.postMessage(
            { type: "CMS_FIELD_UPDATE", field, value: target.innerText.trim() },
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

    function onScroll() {
      positionImgOverlay();
      if (activeSectionEl) showSectionToolbar(activeSectionEl);
    }

    function onMessage(e: MessageEvent) {
      if (e.data?.type === "CMS_APPLY_IMAGE" && e.data.field && e.data.url) {
        const els = document.querySelectorAll(`img[data-cms-field="${e.data.field}"]`);
        els.forEach((el) => {
          (el as HTMLImageElement).src = e.data.url;
        });
      }
    }

    let dropHighlightSec: HTMLElement | null = null;
    function onDragOver(e: DragEvent) {
      e.preventDefault();
      const sec = (e.target as HTMLElement | null)?.closest?.("[data-cms-section]") as HTMLElement | null;
      if (dropHighlightSec && dropHighlightSec !== sec) {
        dropHighlightSec.style.boxShadow = "";
      }
      if (sec) {
        sec.style.boxShadow = "inset 0 -4px 0 #2563EB";
        dropHighlightSec = sec;
      }
    }

    function onDrop(e: DragEvent) {
      e.preventDefault();
      if (dropHighlightSec) {
        dropHighlightSec.style.boxShadow = "";
        dropHighlightSec = null;
      }
      const raw = e.dataTransfer?.getData("application/x-onr-asset");
      if (!raw) return;
      const sec = (e.target as HTMLElement | null)?.closest?.("[data-cms-section]") as HTMLElement | null;
      try {
        const asset = JSON.parse(raw);
        window.parent.postMessage(
          {
            type: "CMS_DROP_ASSET",
            asset,
            afterSectionId: sec?.getAttribute("data-cms-section") || null,
          },
          "*"
        );
      } catch {
        // ignore invalid drag payload
      }
    }

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("click", onClick, true);
    document.addEventListener("dragover", onDragOver);
    document.addEventListener("drop", onDrop);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("message", onMessage);

    return () => {
      style.remove();
      hoverBadge.remove();
      imgToolbar.remove();
      resizeHandle.remove();
      secToolbar.remove();
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("dragover", onDragOver);
      document.removeEventListener("drop", onDrop);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("message", onMessage);
    };
  }, [isEditMode]);

  return null;
}
