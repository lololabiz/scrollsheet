"use client";

// packages/scrollsheet/src/internal/use-keyboard-viewport.ts
import * as React from "react";
var FOCUS_SCROLL_DEBOUNCE_MS = 250, KEYBOARD_RESIZE_THRESHOLD_PX = 100, KEYBOARD_BASELINE_MAX_PX = 80, NON_TEXT_INPUT_TYPES = /* @__PURE__ */ new Set([
  "checkbox",
  "radio",
  "range",
  "color",
  "file",
  "image",
  "button",
  "submit",
  "reset",
  "hidden"
]);
function willOpenKeyboard(target) {
  if (target instanceof HTMLTextAreaElement)
    return !0;
  if (target instanceof HTMLElement && target.isContentEditable)
    return !0;
  if (target instanceof HTMLInputElement)
    return !NON_TEXT_INPUT_TYPES.has(target.type);
  return !1;
}
function getVirtualKeyboardApi() {
  if (typeof navigator > "u" || typeof location > "u")
    return null;
  if (location.protocol !== "https:" && location.hostname !== "localhost")
    return null;
  return "virtualKeyboard" in navigator ? navigator.virtualKeyboard : null;
}
function useKeyboardViewport({
  present,
  markProgrammaticScroll,
  jumpScroll,
  initialBaselineGapRef,
  side,
  activeDetent,
  dialogRef,
  panelRef,
  trackRef,
  measure,
  resolveSpec,
  resolvedRef,
  updateTravel,
  phaseRef,
  ctxRef,
  animRef
}) {
  let focusedKeyboardElRef = React.useRef(null), committedDeltaRef = React.useRef(0), focusScrollTimerRef = React.useRef(null), preExpandDetentRef = React.useRef(null), promotedSpecRef = React.useRef(null), promotedThisSessionRef = React.useRef(!1), restorePreExpandDetent = React.useCallback(() => {
    let previous = preExpandDetentRef.current, promoted = promotedSpecRef.current;
    if (preExpandDetentRef.current = null, promotedSpecRef.current = null, previous !== null && promoted !== null && ctxRef.current.activeDetent === promoted)
      ctxRef.current.setActiveDetent(previous);
  }, [ctxRef]);
  React.useEffect(() => {
    if (promotedSpecRef.current === null)
      return;
    if (activeDetent !== promotedSpecRef.current)
      preExpandDetentRef.current = null, promotedSpecRef.current = null;
  }, [activeDetent]), React.useEffect(() => {
    if (!present)
      return;
    let dialog = dialogRef.current, panel = panelRef.current;
    if (!dialog || !panel)
      return;
    let isBottom = side === "bottom", layoutHeight = () => document.documentElement.clientHeight || window.innerHeight, raf = 0, seed = initialBaselineGapRef.current, baselineDelta = seed !== void 0 && seed <= KEYBOARD_BASELINE_MAX_PX ? seed : 0, sampleBaseline = () => {
      let vv = window.visualViewport;
      if (vv && vv.scale === 1 && focusedKeyboardElRef.current === null) {
        let gap = Math.max(0, layoutHeight() - vv.height);
        if (gap <= KEYBOARD_BASELINE_MAX_PX)
          baselineDelta = gap;
      }
    }, keyboardInsetPx = () => {
      let vv = window.visualViewport;
      if (focusedKeyboardElRef.current === null)
        return sampleBaseline(), 0;
      let vk = getVirtualKeyboardApi();
      if (vk?.overlaysContent)
        return Math.round(vk.boundingRect.height);
      if (vv && vv.scale === 1) {
        let gap = Math.max(0, layoutHeight() - vv.height);
        if (gap < baselineDelta)
          baselineDelta = gap;
        let rawKeyboard = gap - baselineDelta;
        if (rawKeyboard >= KEYBOARD_RESIZE_THRESHOLD_PX)
          return Math.round(rawKeyboard);
      }
      return 0;
    }, syncKeyboardExpand = (insetPx) => {
      if (!isBottom || !ctxRef.current.keyboardExpands)
        return;
      let resolved = resolvedRef.current, tallest = resolved[resolved.length - 1];
      if (!tallest)
        return;
      if (insetPx > 0 && !promotedThisSessionRef.current && preExpandDetentRef.current === null) {
        let active = ctxRef.current.activeDetent;
        if (active === tallest.spec)
          return;
        if ((resolveSpec(active)?.height ?? 0) >= tallest.height)
          return;
        promotedThisSessionRef.current = !0, preExpandDetentRef.current = active, promotedSpecRef.current = tallest.spec, ctxRef.current.setActiveDetent(tallest.spec);
      } else if (insetPx === 0) {
        if (promotedThisSessionRef.current = !1, preExpandDetentRef.current !== null)
          restorePreExpandDetent();
      }
    }, updateKeyboardInset = () => {
      let insetPx = keyboardInsetPx();
      dialog.style.setProperty("--scrollsheet-keyboard", `${insetPx}px`);
      let wasActive = dialog.hasAttribute("data-scrollsheet-kb");
      if (insetPx > 0)
        dialog.setAttribute("data-scrollsheet-kb", "");
      else
        dialog.removeAttribute("data-scrollsheet-kb");
      if (insetPx > 0 && !wasActive)
        updateTravel();
      syncKeyboardExpand(insetPx);
    }, relayout = () => {
      if (raf)
        return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        let vv = window.visualViewport, track = trackRef.current;
        if (vv && vv.scale !== 1)
          return;
        if (!isBottom) {
          updateKeyboardInset();
          return;
        }
        let significant = !0;
        if (vv && track) {
          track.style.setProperty("--scrollsheet-vv-top", `${Math.round(vv.offsetTop)}px`), track.style.setProperty("--scrollsheet-vv-height", `${Math.round(vv.height)}px`);
          let rawDelta = Math.max(0, layoutHeight() - vv.height - vv.offsetTop), delta = rawDelta < KEYBOARD_RESIZE_THRESHOLD_PX && committedDeltaRef.current === 0 ? 0 : rawDelta;
          significant = delta !== 0 || committedDeltaRef.current !== 0, committedDeltaRef.current = delta;
        }
        if (updateKeyboardInset(), !significant)
          return;
        measure();
        let target = resolveSpec(ctxRef.current.activeDetent);
        if (track && target && phaseRef.current === "open" && !animRef.current && Math.abs(track.scrollTop - target.height) > 1)
          markProgrammaticScroll(), jumpScroll(track, "y", target.height);
        updateTravel();
      });
    }, onFocusIn = (event) => {
      let target = event.target;
      if (target instanceof HTMLElement && willOpenKeyboard(target))
        sampleBaseline(), focusedKeyboardElRef.current = target, updateKeyboardInset();
    }, onFocusOut = () => {
      requestAnimationFrame(() => {
        let active = document.activeElement;
        focusedKeyboardElRef.current = active instanceof HTMLElement && panel.contains(active) && willOpenKeyboard(active) ? active : null, updateKeyboardInset();
      });
    }, vk = getVirtualKeyboardApi();
    panel.addEventListener("focusin", onFocusIn), panel.addEventListener("focusout", onFocusOut), vk?.addEventListener("geometrychange", relayout), window.addEventListener("resize", relayout), window.visualViewport?.addEventListener("resize", relayout), window.visualViewport?.addEventListener("scroll", relayout);
    let active = document.activeElement;
    if (active instanceof HTMLElement && panel.contains(active) && willOpenKeyboard(active))
      focusedKeyboardElRef.current = active;
    return relayout(), () => {
      if (panel.removeEventListener("focusin", onFocusIn), panel.removeEventListener("focusout", onFocusOut), vk?.removeEventListener("geometrychange", relayout), window.removeEventListener("resize", relayout), window.visualViewport?.removeEventListener("resize", relayout), window.visualViewport?.removeEventListener("scroll", relayout), raf)
        cancelAnimationFrame(raf);
      focusedKeyboardElRef.current = null;
    };
  }, [present, side, measure, resolveSpec, updateTravel]), React.useEffect(() => {
    if (!present || side !== "bottom")
      return;
    return () => {
      restorePreExpandDetent();
    };
  }, [present, side, restorePreExpandDetent]), React.useEffect(() => {
    if (!present)
      return;
    let panel = panelRef.current;
    if (!panel)
      return;
    let scheduleFocusScroll = (target) => {
      if (!(target instanceof HTMLElement))
        return;
      if (!willOpenKeyboard(target))
        return;
      if (focusScrollTimerRef.current)
        clearTimeout(focusScrollTimerRef.current);
      focusScrollTimerRef.current = setTimeout(() => {
        focusScrollTimerRef.current = null, target.scrollIntoView({ block: "nearest", inline: "nearest" });
      }, FOCUS_SCROLL_DEBOUNCE_MS);
    }, onFocusIn = (event) => scheduleFocusScroll(event.target);
    if (panel.addEventListener("focusin", onFocusIn), panel.contains(document.activeElement))
      scheduleFocusScroll(document.activeElement);
    return () => {
      if (panel.removeEventListener("focusin", onFocusIn), focusScrollTimerRef.current)
        clearTimeout(focusScrollTimerRef.current), focusScrollTimerRef.current = null;
    };
  }, [present]);
}
function KeyboardViewportFeature(props) {
  return useKeyboardViewport(props), null;
}
export {
  FOCUS_SCROLL_DEBOUNCE_MS,
  KEYBOARD_BASELINE_MAX_PX,
  KEYBOARD_RESIZE_THRESHOLD_PX,
  KeyboardViewportFeature,
  getVirtualKeyboardApi,
  useKeyboardViewport,
  willOpenKeyboard
};
