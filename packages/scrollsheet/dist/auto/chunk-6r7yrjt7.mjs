"use client";

// packages/scrollsheet/src/internal/use-content-morph.ts
import * as React from "react";
function useContentMorph({
  phase,
  phaseRef,
  bodyRef,
  trackRef,
  ctxRef,
  fill,
  maxDetentRef,
  animRef,
  measure,
  resolveSpec,
  syncSnapStops,
  startTween,
  geometryFor,
  mapScroll,
  jumpScroll
}) {
  React.useEffect(() => {
    if (phase !== "open" || typeof ResizeObserver > "u")
      return;
    let body = bodyRef.current, track = trackRef.current;
    if (!body || !track)
      return;
    let raf = 0, stretched, endHold, tween = (rawTarget, axis) => {
      endHold?.(), track.style.scrollSnapType = "", startTween(track, rawTarget, axis, hold).finished.finally(syncSnapStops);
    }, hold = () => {
      let held = animRef.current, end = (event) => {
        if (endHold?.(), track.closest("[data-scrollsheet-dragging]"))
          return;
        let geometry = geometryFor(ctxRef.current.side), target = resolveSpec(ctxRef.current.activeDetent);
        if (event.type === "pointerup" && target && animRef.current === held)
          tween(mapScroll(target.height, maxDetentRef.current, geometry.sign), geometry.axis);
        else
          track.style.scrollSnapType = "";
      };
      endHold = () => {
        endHold = void 0, removeEventListener("pointerup", end, !0), removeEventListener("pointercancel", end, !0);
      }, addEventListener("pointerup", end, !0), addEventListener("pointercancel", end, !0);
    }, scheduleMorph = () => {
      if (raf)
        return;
      raf = requestAnimationFrame(() => {
        if (raf = 0, phaseRef.current !== "open")
          return;
        if (!stretched && body.querySelector("[data-scrollsheet-footer]"))
          observer.disconnect(), observeBody();
        let geometry = geometryFor(ctxRef.current.side), before = maxDetentRef.current;
        if (measure(!1), maxDetentRef.current === before) {
          syncSnapStops();
          return;
        }
        let target = resolveSpec(ctxRef.current.activeDetent);
        if (!target) {
          syncSnapStops();
          return;
        }
        let rawTarget = mapScroll(target.height, maxDetentRef.current, geometry.sign);
        if (Math.abs(track[geometry.scrollProp] - rawTarget) <= 2) {
          syncSnapStops();
          return;
        }
        if (animRef.current?.cancel(), typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches) {
          jumpScroll(track, geometry.axis, rawTarget), syncSnapStops();
          return;
        }
        tween(rawTarget, geometry.axis);
      });
    }, observer = new ResizeObserver(scheduleMorph), mutation = new MutationObserver(() => {
      observer.disconnect(), observeBody(), scheduleMorph();
    }), observeChildren = (parent) => {
      mutation.observe(parent, { childList: !0 });
      for (let child of parent.children)
        if (getComputedStyle(child).display === "contents")
          observeChildren(child);
        else
          observer.observe(child);
    }, observeBody = () => {
      if (stretched = fill || body.querySelector("[data-scrollsheet-footer]"), stretched)
        observeChildren(body);
      else
        observer.observe(body);
    };
    return mutation.observe(body, { childList: !0 }), observeBody(), scheduleMorph(), () => {
      if (mutation.disconnect(), observer.disconnect(), raf)
        cancelAnimationFrame(raf);
      if (endHold)
        endHold(), track.style.scrollSnapType = "";
    };
  }, [
    phase,
    fill,
    measure,
    resolveSpec,
    syncSnapStops,
    startTween,
    geometryFor,
    mapScroll,
    jumpScroll
  ]);
}
function ContentMorphFeature(props) {
  return useContentMorph(props), null;
}
export {
  ContentMorphFeature,
  useContentMorph
};
