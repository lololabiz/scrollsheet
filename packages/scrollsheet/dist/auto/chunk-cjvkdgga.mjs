"use client";

// packages/scrollsheet/src/internal/env.ts
var cached = null;
function env() {
  if (cached)
    return cached;
  let hasCSS = typeof CSS < "u" && typeof CSS.supports === "function";
  return cached = {
    scrollTimeline: hasCSS && CSS.supports("animation-timeline: scroll()"),
    scrollend: typeof window < "u" && "onscrollend" in window,
    linearEasing: hasCSS && CSS.supports("transition-timing-function", "linear(0, 1)")
  }, cached;
}
function hasDialogSupport() {
  return typeof HTMLDialogElement < "u" && "showModal" in HTMLDialogElement.prototype;
}
function hasPopoverSupport() {
  return typeof HTMLElement < "u" && "showPopover" in HTMLElement.prototype;
}
function hasClosedBySupport() {
  return typeof HTMLDialogElement < "u" && "closedBy" in HTMLDialogElement.prototype;
}
function hasCloseWatcherSupport() {
  return typeof window < "u" && "CloseWatcher" in window;
}
var isIOS = () => typeof navigator < "u" && (/iP(hone|ad|od)/.test(navigator.platform) || navigator.userAgent.includes("Mac") && navigator.maxTouchPoints > 1);
function prefersReducedMotion() {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// packages/scrollsheet/src/internal/inject-styles.ts
function createStyleInjector(css, dataAttr) {
  let injectedRoots = /* @__PURE__ */ new WeakSet;
  function injectInto(root, nonce) {
    if (!css)
      return;
    if (injectedRoots.has(root))
      return;
    let existing = root === document ? document.querySelector(`style[${dataAttr}]`) : root.querySelector(`style[${dataAttr}]`), marked = root;
    if (existing || marked[Symbol.for(dataAttr)]) {
      injectedRoots.add(root);
      return;
    }
    let style = document.createElement("style");
    if (style.setAttribute(dataAttr, ""), nonce)
      style.nonce = nonce;
    style.textContent = css, (root === document ? document.head : root).appendChild(style), marked[Symbol.for(dataAttr)] = !0, injectedRoots.add(root);
  }
  function injectDocument(nonce) {
    if (typeof document > "u")
      return;
    injectInto(document, nonce);
  }
  function injectShadowRoot(root, nonce) {
    if (!css)
      return;
    if (typeof CSSStyleSheet > "u" || !("adoptedStyleSheets" in root)) {
      injectInto(root, nonce);
      return;
    }
    if (injectedRoots.has(root))
      return;
    let marker = Symbol.for(dataAttr), marked = root;
    if (!marked[marker] && !root.querySelector(`style[${dataAttr}]`)) {
      let sheet = new CSSStyleSheet;
      sheet.replaceSync(css), root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    }
    marked[marker] = !0, injectedRoots.add(root);
  }
  return { injectDocument, injectShadowRoot };
}

// packages/scrollsheet/src/internal/use-close-watcher.ts
import * as React from "react";
function useCloseWatcher({
  present,
  nonModal,
  escapeDismissible,
  onClose
}) {
  let onCloseRef = React.useRef(onClose);
  React.useInsertionEffect(() => {
    onCloseRef.current = onClose;
  });
  let [generation, rearm] = React.useReducer((n) => n + 1, 0);
  React.useEffect(() => {
    if (!present || !nonModal || !escapeDismissible)
      return;
    if (!hasCloseWatcherSupport())
      return;
    if (typeof window.matchMedia !== "function" || !window.matchMedia("(hover: none) and (pointer: coarse)").matches)
      return;
    let watcher = new window.CloseWatcher;
    return watcher.onclose = () => {
      onCloseRef.current(), rearm();
    }, () => watcher.destroy();
  }, [present, nonModal, escapeDismissible, generation]);
}

// packages/scrollsheet/src/internal/cn.ts
function cn(...classes) {
  let joined = classes.filter(Boolean).join(" ");
  return joined.length > 0 ? joined : void 0;
}

export { env, hasDialogSupport, hasPopoverSupport, hasClosedBySupport, isIOS, prefersReducedMotion, createStyleInjector, useCloseWatcher, cn };
