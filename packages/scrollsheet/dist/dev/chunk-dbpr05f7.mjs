"use client";

// packages/scrollsheet/src/internal/use-presentation-flip.ts
import * as React from "react";
function usePresentationFlip({
  present,
  phase,
  phaseRef,
  ctxRef,
  side,
  center,
  dialogRef,
  trackRef,
  backdropRef,
  topChromeRef,
  bottomChromeDimRef,
  themeColorRef,
  maxDetentRef,
  animRef,
  measure,
  resolveSpec,
  updateTravel,
  geometryFor,
  mapScroll,
  jumpScroll,
  markProgrammaticScroll
}) {
  let appliedRef = React.useRef(phase === "open" ? { side, center } : null);
  React.useLayoutEffect(() => {
    if (phase === "pre")
      appliedRef.current = { side, center };
  }, [phase, side, center]), React.useLayoutEffect(() => {
    if (!present || phase !== "open")
      return;
    let applied = appliedRef.current;
    if (applied && applied.side === side && applied.center === center)
      return;
    queueMicrotask(() => {
      if (phaseRef.current !== "open")
        return;
      let current = appliedRef.current;
      if (current && current.side === side && current.center === center)
        return;
      if (dialogRef.current?.hasAttribute("data-scrollsheet-dragging"))
        return;
      if (dialogRef.current?.hasAttribute("data-scrollsheet-wheel-session"))
        return;
      let track = trackRef.current;
      if (!track)
        return;
      if (appliedRef.current = { side, center }, measure(), center) {
        backdropRef.current?.style.setProperty("--scrollsheet-progress", "1");
        for (let el of [backdropRef.current, topChromeRef.current, bottomChromeDimRef.current])
          el?.style.setProperty("--scrollsheet-dim", "1");
        themeColorRef.current?.apply(1, !0);
        return;
      }
      let geometry = geometryFor(side), target = resolveSpec(ctxRef.current.activeDetent), rawTarget = mapScroll(target?.height ?? maxDetentRef.current, maxDetentRef.current, geometry.sign);
      animRef.current?.cancel(), markProgrammaticScroll(), jumpScroll(track, geometry.axis, rawTarget), updateTravel();
    });
  }, [
    present,
    phase,
    side,
    center,
    measure,
    resolveSpec,
    updateTravel,
    geometryFor,
    mapScroll,
    jumpScroll
  ]);
}
function PresentationFlipFeature(props) {
  return usePresentationFlip(props), null;
}
export {
  PresentationFlipFeature,
  usePresentationFlip
};
