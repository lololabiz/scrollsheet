"use client";

// packages/scrollsheet/src/internal/fallback-sheet.tsx
import * as React from "react";
import { createPortal } from "react-dom";

// packages/scrollsheet/src/internal/fallback-css.generated.ts
var FALLBACK_CSS = ".scrollsheet-fallback{z-index:2147483647;display:flex;position:fixed;inset:0}.scrollsheet-fallback[data-scrollsheet-modal=false]{pointer-events:none}.scrollsheet-fallback[data-scrollsheet-modal=false] .scrollsheet-fallback-panel{pointer-events:auto}.scrollsheet-fallback-backdrop{background:var(--scrollsheet-backdrop,#00000052);position:fixed;inset:0}:where(.scrollsheet-fallback-panel){--scrollsheet-radius:20px;background:var(--scrollsheet-bg,#fff);color:var(--scrollsheet-fg,#1d1d1f);box-shadow:var(--scrollsheet-shadow,0 -8px 32px #00000029);overscroll-behavior:contain;-webkit-overflow-scrolling:touch;outline:none;position:relative;overflow-y:auto}:where([data-scrollsheet-theme=dark]) :where(.scrollsheet-fallback-panel){background:var(--scrollsheet-bg,#1c1c1e);color:var(--scrollsheet-fg,#f5f5f7)}@media (prefers-color-scheme:dark){:where([data-scrollsheet-theme=system]) :where(.scrollsheet-fallback-panel){background:var(--scrollsheet-bg,#1c1c1e);color:var(--scrollsheet-fg,#f5f5f7)}}.scrollsheet-fallback[data-scrollsheet-side=bottom]{align-items:flex-end}.scrollsheet-fallback[data-scrollsheet-side=bottom] :where(.scrollsheet-fallback-panel){border-radius:var(--scrollsheet-radius) var(--scrollsheet-radius) 0 0;width:100%;max-height:85%;padding-bottom:max(var(--scrollsheet-safe-area,env(safe-area-inset-bottom,0px)), 0px)}.scrollsheet-fallback[data-scrollsheet-side=top]{align-items:flex-start}.scrollsheet-fallback[data-scrollsheet-side=top] :where(.scrollsheet-fallback-panel){border-radius:0 0 var(--scrollsheet-radius) var(--scrollsheet-radius);width:100%;max-height:85%;box-shadow:var(--scrollsheet-shadow,0 8px 32px #00000029);padding-top:max(var(--scrollsheet-safe-area-top,env(safe-area-inset-top,0px)), 0px)}.scrollsheet-fallback[data-scrollsheet-side=center]{justify-content:center;align-items:center}.scrollsheet-fallback[data-scrollsheet-side=center] :where(.scrollsheet-fallback-panel){max-inline-size:var(--scrollsheet-center-max-inline,min(560px, calc(100% - 40px)));border-radius:var(--scrollsheet-radius);max-height:85%;box-shadow:var(--scrollsheet-shadow,0 8px 32px #00000029)}.scrollsheet-fallback[data-scrollsheet-side=left]{justify-content:flex-start}.scrollsheet-fallback[data-scrollsheet-side=right]{justify-content:flex-end}.scrollsheet-fallback:is([data-scrollsheet-side=left],[data-scrollsheet-side=right]) :where(.scrollsheet-fallback-panel){max-width:85%;height:100%;padding-top:max(var(--scrollsheet-safe-area-top,env(safe-area-inset-top,0px)), 0px);padding-bottom:max(var(--scrollsheet-safe-area,env(safe-area-inset-bottom,0px)), 0px);border-radius:0}.scrollsheet-fallback[data-scrollsheet-side=left] :where(.scrollsheet-fallback-panel){box-shadow:var(--scrollsheet-shadow,8px 0 32px #00000029)}.scrollsheet-fallback[data-scrollsheet-side=right] :where(.scrollsheet-fallback-panel){box-shadow:var(--scrollsheet-shadow,-8px 0 32px #00000029)}@media (min-width:768px){.scrollsheet-fallback[data-scrollsheet-side=bottom] :where(.scrollsheet-fallback-panel),.scrollsheet-fallback[data-scrollsheet-side=top] :where(.scrollsheet-fallback-panel){max-width:var(--scrollsheet-max-inline,640px);margin-inline:auto}}.scrollsheet-fallback [data-scrollsheet-handle]{display:none}@media (forced-colors:active){:where(.scrollsheet-fallback-backdrop){forced-color-adjust:none}:where(.scrollsheet-fallback-panel){color:canvastext;box-shadow:none;background:canvas;border:1px solid buttonborder}.scrollsheet-fallback:is([data-scrollsheet-side=top],[data-scrollsheet-side=left],[data-scrollsheet-side=right]) :where(.scrollsheet-fallback-panel){box-shadow:none}}";

// packages/scrollsheet/src/internal/fallback-sheet.tsx
import { jsxDEV } from "react/jsx-dev-runtime";
function mergeRefs(a, b) {
  return (node) => {
    if (a.current = node, typeof b === "function")
      b(node);
    else if (b)
      b.current = node;
  };
}
var scrollLockCount = 0, overflowToRestore = "", escapeStack = [], escapeListening = !1;
function onDocumentEscape(event) {
  if (event.key !== "Escape" || event.defaultPrevented)
    return;
  let topmost = escapeStack[escapeStack.length - 1];
  if (!topmost)
    return;
  event.preventDefault(), topmost();
}
function pushEscapeHandler(handler) {
  if (escapeStack.push(handler), !escapeListening)
    document.addEventListener("keydown", onDocumentEscape), escapeListening = !0;
  return () => {
    let index = escapeStack.indexOf(handler);
    if (index !== -1)
      escapeStack.splice(index, 1);
    if (escapeStack.length === 0 && escapeListening)
      document.removeEventListener("keydown", onDocumentEscape), escapeListening = !1;
  };
}
function injectFallbackStyles(nonce) {
  if (document.querySelector("style[data-scrollsheet-fallback]"))
    return;
  let style = document.createElement("style");
  if (style.setAttribute("data-scrollsheet-fallback", ""), nonce)
    style.nonce = nonce;
  style.textContent = FALLBACK_CSS, document.head.appendChild(style);
}
var FallbackSheet = React.forwardRef(function({
  side,
  modal,
  nonce,
  backdropDismissible,
  escapeDismissible,
  onDismiss,
  labelledBy,
  describedBy,
  className,
  panelProps,
  children
}, forwardedRef) {
  let panelRef = React.useRef(null), dismissRef = React.useRef(onDismiss);
  if (dismissRef.current = onDismiss, React.useInsertionEffect(() => injectFallbackStyles(nonce), [nonce]), React.useEffect(() => {
    let previouslyFocused = document.activeElement, panel = panelRef.current;
    return panel?.focus(), () => {
      if (!(previouslyFocused instanceof HTMLElement))
        return;
      if (!document.body.contains(previouslyFocused))
        return;
      let active = document.activeElement;
      if (!(active === null || active === document.body || active === document.documentElement || panel !== null && panel.contains(active)))
        return;
      previouslyFocused.focus({ preventScroll: !0 });
    };
  }, []), React.useEffect(() => {
    if (!escapeDismissible)
      return;
    return pushEscapeHandler(() => dismissRef.current());
  }, [escapeDismissible]), React.useEffect(() => {
    if (!modal)
      return;
    if (scrollLockCount === 0)
      overflowToRestore = document.body.style.overflow, document.body.style.overflow = "hidden";
    return scrollLockCount += 1, () => {
      if (scrollLockCount -= 1, scrollLockCount === 0)
        document.body.style.overflow = overflowToRestore;
    };
  }, [modal]), typeof document > "u")
    return null;
  return createPortal(/* @__PURE__ */ jsxDEV("div", {
    className: "scrollsheet-fallback",
    "data-scrollsheet-fallback": !0,
    "data-scrollsheet-side": side,
    "data-scrollsheet-modal": modal ? void 0 : "false",
    children: [
      modal && /* @__PURE__ */ jsxDEV("div", {
        className: "scrollsheet-fallback-backdrop",
        "data-scrollsheet-backdrop": !0,
        onClick: backdropDismissible ? () => dismissRef.current() : void 0
      }, void 0, !1, void 0, this),
      /* @__PURE__ */ jsxDEV("div", {
        ...panelProps,
        ref: mergeRefs(panelRef, forwardedRef),
        tabIndex: -1,
        role: "dialog",
        "aria-modal": modal ? !0 : void 0,
        "aria-labelledby": labelledBy,
        "aria-describedby": describedBy,
        className: className ? `scrollsheet-fallback-panel ${className}` : "scrollsheet-fallback-panel",
        "data-scrollsheet-panel": !0,
        children: /* @__PURE__ */ jsxDEV("div", {
          className: "scrollsheet-body",
          "data-scrollsheet-body": !0,
          children
        }, void 0, !1, void 0, this)
      }, void 0, !1, void 0, this)
    ]
  }, void 0, !0, void 0, this), document.body);
});
export {
  FallbackSheet
};
