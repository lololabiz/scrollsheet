"use client";

// packages/scrollsheet/src/internal/theme-color.ts
import * as React from "react";
function parseColor(input) {
  let value = input.trim();
  if (!value)
    return null;
  if (value[0] === "#") {
    let hex = value.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      let nibble = (c) => Number.parseInt(c + c, 16), r = nibble(hex[0]), g = nibble(hex[1]), b = nibble(hex[2]), a = hex.length === 4 ? nibble(hex[3]) : 255;
      if ([r, g, b, a].some((n) => Number.isNaN(n)))
        return null;
      return { r, g, b, a: a / 255 };
    }
    if (hex.length === 6 || hex.length === 8) {
      let r = Number.parseInt(hex.slice(0, 2), 16), g = Number.parseInt(hex.slice(2, 4), 16), b = Number.parseInt(hex.slice(4, 6), 16), a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) : 255;
      if ([r, g, b, a].some((n) => Number.isNaN(n)))
        return null;
      return { r, g, b, a: a / 255 };
    }
    return null;
  }
  let match = value.match(/^rgba?\(([^)]+)\)$/i);
  if (match) {
    let parts = match[1].split(/[\s,/]+/).filter(Boolean).map((p) => Number.parseFloat(p));
    if (parts.length < 3)
      return null;
    let [r, g, b, a = 1] = parts;
    if (r === void 0 || g === void 0 || b === void 0)
      return null;
    if ([r, g, b].some((n) => Number.isNaN(n)))
      return null;
    return { r, g, b, a: Number.isNaN(a) ? 1 : a };
  }
  return null;
}
function formatColor(color) {
  let { r, g, b, a } = color;
  if (a >= 1)
    return `rgb(${r}, ${g}, ${b})`;
  return `rgba(${r}, ${g}, ${b}, ${Math.round(a * 1000) / 1000})`;
}
function blendToward(color, tint, factor) {
  let f = Math.min(1, Math.max(0, factor));
  return {
    r: Math.round(color.r * (1 - f) + tint.r * f),
    g: Math.round(color.g * (1 - f) + tint.g * f),
    b: Math.round(color.b * (1 - f) + tint.b * f),
    a: color.a
  };
}
var THROTTLE_STEP = 0.02;
function createThemeColorController(source) {
  if (typeof document > "u")
    return null;
  let FALLBACK_TINT = { r: 0, g: 0, b: 0, a: 0.32 }, tint = null, resolveTint = () => {
    if (tint)
      return tint;
    let raw = source?.getBackdropColor?.();
    if (tint = (raw ? parseColor(raw) : null) ?? FALLBACK_TINT, tint.a <= 0 || tint.a > 1)
      tint = { ...tint, a: FALLBACK_TINT.a };
    return tint;
  }, existing = Array.from(document.querySelectorAll('meta[name="theme-color"]')), created = existing.length === 0;
  if (created) {
    let meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color"), document.head.appendChild(meta), existing.push(meta);
  }
  let targets = existing.map((el) => {
    let original = created ? "" : el.getAttribute("content") ?? "";
    return { el, original, base: parseColor(original) };
  }), dimmable = targets.filter((t) => t.base !== null), setBottomChrome = (panel) => {
    let el = source?.getBottomChromeEl?.() ?? null;
    if (el)
      el.style.backgroundColor = panel ?? "";
    let dimEl = source?.getBottomDimEl?.() ?? null;
    if (dimEl)
      dimEl.style.visibility = panel !== null ? "hidden" : "";
  }, lastProgress = -1, lastMatched = !1, restored = !1;
  return {
    apply(progress, revealed) {
      if (restored)
        return;
      let clamped = Math.min(1, Math.max(0, progress)), attachedBottom = source?.isBottomAttached?.() ?? !1, panelRaw = attachedBottom ? source?.getPanelColor?.() ?? null : null, panelColor = panelRaw ? parseColor(panelRaw) : null, matched = attachedBottom && panelColor !== null && (revealed ?? clamped > 0), crossed = matched !== lastMatched;
      if (lastMatched = matched, crossed)
        setBottomChrome(matched ? formatColor(panelColor) : null);
      if (dimmable.length === 0)
        return;
      if (!(clamped === 0 || clamped === 1) && lastProgress >= 0 && Math.abs(clamped - lastProgress) < THROTTLE_STEP)
        return;
      lastProgress = clamped;
      let t = resolveTint();
      for (let target of dimmable)
        target.el.setAttribute("content", formatColor(blendToward(target.base, t, clamped * t.a)));
    },
    restore() {
      if (restored)
        return;
      restored = !0;
      for (let target of targets)
        if (created)
          target.el.remove();
        else
          target.el.setAttribute("content", target.original);
      setBottomChrome(null);
    }
  };
}
function ThemeColorFeature({
  dialogRef,
  canvasRef,
  ctxRef,
  detachedRef,
  bottomChromeRef,
  bottomChromeDimRef,
  themeColorRef
}) {
  return React.useEffect(() => {
    let controller = createThemeColorController({
      getBackdropColor: () => {
        let backdrop = dialogRef.current?.querySelector("[data-scrollsheet-backdrop]");
        return backdrop ? getComputedStyle(backdrop).backgroundColor : null;
      },
      getPanelColor: () => canvasRef.current?.style.getPropertyValue("--scrollsheet-panel-bg") || null,
      isBottomAttached: () => ctxRef.current.side === "bottom" && !ctxRef.current.center && !detachedRef.current,
      getBottomChromeEl: () => bottomChromeRef.current,
      getBottomDimEl: () => bottomChromeDimRef.current
    });
    if (themeColorRef.current = controller, ctxRef.current.center)
      controller?.apply(1, !0);
    return () => {
      controller?.restore(), themeColorRef.current = null;
    };
  }, []), null;
}
export {
  ThemeColorFeature,
  blendToward,
  createThemeColorController,
  formatColor,
  parseColor
};
