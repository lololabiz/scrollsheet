"use client";

// packages/scrollsheet/src/internal/use-nested-scroll.ts
import * as React from "react";
var NESTED_SELECTOR = "[data-scrollsheet-nested-scroll]";
function useNestedScrollHandoff({
  present,
  dialogRef,
  isAtScrollBoundary,
  setBoolAttr
}) {
  React.useEffect(() => {
    if (!present)
      return;
    let dialog = dialogRef.current;
    if (!dialog)
      return;
    let touchOwner = /* @__PURE__ */ new Map, activeCount = /* @__PURE__ */ new Map, atBoundary = /* @__PURE__ */ new Set, sweepDisconnected = () => {
      for (let [id, el] of touchOwner)
        if (!el.isConnected)
          touchOwner.delete(id);
      for (let el of activeCount.keys())
        if (!el.isConnected)
          activeCount.delete(el);
      for (let el of atBoundary)
        if (!el.isConnected)
          atBoundary.delete(el);
    }, applyBoundaryState = () => {
      sweepDisconnected(), setBoolAttr(dialog, "data-scrollsheet-at-nested-boundary", atBoundary.size > 0);
    }, evaluate = (el) => {
      if (!el.isConnected) {
        atBoundary.delete(el), applyBoundaryState();
        return;
      }
      let at = isAtScrollBoundary(el, "top");
      if (at === atBoundary.has(el))
        return;
      if (at)
        atBoundary.add(el);
      else
        atBoundary.delete(el);
      applyBoundaryState();
    }, onTouchStart = (event) => {
      if (touchOwner.size > 0) {
        let live = new Set(Array.from(event.touches, (t) => t.identifier)), swept = !1;
        for (let [id, el] of touchOwner) {
          if (live.has(id))
            continue;
          touchOwner.delete(id), swept = !0;
          let remaining = (activeCount.get(el) ?? 1) - 1;
          if (remaining <= 0)
            activeCount.delete(el), atBoundary.delete(el);
          else
            activeCount.set(el, remaining);
        }
        if (swept)
          applyBoundaryState();
      }
      for (let touch of Array.from(event.changedTouches)) {
        let el = touch.target?.closest(NESTED_SELECTOR);
        if (!el)
          continue;
        touchOwner.set(touch.identifier, el), activeCount.set(el, (activeCount.get(el) ?? 0) + 1), evaluate(el);
      }
    }, onTouchEnd = (event) => {
      for (let touch of Array.from(event.changedTouches)) {
        let el = touchOwner.get(touch.identifier);
        if (el === void 0)
          continue;
        touchOwner.delete(touch.identifier);
        let remaining = (activeCount.get(el) ?? 1) - 1;
        if (remaining <= 0) {
          if (activeCount.delete(el), atBoundary.delete(el))
            applyBoundaryState();
        } else
          activeCount.set(el, remaining);
      }
    }, onScroll = (event) => {
      if (activeCount.size === 0)
        return;
      let el = event.target?.closest(NESTED_SELECTOR);
      if (!el || !activeCount.has(el))
        return;
      evaluate(el);
    }, observer = new MutationObserver((records) => {
      if (touchOwner.size === 0 && atBoundary.size === 0)
        return;
      for (let record of records)
        if (record.removedNodes.length > 0) {
          applyBoundaryState();
          return;
        }
    });
    return observer.observe(dialog, { childList: !0, subtree: !0 }), dialog.addEventListener("touchstart", onTouchStart, { passive: !0 }), dialog.addEventListener("touchend", onTouchEnd, { passive: !0 }), dialog.addEventListener("touchcancel", onTouchEnd, { passive: !0 }), dialog.addEventListener("scroll", onScroll, { passive: !0, capture: !0 }), () => {
      observer.disconnect(), dialog.removeEventListener("touchstart", onTouchStart), dialog.removeEventListener("touchend", onTouchEnd), dialog.removeEventListener("touchcancel", onTouchEnd), dialog.removeEventListener("scroll", onScroll, !0), dialog.removeAttribute("data-scrollsheet-at-nested-boundary");
    };
  }, [present]);
}
function useNestedScrollbars({
  present,
  scrollbar,
  dialogRef,
  createThumbController,
  hasScrollableOverflow
}) {
  React.useEffect(() => {
    if (!present || scrollbar !== "overlay")
      return;
    let dialog = dialogRef.current;
    if (!dialog)
      return;
    let scrollers = /* @__PURE__ */ new Map, release = (el) => {
      let state = scrollers.get(el);
      if (!state)
        return;
      scrollers.delete(el), state.controller.dispose(), state.thumb.remove();
    }, adopt = (el) => {
      if (scrollers.has(el) || !hasScrollableOverflow(el))
        return;
      let thumb = document.createElement("div");
      thumb.className = "scrollsheet-scrollbar", thumb.setAttribute("data-scrollsheet-scrollbar", ""), thumb.setAttribute("aria-hidden", "true"), el.appendChild(thumb);
      let controller = createThumbController(el, thumb);
      scrollers.set(el, { thumb, controller }), controller.flash();
    }, discover = () => {
      for (let el of dialog.querySelectorAll(NESTED_SELECTOR))
        adopt(el);
    }, sweep = () => {
      for (let [el, state] of scrollers)
        if (!el.isConnected || !state.thumb.isConnected)
          release(el);
    };
    discover();
    let onScroll = (event) => {
      if (scrollers.size === 0)
        return;
      let target = event.target;
      if (!(target instanceof HTMLElement))
        return;
      let state = scrollers.get(target);
      if (!state)
        return;
      state.controller.scheduleScrollUpdate();
    }, observer = new MutationObserver((records) => {
      let changed = !1, removed = !1;
      for (let record of records) {
        if (record.addedNodes.length > 0)
          changed = !0;
        if (record.removedNodes.length > 0)
          changed = !0, removed = !0;
      }
      if (!changed)
        return;
      if (removed)
        sweep();
      discover();
    });
    return observer.observe(dialog, { childList: !0, subtree: !0 }), dialog.addEventListener("scroll", onScroll, { passive: !0, capture: !0 }), () => {
      observer.disconnect(), dialog.removeEventListener("scroll", onScroll, !0);
      for (let el of Array.from(scrollers.keys()))
        release(el);
    };
  }, [present, scrollbar]);
}
function NestedScrollFeature(props) {
  return useNestedScrollHandoff(props), useNestedScrollbars(props), null;
}
export {
  NestedScrollFeature,
  useNestedScrollHandoff,
  useNestedScrollbars
};
