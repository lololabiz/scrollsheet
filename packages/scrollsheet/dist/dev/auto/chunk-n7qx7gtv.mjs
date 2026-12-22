"use client";
import {
  warnOnce,
  env,
  hasDialogSupport,
  hasPopoverSupport,
  hasClosedBySupport,
  warnMissingDialogSupport,
  warnLargestUndimmedDetentOutOfRange,
  warnUnresolvableSnapToDetent,
  warnFooterNested,
  warnContentAsChildInvalidChild,
  warnCoreStylesMissing,
  isIOS,
  prefersReducedMotion,
  warnDesktopBreakpointWithoutSide,
  createStyleInjector,
  useCloseWatcher,
  cn
} from "./chunk-n1ax7vjq.mjs";

// packages/scrollsheet/src/root.tsx
import * as React3 from "react";

// packages/scrollsheet/src/context.ts
import * as React from "react";
var SheetContext = /* @__PURE__ */ React.createContext(null);
function useSheetContext(component) {
  let ctx = React.useContext(SheetContext);
  if (!ctx)
    throw Error(`scrollsheet: <Sheet.${component}> must be used inside <Sheet.Root>`);
  return ctx;
}
var StackContext = /* @__PURE__ */ React.createContext(null);

// packages/scrollsheet/src/internal/use-controllable-state.ts
import * as React2 from "react";
function useControllableState({
  prop,
  defaultProp,
  onChange
}) {
  let [internal, setInternal] = React2.useState(defaultProp), isControlled = prop !== void 0, value = isControlled ? prop : internal, onChangeRef = React2.useRef(onChange), valueRef = React2.useRef(value);
  React2.useInsertionEffect(() => {
    onChangeRef.current = onChange, valueRef.current = value;
  });
  let setValue = React2.useCallback((next) => {
    if (Object.is(valueRef.current, next))
      return;
    if (!isControlled)
      valueRef.current = next, setInternal(next);
    onChangeRef.current?.(next);
  }, [isControlled]);
  return [value, setValue];
}

// packages/scrollsheet/src/root.tsx
import { jsxDEV } from "react/jsx-dev-runtime";
var DEFAULT_DESKTOP_BREAKPOINT = 768;
function useRegisterCounter() {
  let [count, setCount] = React3.useState(0), register = React3.useCallback(() => (setCount((c) => c + 1), () => setCount((c) => c - 1)), []);
  return [count, register];
}
function useDesktopBreakpoint(breakpoint, enabled) {
  let [isDesktop, setIsDesktop] = React3.useState(!1);
  return React3.useEffect(() => {
    if (!enabled || typeof matchMedia !== "function")
      return;
    let mql = matchMedia(`(min-width: ${breakpoint}px)`);
    setIsDesktop(mql.matches);
    let onChange = (event) => setIsDesktop(event.matches);
    return mql.addEventListener("change", onChange), () => mql.removeEventListener("change", onChange);
  }, [breakpoint, enabled]), isDesktop;
}
function Root4({
  children,
  open: openProp,
  defaultOpen = !1,
  onOpenChange,
  onOpenChangeComplete,
  actionsRef,
  detents = ["content"],
  activeDetent: activeDetentProp,
  onActiveDetentChange,
  dismissible = !0,
  escapeDismissible,
  backdropDismissible,
  nonce,
  themeColorDimming = !1,
  onTravel,
  side = "bottom",
  desktopSide,
  desktopBreakpoint: desktopBreakpointProp,
  modal = !0,
  backgroundEffect,
  backgroundRef,
  scrollbar = "overlay",
  largestUndimmedDetent,
  handleOnly = !1,
  disableDrag = !1,
  sequentialDetents = !1,
  flick,
  closeThreshold = 0.5,
  phantomScrollGuard = !0,
  keyboardExpands = !1,
  animationSpeed: animationSpeedProp = 1,
  onRelease
}) {
  let [open, setOpen] = useControllableState({
    prop: openProp,
    defaultProp: defaultOpen,
    onChange: onOpenChange
  }), firstDetent = detents[0] ?? "content", [activeDetent, setActiveDetent] = useControllableState({
    prop: activeDetentProp,
    defaultProp: firstDetent,
    onChange: onActiveDetentChange
  });
  React3.useImperativeHandle(actionsRef, () => ({
    open: () => setOpen(!0),
    close: () => setOpen(!1),
    snapTo: (detent) => {
      if (!detents.includes(detent))
        warnUnresolvableSnapToDetent();
      setActiveDetent(detent);
    }
  }), [setOpen, setActiveDetent, detents]);
  let reactId = React3.useId(), [titleCount, registerTitle] = useRegisterCounter(), [descriptionCount, registerDescription] = useRegisterCounter(), openerRef = React3.useRef(null), [canvasEl, setCanvasEl] = React3.useState(null);
  if (desktopBreakpointProp !== void 0 && desktopSide === void 0)
    warnDesktopBreakpointWithoutSide();
  let effectiveSide = useDesktopBreakpoint(desktopBreakpointProp ?? DEFAULT_DESKTOP_BREAKPOINT, desktopSide !== void 0) && desktopSide !== void 0 ? desktopSide : side, center = effectiveSide === "center", resolvedSide = center ? "bottom" : effectiveSide, animationSpeed = Number.isFinite(animationSpeedProp) && animationSpeedProp > 0 ? animationSpeedProp : 1, value = React3.useMemo(() => ({
    open,
    setOpen,
    openerRef,
    onOpenChangeComplete,
    detents,
    activeDetent,
    setActiveDetent,
    dismissible,
    escapeDismissible: escapeDismissible ?? dismissible,
    backdropDismissible: backdropDismissible ?? dismissible,
    nonce,
    themeColorDimming,
    onTravel,
    side: resolvedSide,
    center,
    desktopProfile: desktopSide !== void 0,
    modal,
    backgroundEffect,
    backgroundRef,
    scrollbar,
    largestUndimmedDetent,
    handleOnly,
    disableDrag: disableDrag || center,
    sequentialDetents,
    flick,
    closeThreshold,
    phantomScrollGuard,
    keyboardExpands,
    animationSpeed,
    onRelease,
    canvasEl,
    setCanvasEl,
    titleId: `scrollsheet-title-${reactId}`,
    descriptionId: `scrollsheet-desc-${reactId}`,
    hasTitle: titleCount > 0,
    hasDescription: descriptionCount > 0,
    registerTitle,
    registerDescription
  }), [
    open,
    setOpen,
    onOpenChangeComplete,
    detents,
    activeDetent,
    setActiveDetent,
    dismissible,
    escapeDismissible,
    backdropDismissible,
    nonce,
    themeColorDimming,
    onTravel,
    resolvedSide,
    center,
    desktopSide,
    modal,
    backgroundEffect,
    backgroundRef,
    scrollbar,
    largestUndimmedDetent,
    handleOnly,
    disableDrag,
    sequentialDetents,
    flick,
    closeThreshold,
    phantomScrollGuard,
    keyboardExpands,
    animationSpeed,
    onRelease,
    canvasEl,
    reactId,
    titleCount,
    descriptionCount,
    registerTitle,
    registerDescription
  ]);
  return /* @__PURE__ */ jsxDEV(SheetContext.Provider, {
    value,
    children
  }, void 0, !1, void 0, this);
}

// packages/scrollsheet/src/trigger.tsx
import * as React5 from "react";

// packages/scrollsheet/src/internal/slot.tsx
import * as React4 from "react";
var REACT_MAJOR = Number.parseInt(React4.version, 10);
function childRefOf(child) {
  if (REACT_MAJOR >= 19)
    return child.props.ref;
  return child.ref;
}
function composeRefs(...refs) {
  return (node) => {
    let cleanups = [];
    for (let ref of refs)
      if (typeof ref === "function") {
        let cleanup = ref(node);
        if (typeof cleanup === "function")
          cleanups.push(cleanup);
      } else if (ref)
        ref.current = node;
    if (cleanups.length)
      return () => {
        for (let cleanup of cleanups)
          cleanup();
      };
  };
}
function mergeProps(slotProps, childProps) {
  let merged = { ...slotProps, ...childProps };
  for (let key of Object.keys(slotProps)) {
    let slotValue = slotProps[key], childValue = childProps[key];
    if (/^on[A-Z]/.test(key) && typeof slotValue === "function")
      merged[key] = typeof childValue === "function" ? (...args) => {
        childValue(...args), slotValue(...args);
      } : slotValue;
    else if (key === "className" && slotValue && childValue)
      merged[key] = `${slotValue} ${childValue}`;
    else if (key === "style" && slotValue && childValue)
      merged[key] = { ...slotValue, ...childValue };
    else if (key === "id" && slotValue != null)
      merged[key] = slotValue;
  }
  return merged;
}
var Slot = /* @__PURE__ */ React4.forwardRef(function({ children, ...slotProps }, ref) {
  if (!React4.isValidElement(children))
    return console.error("scrollsheet: asChild expects a single React element child."), null;
  let childProps = children.props, merged = mergeProps(slotProps, childProps), childRef = childRefOf(children);
  if (ref || childRef)
    merged.ref = composeRefs(ref, childRef);
  return React4.cloneElement(children, merged);
});

// packages/scrollsheet/src/trigger.tsx
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
var Trigger2 = /* @__PURE__ */ React5.forwardRef(function({ asChild, onClick, ...props }, ref) {
  let ctx = useSheetContext("Trigger");
  return /* @__PURE__ */ jsxDEV2(asChild ? Slot : "button", {
    ...asChild ? {} : { type: "button" },
    "aria-haspopup": "dialog",
    "aria-expanded": ctx.open,
    ...props,
    ref,
    onClick: (event) => {
      if (onClick?.(event), !event.defaultPrevented)
        ctx.openerRef.current = event.currentTarget, ctx.setOpen(!0);
    }
  }, void 0, !1, void 0, this);
});

// packages/scrollsheet/src/content.tsx
import * as React13 from "react";
import { createPortal } from "react-dom";

// packages/scrollsheet/src/motion/geometry.ts
var GEOMETRY = {
  bottom: {
    side: "bottom",
    axis: "y",
    scrollProp: "scrollTop",
    clientSizeProp: "clientHeight",
    offsetSizeProp: "offsetHeight",
    sign: 1,
    recedeOrigin: "50% 0%"
  },
  top: {
    side: "top",
    axis: "y",
    scrollProp: "scrollTop",
    clientSizeProp: "clientHeight",
    offsetSizeProp: "offsetHeight",
    sign: -1,
    recedeOrigin: "50% 100%"
  },
  right: {
    side: "right",
    axis: "x",
    scrollProp: "scrollLeft",
    clientSizeProp: "clientWidth",
    offsetSizeProp: "offsetWidth",
    sign: 1,
    recedeOrigin: "0% 50%"
  },
  left: {
    side: "left",
    axis: "x",
    scrollProp: "scrollLeft",
    clientSizeProp: "clientWidth",
    offsetSizeProp: "offsetWidth",
    sign: -1,
    recedeOrigin: "100% 50%"
  }
};
function geometryFor(side) {
  return GEOMETRY[side];
}
function mapScroll(value, maxDetent, sign) {
  return sign === 1 ? value : maxDetent - value;
}
var RECEDE_SHIFT_PX = 8;
function recedeTransform(geometry, progress, scale) {
  let shift = geometry.sign * RECEDE_SHIFT_PX * progress, x = geometry.axis === "x" ? shift : 0, y = geometry.axis === "y" ? shift : 0;
  return `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
}

// packages/scrollsheet/src/motion/scroll-animator.ts
var EASE = (t) => 1 - Math.pow(1 - t, 3.2);
function jumpScroll(el, axis, raw) {
  let opts = { behavior: "instant" };
  if (axis === "y")
    opts.top = raw;
  else
    opts.left = raw;
  el.scrollTo(opts);
}
function animateScrollTo(el, target, durationMs, axis = "y", suspendSnap = !1) {
  let scrollProp = axis === "y" ? "scrollTop" : "scrollLeft", onHold = typeof suspendSnap === "function" ? suspendSnap : null, previousSnapType = el.style.scrollSnapType;
  if (suspendSnap)
    el.style.scrollSnapType = "none";
  let from = el[scrollProp], delta = target - from, raf = 0, done = !1, resolveFinished, finished = new Promise((resolve) => {
    resolveFinished = resolve;
  }), stop = (completed, hold) => {
    if (done)
      return;
    if (done = !0, cancelAnimationFrame(raf), el.removeEventListener("pointerdown", onInput), el.removeEventListener("wheel", onInput), el.removeEventListener("touchstart", onInput), suspendSnap && !hold)
      el.style.scrollSnapType = previousSnapType;
    resolveFinished(completed);
  }, onInput = () => {
    if (done)
      return;
    stop(!1, !!onHold), onHold?.();
  }, setRaw = (value) => jumpScroll(el, axis, value);
  if (Math.abs(delta) < 1)
    return setRaw(target), queueMicrotask(() => stop(!0)), { cancel: () => stop(!1), finished };
  if (el.addEventListener("pointerdown", onInput, { passive: !0 }), !onHold)
    el.addEventListener("wheel", onInput, { passive: !0 });
  el.addEventListener("touchstart", onInput, { passive: !0 });
  let start = performance.now(), tick = (now) => {
    let t = Math.min(1, (now - start) / durationMs);
    if (setRaw(from + delta * EASE(t)), t >= 1)
      stop(!0);
    else
      raf = requestAnimationFrame(tick);
  };
  return raf = requestAnimationFrame(tick), { cancel: () => stop(!1), finished };
}

// packages/scrollsheet/src/motion/spring.ts
function createSpringSolver(stiffness, damping, mass, velocity) {
  let undampedAngularFreq = Math.sqrt(stiffness / mass), dampingRatio = damping / (2 * Math.sqrt(stiffness * mass)), v0 = -velocity;
  if (dampingRatio < 1) {
    let angularFreq = undampedAngularFreq * Math.sqrt(1 - dampingRatio * dampingRatio), A = (v0 + dampingRatio * undampedAngularFreq) / angularFreq, sinCoeff = dampingRatio * undampedAngularFreq * A + angularFreq, cosCoeff = dampingRatio * undampedAngularFreq - A * angularFreq;
    return (t) => {
      let envelope = Math.exp(-dampingRatio * undampedAngularFreq * t), sin = Math.sin(angularFreq * t), cos = Math.cos(angularFreq * t);
      return {
        value: 1 - envelope * (A * sin + cos),
        velocity: envelope * (sinCoeff * sin + cosCoeff * cos)
      };
    };
  }
  if (dampingRatio === 1) {
    let C = v0 + undampedAngularFreq;
    return (t) => {
      let envelope = Math.exp(-undampedAngularFreq * t);
      return {
        value: 1 - envelope * (1 + C * t),
        velocity: envelope * (undampedAngularFreq * C * t - v0)
      };
    };
  }
  let dampedAngularFreq = undampedAngularFreq * Math.sqrt(dampingRatio * dampingRatio - 1), P = (v0 + dampingRatio * undampedAngularFreq) / dampedAngularFreq, sinhCoeff = dampingRatio * undampedAngularFreq * P - dampedAngularFreq, coshCoeff = dampingRatio * undampedAngularFreq - P * dampedAngularFreq;
  return (t) => {
    let envelope = Math.exp(-dampingRatio * undampedAngularFreq * t), freqForT = Math.min(dampedAngularFreq * t, 300), sinh = Math.sinh(freqForT), cosh = Math.cosh(freqForT);
    return {
      value: 1 - envelope * (P * sinh + cosh),
      velocity: envelope * (sinhCoeff * sinh + coshCoeff * cosh)
    };
  };
}
function spring2(config = {}) {
  let { stiffness = 260, damping = 30, mass = 1, velocity = 0, restDelta = 0.001 } = config, resolveAt = createSpringSolver(stiffness, damping, mass, velocity), t = 0, settled = !1;
  while (t < 2) {
    let sample = resolveAt(t);
    if (Math.abs(1 - sample.value) < restDelta && Math.abs(sample.velocity) < restDelta * 10) {
      settled = !0;
      break;
    }
    t += 0.004166666666666667;
  }
  if (!settled)
    throw Error(`spring() did not settle within 2000ms (stiffness=${stiffness}, damping=${damping}, mass=${mass}, restDelta=${restDelta}) — check for near-zero damping/stiffness or an ` + "unreachable restDelta.");
  let durationMs = Math.round(t * 1000), samples = Math.max(2, Math.round(durationMs / 1000 * 60)), candidates = [];
  for (let i = 0;i <= samples; i++) {
    let p = i / samples;
    candidates.push({ p, y: resolveAt(p * t).value });
  }
  let keep = Array(candidates.length).fill(!1);
  keep[0] = keep[candidates.length - 1] = !0;
  let stack = [[0, candidates.length - 1]];
  while (stack.length) {
    let [lo, hi] = stack.pop();
    if (hi - lo < 2)
      continue;
    let a = candidates[lo], b = candidates[hi], worst = -1, worstError = 0.0015;
    for (let i = lo + 1;i < hi; i++) {
      let c = candidates[i], predicted = a.y + (b.y - a.y) * (c.p - a.p) / (b.p - a.p), error = Math.abs(c.y - predicted);
      if (error > worstError)
        worstError = error, worst = i;
    }
    if (worst >= 0)
      keep[worst] = !0, stack.push([lo, worst], [worst, hi]);
  }
  let kept = candidates.filter((_, i) => keep[i]);
  return { easing: `linear(${kept.map((c, i) => {
    let rounded = Math.round(c.y * 1000) / 1000;
    return i === 0 || i === kept.length - 1 ? String(rounded) : `${rounded} ${Math.round(c.p * 1000) / 10}%`;
  }).join(", ")})`, durationMs };
}
function sampleSpringAt(config, atMs) {
  let { stiffness = 260, damping = 30, mass = 1, velocity = 0 } = config, resolveAt = createSpringSolver(stiffness, damping, mass, velocity);
  if (atMs === Number.POSITIVE_INFINITY)
    return { value: 1, velocity: 0 };
  let t = Number.isNaN(atMs) ? 0 : Math.max(0, atMs) / 1000;
  return resolveAt(t);
}
var SHEET_SPRING_CONFIG = {
  stiffness: 380,
  damping: 38,
  mass: 1
}, SHEET_SPRING = /* @__PURE__ */ spring2(SHEET_SPRING_CONFIG);

// packages/scrollsheet/src/internal/content-helpers.ts
var SETTLE_FALLBACK_MS = 120, USER_SCROLL_ATTRIBUTION_MS = 1500, PHANTOM_SCROLL_JUMP_PX = 120, PROGRAMMATIC_SCROLL_MARK_MS = 150;
function isMarkLive(markAt, now) {
  return markAt !== 0 && now - markAt < PROGRAMMATIC_SCROLL_MARK_MS;
}
function isPhantomScrollStep(prev, pos, guardEnabled, lastUserInputAt, now, tweenActive, dragging, wheelSession) {
  let inputStale = lastUserInputAt === 0 || now - lastUserInputAt > USER_SCROLL_ATTRIBUTION_MS;
  return prev !== null && guardEnabled && Math.abs(pos - prev) > PHANTOM_SCROLL_JUMP_PX && inputStale && !tweenActive && !dragging && !wheelSession;
}
var TRAVEL_MS = 380, NO_DRAG_SELECTOR = "button, a, input, textarea, select, label, [contenteditable], [data-scrollsheet-no-drag], [data-vaul-no-drag]", DRAG_VELOCITY_WINDOW_MS = 100, CENTER_ZOOM_RANGE = 0.05, DRAG_PROJECTION_MS = 160, DRAG_CLICK_SUPPRESS_PX = 4, RECEDE_SCALE_DELTA = 0.06, RECEDE_DIM_MAX = 0.14, BACKGROUND_SCALE_DELTA = 0.06, BACKGROUND_RADIUS_MAX_PX = 12, BACKGROUND_PARALLAX_PX = 24, FULL_HEIGHT_RADIUS_FLATTEN_PX = 48, DEFAULT_RADIUS_PX = 16, MAX_RELEASE_VELOCITY_AGE_MS = 80, MIN_DISPLACEMENT_FOR_VELOCITY_PX = 24;
function readRevealed(track, geometry, maxDetent) {
  let rawClamped = Math.min(Math.max(track[geometry.scrollProp], 0), maxDetent);
  return mapScroll(rawClamped, maxDetent, geometry.sign);
}
function setBoolAttr(el, attr, value) {
  if (el.hasAttribute(attr) !== value)
    el.toggleAttribute(attr, value);
}
function clamp01(x) {
  return Math.min(1, Math.max(0, x));
}
function resolveClosedBy(escapeDismissible) {
  return escapeDismissible ? "closerequest" : "none";
}
var OFFSCREEN_EXTRA_PX = 32;
function transformSide(side, detached, panel) {
  if (side !== "bottom" || !detached || typeof matchMedia !== "function" || !matchMedia("(min-width: 768px)").matches)
    return side;
  return panel != null && typeof getComputedStyle === "function" && getComputedStyle(panel).direction === "rtl" ? "left" : "right";
}
var RESTING_EDGE = {
  bottom: ["bottom", "marginBottom"],
  top: ["top", "marginTop"],
  left: ["left", "marginLeft"],
  right: ["right", "marginRight"]
};
function restingInset(panel, side) {
  if (!panel || typeof getComputedStyle !== "function")
    return 0;
  let style = getComputedStyle(panel), total = 0;
  for (let prop of RESTING_EDGE[side]) {
    let value = Number.parseFloat(style[prop] ?? "");
    if (Number.isFinite(value))
      total += Math.max(0, value);
  }
  return total;
}
function offscreenTransform(side, v, restingInsetPx = 0) {
  let dir = geometryFor(side).sign, pct = (v * dir * 100).toFixed(3), px = (v * dir * (OFFSCREEN_EXTRA_PX + Math.max(0, restingInsetPx))).toFixed(3), t = `calc(${pct}% + ${px}px)`;
  return side === "left" || side === "right" ? `translate3d(${t}, 0, 0)` : `translate3d(0, ${t}, 0)`;
}
function restoreFocusFallback(previous) {
  if (!previous || !document.body.contains(previous))
    return;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (!document.body.contains(previous))
        return;
      let active = document.activeElement;
      if (active === previous)
        return;
      if (active !== document.body && active !== document.documentElement && active !== null)
        return;
      previous.focus({ preventScroll: !0 });
    });
  });
}
function clearRecede(panel) {
  if (!panel)
    return;
  panel.style.transform = "", panel.style.transition = "", panel.style.transformOrigin = "", panel.style.removeProperty("--scrollsheet-recede-dim"), panel.style.removeProperty("--scrollsheet-stack-progress");
}
function applyRecede(panel, side, progress, live) {
  if (!panel)
    return;
  let geometry = geometryFor(side), clamped = clamp01(progress), scale = 1 - clamped * RECEDE_SCALE_DELTA;
  panel.style.transition = live ? "none" : "transform var(--scrollsheet-dur) var(--scrollsheet-ease)", panel.style.transform = recedeTransform(geometry, clamped, scale), panel.style.transformOrigin = geometry.recedeOrigin, panel.style.setProperty("--scrollsheet-recede-dim", String(clamped * RECEDE_DIM_MAX)), panel.style.setProperty("--scrollsheet-stack-progress", String(clamped));
}
function springTransition(speed, ...props) {
  let timing = `${Math.round(SHEET_SPRING.durationMs / speed)}ms ${env().linearEasing ? SHEET_SPRING.easing : "ease-out"}`;
  return props.map((prop) => `${prop} ${timing}`).join(", ");
}
function applyBackgroundEffect(el, effect, progress, live, speed = 1) {
  let clamped = clamp01(progress);
  if (el.style.transition = live ? "none" : springTransition(speed, "transform", "border-radius"), effect === "scale") {
    let scale = 1 - clamped * BACKGROUND_SCALE_DELTA;
    el.style.transformOrigin = "50% 0%", el.style.borderRadius = `${Math.round(clamped * BACKGROUND_RADIUS_MAX_PX)}px`, el.style.transform = `translate3d(0, calc(env(safe-area-inset-top, 0px) * ${clamped}), 0) scale(${scale})`;
  } else
    el.style.transform = `translate3d(0, ${Math.round(-clamped * BACKGROUND_PARALLAX_PX)}px, 0)`;
}
function px(value) {
  return Number.parseFloat(value) || 0;
}
function measureContentHeight(body, offsetSizeProp, fill, panelStyle, axis) {
  let measured;
  if (fill) {
    let style = body.style;
    if (axis === "y") {
      let prev = style.flex;
      style.flex = "0 0 auto", measured = body[offsetSizeProp], style.flex = prev;
    } else {
      let prev = style.alignSelf;
      style.alignSelf = "flex-start", measured = body[offsetSizeProp], style.alignSelf = prev;
    }
  } else
    measured = body[offsetSizeProp];
  if (panelStyle.boxSizing !== "border-box")
    return measured;
  let s = panelStyle, boxExtra = axis === "y" ? px(s.paddingTop) + px(s.paddingBottom) + px(s.borderTopWidth) + px(s.borderBottomWidth) : px(s.paddingLeft) + px(s.paddingRight) + px(s.borderLeftWidth) + px(s.borderRightWidth);
  return measured + boxExtra;
}
function applyFullHeightRadius(panel, side, radiusPx) {
  let r = `${Math.max(0, radiusPx)}px`, mask = { bottom: [1, 1, 0, 0], top: [0, 0, 1, 1], left: [0, 1, 1, 0], right: [1, 0, 0, 1] }[side];
  panel.style.borderRadius = mask.map((on) => on ? r : "0").join(" ");
}
function fillProgressAtDetents(target, resolved, revealed) {
  target.clear();
  for (let detent of resolved) {
    let progress = detent.height > 0 ? clamp01(revealed / detent.height) : 0;
    target.set(detent.height, progress);
  }
}
function round3(x) {
  return String(Math.round(x * 1000) / 1000);
}
function sdaOwnsBackdrop(sdaSupported, phase) {
  return sdaSupported && phase === "open";
}
function sampleViewportGap(target) {
  let vv = window.visualViewport;
  if (vv && vv.scale === 1) {
    let layoutH = document.documentElement.clientHeight || window.innerHeight;
    target.current = Math.max(0, layoutH - vv.height);
  }
}

// packages/scrollsheet/src/internal/detents.ts
function resolveDetent(spec, ctx) {
  let max = Math.max(0, ctx.viewportHeight - ctx.topInset);
  if (spec === "full")
    return max;
  if (spec === "medium")
    return Math.min(max, ctx.viewportHeight * 0.5);
  if (spec === "content")
    return Math.min(max, ctx.contentHeight);
  if (typeof spec === "number") {
    if (spec <= 0)
      return 0;
    if (spec <= 1)
      return Math.min(max, ctx.viewportHeight * spec);
    return Math.min(max, spec);
  }
  let px = Number.parseFloat(spec);
  return Number.isFinite(px) ? Math.min(max, Math.max(0, px)) : 0;
}
function resolveDetents(specs, ctx) {
  let seen = /* @__PURE__ */ new Set, resolved = [];
  for (let spec of specs) {
    if (typeof spec !== "number" && spec !== "full" && spec !== "medium" && spec !== "content" && !(typeof spec === "string" && spec.endsWith("px") && Number.isFinite(Number.parseFloat(spec)))) {
      let message = `scrollsheet: ${spec}: full/medium/content/number/px`;
      warnOnce(message, message);
    }
    let height = Math.round(resolveDetent(spec, ctx));
    if (height <= 0 || seen.has(height))
      continue;
    seen.add(height), resolved.push({ spec, height });
  }
  return resolved.sort((a, b) => a.height - b.height).map((d, index) => ({ ...d, index }));
}
function nearestDetent(revealedPx, detents) {
  let best = null, bestDist = Number.POSITIVE_INFINITY;
  for (let d of detents) {
    let dist = Math.abs(revealedPx - d.height);
    if (dist < bestDist)
      best = d, bestDist = dist;
  }
  return best;
}
function isBelowCloseThreshold(revealed, firstDetentHeight, closeThreshold) {
  return revealed < firstDetentHeight * closeThreshold;
}
function clampSequentialDetent(target, startIndex, resolved) {
  if (startIndex < 0)
    return target;
  if (target.index > startIndex + 1)
    return resolved[startIndex + 1] ?? target;
  if (target.index < startIndex - 1)
    return resolved[startIndex - 1] ?? target;
  return target;
}

// packages/scrollsheet/src/internal/lazy-feature.ts
import * as React6 from "react";
function createFeatureLoader(importer) {
  let pending = null, resident = null, preload = () => pending ??= importer().then((m) => resident = m).catch(() => pending = null);
  function useFeature(active) {
    let [mod, setMod] = React6.useState(() => active ? resident : null);
    return React6.useEffect(() => {
      if (!active || mod)
        return;
      let alive = !0;
      return preload().then((resolved) => {
        if (alive && resolved)
          setMod(() => resolved);
      }), () => {
        alive = !1;
      };
    }, [active, mod]), mod;
  }
  return { preload, useFeature };
}

// packages/scrollsheet/src/internal/fallback-sheet-loader.ts
var fallbackSheet = createFeatureLoader(() => import("./chunk-1jqknrfv.mjs"));

// packages/scrollsheet/src/internal/core-css.generated.ts
var CORE_CSS = `.scrollsheet-dialog[data-scrollsheet-side=bottom]{--scrollsheet-keyboard-lift:var(--scrollsheet-keyboard,0px)}.scrollsheet-dialog{width:100%;height:calc(100% + var(--scrollsheet-keyboard-lift,0px));--scrollsheet-ease:${SHEET_SPRING.easing};--scrollsheet-dur:${SHEET_SPRING.durationMs}ms;background:0 0;border:none;outline:none;max-width:none;max-height:none;margin:0;padding:0;position:fixed;inset:0;overflow:clip}.scrollsheet-dialog[data-scrollsheet-state=pre]{display:block}.scrollsheet-dialog::backdrop{background:0 0}:where(.scrollsheet-backdrop){background:var(--scrollsheet-backdrop,#00000052);opacity:0;pointer-events:none;position:fixed;inset:0}.scrollsheet-dialog[data-scrollsheet-state=opening] .scrollsheet-backdrop{opacity:min(var(--scrollsheet-dim,0), 1);transition:opacity var(--scrollsheet-dur) var(--scrollsheet-ease)}.scrollsheet-dialog[data-scrollsheet-state=open] .scrollsheet-backdrop{opacity:min(var(--scrollsheet-dim,0), 1);transition:none}.scrollsheet-dialog[data-scrollsheet-state=closing] .scrollsheet-backdrop{opacity:0;transition:opacity var(--scrollsheet-dur) var(--scrollsheet-ease)}:where(.scrollsheet-top-chrome){height:calc(env(safe-area-inset-top,0px) + 8px);inset:0 0 auto}:where(.scrollsheet-bottom-chrome){height:calc(env(safe-area-inset-bottom,0px) + 32px);inset:auto 0 0}:where(.scrollsheet-top-chrome)~:where([data-scrollsheet-backdrop]){top:calc(env(safe-area-inset-top,0px) + 8px)}:where(.scrollsheet-bottom-chrome)~:where([data-scrollsheet-backdrop]){bottom:calc(env(safe-area-inset-bottom,0px) + 32px)}.scrollsheet-dialog:is([data-scrollsheet-state=pre],[data-scrollsheet-state=opening]) :is(.scrollsheet-top-chrome,.scrollsheet-bottom-chrome){opacity:min(var(--scrollsheet-dim,0), 1);transition:none}.scrollsheet-bottom-sentinel{height:min(calc(max(env(safe-area-inset-bottom,0px), 24px) + 45vh), var(--scrollsheet-reveal,24px));pointer-events:none;position:fixed;inset:auto 0 0}.scrollsheet-track{left:0;right:0;top:var(--scrollsheet-vv-top,0px);height:calc(var(--scrollsheet-vv-height,100%) + var(--scrollsheet-keyboard-lift,0px));overscroll-behavior:contain;scroll-snap-type:y mandatory;scrollbar-width:none;position:fixed;overflow-y:scroll}.scrollsheet-track::-webkit-scrollbar{display:none}.scrollsheet-dialog:is([data-scrollsheet-side=left],[data-scrollsheet-side=right]) .scrollsheet-track{scroll-snap-type:x mandatory;overscroll-behavior-x:none;overflow:scroll hidden}.scrollsheet-dialog[data-scrollsheet-modal=false]{pointer-events:none}.scrollsheet-dialog[data-scrollsheet-modal=false] .scrollsheet-panel{pointer-events:auto;touch-action:none}.scrollsheet-canvas{height:calc(100% + var(--scrollsheet-max-detent,0px));position:relative}.scrollsheet-dialog:is([data-scrollsheet-side=left],[data-scrollsheet-side=right]) .scrollsheet-canvas{width:calc(100% + var(--scrollsheet-max-detent,0px));height:100%}.scrollsheet-canvas:after{content:"";top:calc(100% - var(--scrollsheet-keyboard,0px));--scrollsheet-od:calc(120vh + var(--scrollsheet-keyboard,0px));height:0;box-shadow:0 calc(var(--scrollsheet-od) / 2) 0 calc(var(--scrollsheet-od) / 2) var(--scrollsheet-panel-bg,transparent);pointer-events:none;position:absolute;left:0;right:0}.scrollsheet-dialog[data-scrollsheet-side=top] .scrollsheet-canvas:after{box-shadow:0 -60vh 0 60vh var(--scrollsheet-panel-bg,transparent);top:auto;bottom:100%}.scrollsheet-dialog[data-scrollsheet-side=left] .scrollsheet-canvas:after{width:0;height:auto;box-shadow:-60vw 0 0 60vw var(--scrollsheet-panel-bg,transparent);inset:0 100% 0 auto}.scrollsheet-dialog[data-scrollsheet-side=right] .scrollsheet-canvas:after{width:0;height:auto;box-shadow:60vw 0 0 60vw var(--scrollsheet-panel-bg,transparent);inset:0 auto 0 100%}.scrollsheet-dialog[data-scrollsheet-detached] .scrollsheet-canvas:after{box-shadow:none}.scrollsheet-snap{pointer-events:none;scroll-snap-align:start;width:100%;height:1px;position:absolute;left:0}.scrollsheet-dialog[data-scrollsheet-flick=step] .scrollsheet-snap{scroll-snap-stop:always}.scrollsheet-dialog:is([data-scrollsheet-side=left],[data-scrollsheet-side=right]) .scrollsheet-snap{width:1px;height:100%;top:0;left:auto}.scrollsheet-panel{--scrollsheet-eg:calc(var(--scrollsheet-inset-bottom,0px) + var(--scrollsheet-keyboard,0px));bottom:var(--scrollsheet-eg);left:var(--scrollsheet-inset-x,0px);right:var(--scrollsheet-inset-x,0px);height:var(--scrollsheet-max-detent,auto);max-height:var(--scrollsheet-vv-height,none);will-change:transform;padding-bottom:max(var(--scrollsheet-safe-area,env(safe-area-inset-bottom,0px)), 0px);position:absolute;overflow:hidden;transform:translateY(100%)}.scrollsheet-dialog[data-scrollsheet-side=top] .scrollsheet-panel{bottom:auto;top:var(--scrollsheet-inset-top,0px);left:var(--scrollsheet-inset-x,0px);right:var(--scrollsheet-inset-x,0px);height:var(--scrollsheet-max-detent,auto);padding-bottom:0;padding-top:max(var(--scrollsheet-safe-area-top,env(safe-area-inset-top,0px)), 0px);flex-direction:column;transform:translateY(-100%)}.scrollsheet-dialog:is([data-scrollsheet-side=left],[data-scrollsheet-side=right]) .scrollsheet-panel{top:var(--scrollsheet-inset-y,0px);bottom:var(--scrollsheet-inset-y,0px);width:var(--scrollsheet-max-detent,auto);height:auto;padding-top:max(var(--scrollsheet-safe-area-top,env(safe-area-inset-top,0px)), 0px)}.scrollsheet-dialog[data-scrollsheet-side=left] .scrollsheet-panel{right:auto;left:var(--scrollsheet-inset-left,0px);padding-left:max(var(--scrollsheet-safe-area-left,env(safe-area-inset-left,0px)), 0px);flex-direction:row;transform:translate(-100%)}.scrollsheet-dialog[data-scrollsheet-side=right] .scrollsheet-panel{left:auto;right:var(--scrollsheet-inset-right,0px);padding-right:max(var(--scrollsheet-safe-area-right,env(safe-area-inset-right,0px)), 0px);transform:translate(100%)}.scrollsheet-dialog:is([data-scrollsheet-side=top],[data-scrollsheet-side=left]) .scrollsheet-panel{justify-content:flex-end;display:flex}.scrollsheet-dialog[data-scrollsheet-side=left] .scrollsheet-panel>*{flex:0 0 100%;min-width:0}:where(.scrollsheet-panel,[data-scrollsheet-nested-scroll]){scrollbar-width:none}:where(.scrollsheet-panel,[data-scrollsheet-nested-scroll])::-webkit-scrollbar{display:none}:where(.scrollsheet-dialog[data-scrollsheet-scrollbar=overlay] [data-scrollsheet-nested-scroll]){position:relative}:where(.scrollsheet-panel){--scrollsheet-radius:20px;background:var(--scrollsheet-bg,#fff);color:var(--scrollsheet-fg,#1d1d1f);border-radius:var(--scrollsheet-radius) var(--scrollsheet-radius) 0 0;box-shadow:var(--scrollsheet-shadow,0 -8px 32px #00000029)}:where([data-scrollsheet-theme=dark]) :where(.scrollsheet-panel){background:var(--scrollsheet-bg,#1c1c1e);color:var(--scrollsheet-fg,#f5f5f7)}@media (prefers-color-scheme:dark){:where([data-scrollsheet-theme=system]) :where(.scrollsheet-panel){background:var(--scrollsheet-bg,#1c1c1e);color:var(--scrollsheet-fg,#f5f5f7)}}.scrollsheet-dialog[data-scrollsheet-side=top] :where(.scrollsheet-panel){border-radius:0 0 var(--scrollsheet-radius) var(--scrollsheet-radius);box-shadow:var(--scrollsheet-shadow,0 8px 32px #00000029)}.scrollsheet-dialog[data-scrollsheet-side=left] :where(.scrollsheet-panel){box-shadow:var(--scrollsheet-shadow,8px 0 32px #00000029);border-radius:0}.scrollsheet-dialog[data-scrollsheet-side=right] :where(.scrollsheet-panel){box-shadow:var(--scrollsheet-shadow,-8px 0 32px #00000029);border-radius:0}@media (min-width:768px){:where(.scrollsheet-dialog[data-scrollsheet-side=bottom]) :where(.scrollsheet-panel),:where(.scrollsheet-dialog[data-scrollsheet-side=bottom]) .scrollsheet-canvas:after{width:min(var(--scrollsheet-max-inline,640px), calc(100% - 2 * var(--scrollsheet-desktop-margin,24px)));margin-inline:auto var(--scrollsheet-desktop-margin,24px)}.scrollsheet-dialog[data-scrollsheet-side=bottom] .scrollsheet-panel{--scrollsheet-inset-bottom:var(--scrollsheet-desktop-margin,24px);--scrollsheet-dg:calc(var(--scrollsheet-desktop-margin,24px) + var(--scrollsheet-inset-x,0px) + 32px)}.scrollsheet-dialog[data-scrollsheet-side=bottom]:where([data-scrollsheet-detached]) .scrollsheet-panel,.scrollsheet-dialog[data-scrollsheet-side=bottom][data-scrollsheet-state=closing]:where([data-scrollsheet-detached]) .scrollsheet-panel{transform:translate3d(calc(100% + var(--scrollsheet-dg,32px)), 0, 0)}.scrollsheet-dialog[data-scrollsheet-side=bottom]:where([data-scrollsheet-detached][data-scrollsheet-rtl]) .scrollsheet-panel,.scrollsheet-dialog[data-scrollsheet-side=bottom][data-scrollsheet-state=closing]:where([data-scrollsheet-detached][data-scrollsheet-rtl]) .scrollsheet-panel{transform:translate3d(calc(-100% - var(--scrollsheet-dg,32px)), 0, 0)}.scrollsheet-dialog[data-scrollsheet-side=top] .scrollsheet-panel{top:var(--scrollsheet-desktop-margin,24px);border-radius:var(--scrollsheet-radius)}.scrollsheet-dialog[data-scrollsheet-side=bottom] :where(.scrollsheet-handle){opacity:0;pointer-events:none;width:5px;height:44px;margin:-22px 0 0;position:absolute;top:50%;left:10px}.scrollsheet-dialog[data-scrollsheet-side=bottom] :where(.scrollsheet-handle:focus-visible){opacity:1;pointer-events:auto}.scrollsheet-dialog[data-scrollsheet-side=bottom][data-scrollsheet-has-handle] :where(.scrollsheet-body){padding-top:18px}:where(.scrollsheet-dialog[data-scrollsheet-side=top]) :where(.scrollsheet-panel),:where(.scrollsheet-dialog[data-scrollsheet-side=top]) .scrollsheet-canvas:after{max-width:var(--scrollsheet-max-inline,640px);margin-inline:auto}}.scrollsheet-dialog[data-scrollsheet-detached] :where(.scrollsheet-panel){padding-bottom:max(var(--scrollsheet-safe-area,0px), 0px);border-radius:var(--scrollsheet-radius)}.scrollsheet-dialog[data-scrollsheet-detached][data-scrollsheet-side=bottom] :where(.scrollsheet-panel){--scrollsheet-eg:calc(max(var(--scrollsheet-inset-bottom,0px), env(safe-area-inset-bottom,0px)) + var(--scrollsheet-keyboard,0px));bottom:var(--scrollsheet-eg)}.scrollsheet-dialog[data-scrollsheet-scrollbar=native] :is(.scrollsheet-panel,[data-scrollsheet-nested-scroll]){scrollbar-width:auto}.scrollsheet-dialog[data-scrollsheet-scrollbar=native] :is(.scrollsheet-panel,[data-scrollsheet-nested-scroll])::-webkit-scrollbar{display:block}.scrollsheet-dialog:is([data-scrollsheet-state=opening],[data-scrollsheet-state=open]) .scrollsheet-panel{transform:translate(0,0)}.scrollsheet-dialog[data-scrollsheet-state=closing] .scrollsheet-panel{transform:translate3d(0, calc(100% + var(--scrollsheet-eg,0px) + 32px), 0)}.scrollsheet-dialog[data-scrollsheet-side=top][data-scrollsheet-state=closing] .scrollsheet-panel{transform:translate3d(0, calc(-100% - var(--scrollsheet-inset-top,0px) - 32px), 0)}.scrollsheet-dialog[data-scrollsheet-side=left][data-scrollsheet-state=closing] .scrollsheet-panel{transform:translate3d(calc(-100% - var(--scrollsheet-inset-left,0px) - 32px), 0, 0)}.scrollsheet-dialog[data-scrollsheet-side=right][data-scrollsheet-state=closing] .scrollsheet-panel{transform:translate3d(calc(100% + var(--scrollsheet-inset-right,0px) + 32px), 0, 0)}.scrollsheet-dialog:is([data-scrollsheet-at-max],[data-scrollsheet-kb]) .scrollsheet-panel{overflow-y:auto}.scrollsheet-dialog[data-scrollsheet-kb][data-scrollsheet-side=bottom] .scrollsheet-panel{--scrollsheet-eg:calc(var(--scrollsheet-inset-bottom,0px) + var(--scrollsheet-keyboard,0px) + var(--scrollsheet-kb-hang,0px));box-shadow:none;border-bottom-right-radius:0;border-bottom-left-radius:0}.scrollsheet-kb-fade{display:none}.scrollsheet-dialog[data-scrollsheet-kb][data-scrollsheet-side=bottom]:not([data-scrollsheet-has-footer]) .scrollsheet-kb-fade{left:var(--scrollsheet-inset-x,0px);right:var(--scrollsheet-inset-x,0px);bottom:calc(var(--scrollsheet-keyboard,0px) + var(--scrollsheet-kb-hang,0px));background:linear-gradient(to bottom, transparent, var(--scrollsheet-panel-bg,#fff) 75%);pointer-events:none;z-index:1;height:18px;display:block;position:absolute}.scrollsheet-dialog:is([data-scrollsheet-handle-only],[data-scrollsheet-disable-drag]):not([data-scrollsheet-at-max],[data-scrollsheet-at-nested-boundary],[data-scrollsheet-kb]) :is(.scrollsheet-track,.scrollsheet-canvas){touch-action:none}.scrollsheet-dialog:is([data-scrollsheet-handle-only],[data-scrollsheet-disable-drag]) .scrollsheet-panel{touch-action:pan-y}.scrollsheet-dialog:is([data-scrollsheet-handle-only],[data-scrollsheet-disable-drag]):not([data-scrollsheet-at-nested-boundary]) .scrollsheet-panel{overscroll-behavior:contain}.scrollsheet-dialog[data-scrollsheet-at-nested-boundary] :is(.scrollsheet-track,.scrollsheet-canvas){touch-action:pan-y}.scrollsheet-dialog:is([data-scrollsheet-side=left],[data-scrollsheet-side=right])[data-scrollsheet-at-nested-boundary] :is(.scrollsheet-track,.scrollsheet-canvas){touch-action:pan-x}:where(.scrollsheet-scrollbar){top:0;width:var(--scrollsheet-scrollbar-width,4px);box-sizing:border-box;background:var(--scrollsheet-scrollbar-color,#00000052);opacity:0;pointer-events:none;z-index:2;background-clip:padding-box;border:1px solid #ffffff38;border-radius:999px;transition:opacity .4s;position:absolute;inset-inline-end:3px}.scrollsheet-scrollbar[data-visible]{opacity:1;transition:opacity .12s}@media (prefers-reduced-motion:reduce){:where(.scrollsheet-scrollbar){transition:none}}.scrollsheet-panel:before{content:"";z-index:1;pointer-events:none;opacity:var(--scrollsheet-recede-dim,0);background:#000;position:absolute;inset:0}.scrollsheet-dialog[data-scrollsheet-behind] .scrollsheet-panel{--scrollsheet-recede-dim:.14;--scrollsheet-stack-progress:1;transform-origin:50% 0;transition:transform var(--scrollsheet-dur) var(--scrollsheet-ease);transform:translateY(8px)scale(.94)}.scrollsheet-dialog[data-scrollsheet-behind] .scrollsheet-panel:before{transition:opacity var(--scrollsheet-dur) var(--scrollsheet-ease)}.scrollsheet-dialog[data-scrollsheet-side=top][data-scrollsheet-behind] .scrollsheet-panel{transform-origin:50% 100%;transform:translateY(-8px)scale(.94)}.scrollsheet-dialog[data-scrollsheet-side=left][data-scrollsheet-behind] .scrollsheet-panel{transform-origin:100%;transform:translate(-8px)scale(.94)}.scrollsheet-dialog[data-scrollsheet-side=right][data-scrollsheet-behind] .scrollsheet-panel{transform-origin:0%;transform:translate(8px)scale(.94)}.scrollsheet-track,.scrollsheet-canvas,.scrollsheet-panel,.scrollsheet-dialog:focus-visible,.scrollsheet-track:focus-visible,.scrollsheet-canvas:focus-visible,.scrollsheet-panel:focus-visible{outline:none}[data-scrollsheet-dragging]{-webkit-user-select:none;user-select:none}[data-scrollsheet-dragging] .scrollsheet-panel{cursor:grabbing}.scrollsheet-footer{z-index:1;border-bottom:max(var(--scrollsheet-safe-area,env(safe-area-inset-bottom,0px)), 0px) solid transparent;flex:none;margin-top:auto;position:sticky;bottom:0}:where(.scrollsheet-footer){background:var(--scrollsheet-panel-bg,transparent)}.scrollsheet-dialog:is([data-scrollsheet-side=top],[data-scrollsheet-side=center],[data-scrollsheet-detached],[data-scrollsheet-kb]) .scrollsheet-footer{border-bottom-width:0}.scrollsheet-dialog[data-scrollsheet-has-footer] .scrollsheet-panel{scroll-padding-bottom:var(--scrollsheet-footer-height,0px);padding-bottom:0;display:flex}.scrollsheet-dialog[data-scrollsheet-has-footer]:not([data-scrollsheet-side=left]) .scrollsheet-panel{flex-direction:column}.scrollsheet-dialog[data-scrollsheet-side=bottom][data-scrollsheet-has-footer]:not([data-scrollsheet-at-max],[data-scrollsheet-kb]) .scrollsheet-panel{overflow:clip}.scrollsheet-dialog[data-scrollsheet-has-footer] [data-scrollsheet-body]{flex-direction:column;display:flex}.scrollsheet-dialog[data-scrollsheet-has-footer]:not([data-scrollsheet-side=left]) [data-scrollsheet-body]:not([data-scrollsheet-fill]){flex:1 0 auto}.scrollsheet-dialog:is([data-scrollsheet-side=top],[data-scrollsheet-side=left],[data-scrollsheet-side=right]) .scrollsheet-panel{scroll-padding-bottom:calc(var(--scrollsheet-keyboard,0px) + var(--scrollsheet-footer-height,0px))}.scrollsheet-dialog:is([data-scrollsheet-side=top],[data-scrollsheet-side=left],[data-scrollsheet-side=right]) .scrollsheet-footer{bottom:var(--scrollsheet-keyboard,0px)}.scrollsheet-dialog:is([data-scrollsheet-side=top],[data-scrollsheet-side=left],[data-scrollsheet-side=right]) [data-scrollsheet-body]{padding-bottom:var(--scrollsheet-keyboard,0px)}:where([data-scrollsheet-body]){display:flow-root}.scrollsheet-panel[data-scrollsheet-fill]{flex-direction:column;display:flex}[data-scrollsheet-body][data-scrollsheet-fill]{flex-direction:column;flex:1;min-height:0;display:flex}@media (prefers-reduced-motion:reduce){.scrollsheet-dialog .scrollsheet-panel,.scrollsheet-dialog .scrollsheet-backdrop{transition:none!important}}@supports (animation-timeline:scroll()){@property --scrollsheet-progress{syntax:"<number>";inherits:true;initial-value:0}.scrollsheet-dialog[data-scrollsheet-sda]{timeline-scope:--scrollsheet-track}.scrollsheet-dialog[data-scrollsheet-sda] .scrollsheet-track{scroll-timeline:--scrollsheet-track y}.scrollsheet-dialog[data-scrollsheet-sda]:is([data-scrollsheet-side=left],[data-scrollsheet-side=right]) .scrollsheet-track{scroll-timeline:--scrollsheet-track x}.scrollsheet-dialog[data-scrollsheet-sda][data-scrollsheet-state=open] .scrollsheet-backdrop{animation:linear both scrollsheet-fade,linear both scrollsheet-progress-var;animation-timeline:--scrollsheet-track,--scrollsheet-track;animation-range:var(--scrollsheet-fade-start,0px) var(--scrollsheet-fade-end,100%), 0px var(--scrollsheet-first-detent,100%)}.scrollsheet-dialog[data-scrollsheet-sda][data-scrollsheet-state=open]:is([data-scrollsheet-side=top],[data-scrollsheet-side=left]) .scrollsheet-backdrop{animation-direction:reverse,reverse;animation-range:calc(var(--scrollsheet-max-detent,0px) - var(--scrollsheet-fade-end,0px)) calc(var(--scrollsheet-max-detent,0px) - var(--scrollsheet-fade-start,0px)), calc(var(--scrollsheet-max-detent,0px) - var(--scrollsheet-first-detent,0px)) var(--scrollsheet-max-detent,0px)}@keyframes scrollsheet-fade{0%{opacity:0}to{opacity:1}}@keyframes scrollsheet-progress-var{0%{--scrollsheet-progress:0}to{--scrollsheet-progress:1}}}@media (forced-colors:active){:where(.scrollsheet-backdrop){forced-color-adjust:none}:where(.scrollsheet-panel){color:canvastext;box-shadow:none;background:canvas;border:1px solid buttonborder}.scrollsheet-dialog:is([data-scrollsheet-side=top],[data-scrollsheet-side=left],[data-scrollsheet-side=right]) :where(.scrollsheet-panel){box-shadow:none}:where(.scrollsheet-scrollbar){background:highlight}}.scrollsheet-dialog[data-scrollsheet-side=center] .scrollsheet-track{scroll-snap-type:none;box-sizing:border-box;padding:var(--scrollsheet-center-gutter,20px);padding-bottom:calc(var(--scrollsheet-center-gutter,20px) + var(--scrollsheet-keyboard,0px));place-items:center;display:grid;overflow:hidden}.scrollsheet-dialog[data-scrollsheet-side=center] .scrollsheet-canvas{display:contents}.scrollsheet-dialog[data-scrollsheet-side=center] .scrollsheet-canvas:after{content:none}.scrollsheet-dialog[data-scrollsheet-side=center] .scrollsheet-panel{width:auto;height:auto;max-inline-size:var(--scrollsheet-center-max-inline,min(560px, 100%));max-block-size:var(--scrollsheet-center-max-block,100%);border-radius:var(--scrollsheet-radius,16px);padding-bottom:0;position:static;inset:auto;overflow:auto}.scrollsheet-dialog[data-scrollsheet-side=center] .scrollsheet-handle{display:none}.scrollsheet-dialog[data-scrollsheet-side=center]:is([data-scrollsheet-state=pre],[data-scrollsheet-state=closing]) .scrollsheet-panel{opacity:0;transform:scale(.95)}.scrollsheet-handle:before,.scrollsheet-close:before{content:"";width:max(100%,44px);height:44px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}:where(.scrollsheet-handle){background:var(--scrollsheet-handle,#0003);cursor:grab;width:44px;height:5px;box-shadow:0 0 0 2px transparent, 0 0 0 calc(2px + var(--scrollsheet-focus-ring-width,2px)) transparent;transition:transform .18s var(--scrollsheet-ease), background .18s ease, box-shadow .15s ease;border:none;border-radius:999px;outline:none;margin:8px auto;padding:0;display:block;position:relative}:where(.scrollsheet-handle:hover){background:var(--scrollsheet-handle-hover,#00000052)}:where(.scrollsheet-handle:active){cursor:grabbing;transform:scaleX(1.3)}:where([data-scrollsheet-theme=dark]) :where(.scrollsheet-handle){background:var(--scrollsheet-handle,#ffffff52)}:where([data-scrollsheet-theme=dark]) :where(.scrollsheet-handle:hover){background:var(--scrollsheet-handle-hover,#ffffff75)}@media (prefers-color-scheme:dark){:where([data-scrollsheet-theme=system]) :where(.scrollsheet-handle){background:var(--scrollsheet-handle,#ffffff52)}:where([data-scrollsheet-theme=system]) :where(.scrollsheet-handle:hover){background:var(--scrollsheet-handle-hover,#ffffff75)}}:where(.scrollsheet-handle[data-scrollsheet-handle-variant=floating]){z-index:1;margin:0;position:absolute;top:8px;left:50%;translate:-50%}:where(.scrollsheet-canvas>.scrollsheet-handle[data-scrollsheet-handle-variant=outside]){left:50%;bottom:calc(var(--scrollsheet-ib,0px) + var(--scrollsheet-keyboard,0px) + var(--scrollsheet-kb-hang,0px) + var(--scrollsheet-max-detent,0px) + 10px);background:var(--scrollsheet-handle,#fffc);margin:0;position:absolute;translate:-50%}.scrollsheet-dialog:not([data-scrollsheet-state=open]) .scrollsheet-canvas>.scrollsheet-handle[data-scrollsheet-handle-variant=outside]{opacity:0;transition:opacity .12s}.scrollsheet-dialog[data-scrollsheet-modal=false] .scrollsheet-handle[data-scrollsheet-handle-variant=outside]{pointer-events:auto;touch-action:none}:where(.scrollsheet-close){top:12px;z-index:1;background:var(--scrollsheet-close-bg,#0000000f);width:28px;height:28px;color:var(--scrollsheet-close-color,#0000008c);cursor:pointer;box-shadow:0 0 0 2px transparent, 0 0 0 calc(2px + var(--scrollsheet-focus-ring-width,2px)) transparent;border:none;border-radius:999px;outline:none;place-items:center;padding:0;transition:background .15s,color .15s,box-shadow .15s;display:grid;position:absolute;inset-inline-end:12px}.scrollsheet-close:before{width:44px}:where(.scrollsheet-close:hover){background:var(--scrollsheet-close-bg-hover,#0000001a);color:var(--scrollsheet-close-color-hover,#000000bf)}:where([data-scrollsheet-theme=dark]) :where(.scrollsheet-close){background:var(--scrollsheet-close-bg,#ffffff17);color:var(--scrollsheet-close-color,#ffffff9e)}:where([data-scrollsheet-theme=dark]) :where(.scrollsheet-close:hover){background:var(--scrollsheet-close-bg-hover,#ffffff24);color:var(--scrollsheet-close-color-hover,#ffffffd9)}@media (prefers-color-scheme:dark){:where([data-scrollsheet-theme=system]) :where(.scrollsheet-close){background:var(--scrollsheet-close-bg,#ffffff17);color:var(--scrollsheet-close-color,#ffffff9e)}:where([data-scrollsheet-theme=system]) :where(.scrollsheet-close:hover){background:var(--scrollsheet-close-bg-hover,#ffffff24);color:var(--scrollsheet-close-color-hover,#ffffffd9)}}:where(.scrollsheet-close:focus-visible),:where(.scrollsheet-handle:focus-visible){box-shadow:0 0 0 2px transparent, 0 0 0 calc(2px + var(--scrollsheet-focus-ring-width,2px)) var(--scrollsheet-focus-ring,#6366f199);outline:none}.scrollsheet-dialog:is([data-scrollsheet-side=left],[data-scrollsheet-side=right]) .scrollsheet-handle:before{width:44px;height:max(100%,44px)}.scrollsheet-dialog:is([data-scrollsheet-side=left],[data-scrollsheet-side=right]) :where(.scrollsheet-handle){width:5px;height:44px;margin:auto 8px}.scrollsheet-dialog:is([data-scrollsheet-side=left],[data-scrollsheet-side=right]) :where(.scrollsheet-handle:active){transform:scaleY(1.3)}@media (forced-colors:active){:where(.scrollsheet-handle){box-shadow:none;background:buttonborder}:where(.scrollsheet-handle:focus-visible){box-shadow:none;outline:2px solid highlight}:where(.scrollsheet-close){color:buttontext;box-shadow:none;background:canvas;border:1px solid buttonborder}:where(.scrollsheet-close:focus-visible){box-shadow:none;outline:2px solid highlight}}`;

// packages/scrollsheet/src/internal/styles.ts
var { injectDocument, injectShadowRoot } = createStyleInjector(CORE_CSS, "data-scrollsheet");
function injectStyles(nonce) {
  injectDocument(nonce);
}
function injectStylesInto2(root, nonce) {
  injectShadowRoot(root, nonce);
}

// packages/scrollsheet/src/internal/theme-color-loader.ts
var themeColor = createFeatureLoader(() => import("./chunk-07gesyy6.mjs"));

// packages/scrollsheet/src/internal/use-background-effect.ts
import * as React7 from "react";
var SNAPSHOTS = /* @__PURE__ */ new WeakMap, RESTORE_FALLBACK_MS = 600;
function useBackgroundEffect({
  present,
  backgroundEffect,
  backgroundRef,
  backgroundTargetRef,
  backgroundAppliedRef,
  ctxRef
}) {
  React7.useEffect(() => {
    if (!present || backgroundEffect === "none")
      return;
    let target = backgroundRef?.current ?? document.querySelector("[data-scrollsheet-background]");
    if (!target)
      return;
    backgroundTargetRef.current = target;
    let entry = SNAPSHOTS.get(target);
    if (!entry)
      entry = {
        users: 0,
        original: {
          transform: target.style.transform,
          transformOrigin: target.style.transformOrigin,
          borderRadius: target.style.borderRadius,
          transition: target.style.transition
        }
      }, SNAPSHOTS.set(target, entry);
    return entry.users += 1, () => {
      backgroundTargetRef.current = null;
      let applied = backgroundAppliedRef.current;
      backgroundAppliedRef.current = null;
      let current = SNAPSHOTS.get(target);
      if (!current)
        return;
      if (current.users -= 1, current.users > 0)
        return;
      if (SNAPSHOTS.delete(target), !applied)
        return;
      let { original } = current;
      target.style.transition = springTransition(ctxRef.current.animationSpeed, "transform", "border-radius"), target.style.transform = original.transform, target.style.borderRadius = original.borderRadius, target.style.transformOrigin = original.transformOrigin;
      let done = () => {
        if (target.removeEventListener("transitionend", done), clearTimeout(timer), !SNAPSHOTS.has(target))
          target.style.transition = original.transition;
      }, timer = setTimeout(done, Math.max(RESTORE_FALLBACK_MS, SHEET_SPRING.durationMs / ctxRef.current.animationSpeed + 150));
      target.addEventListener("transitionend", done);
    };
  }, [present, backgroundEffect, backgroundRef]);
}

// packages/scrollsheet/src/internal/content-morph-loader.ts
var contentMorph = createFeatureLoader(() => import("./chunk-6r7yrjt7.mjs"));

// packages/scrollsheet/src/motion/scroll-handoff.ts
function isAtScrollBoundary(el, edge) {
  return edge === "top" ? el.scrollTop <= 0 : el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
}

// packages/scrollsheet/src/internal/use-drag-engine.ts
import * as React8 from "react";

// packages/scrollsheet/src/motion/wheel-latch.ts
var WHEEL_SESSION_IDLE_MS = 150;
function resolveWheelLatch(accumulatedRevealedPx, firstDetentHeight, closeThreshold) {
  return isBelowCloseThreshold(accumulatedRevealedPx, firstDetentHeight, closeThreshold) ? "dismiss" : "detent";
}

// packages/scrollsheet/src/internal/use-drag-engine.ts
function useDragEngine({
  present,
  dialogRef,
  trackRef,
  panelRef,
  ctxRef,
  phaseRef,
  enterExitRef,
  animRef,
  maxDetentRef,
  firstDetentRef,
  resolvedRef,
  detachedRef,
  setPhase,
  resolveSpec,
  startTween
}) {
  React8.useEffect(() => {
    if (!present)
      return;
    let dialog = dialogRef.current, track = trackRef.current, panel = panelRef.current;
    if (!dialog || !track || !panel)
      return;
    let dragging = !1, pointerId = null, snapSuspended = !1, pending = null, startPos = 0, startRevealed = 0, startDetentIndex = -1, samples = [], maxMove = 0, suppressClick = !1, wheelAccumulated = 0, wheelTimer, enterGrab = !1, posOf = (event, axis) => axis === "y" ? event.clientY : event.clientX, targetOf = (event) => event.target instanceof Element ? event.target : null, isAtMaxWithInternalScroll = () => dialog.hasAttribute("data-scrollsheet-at-max") && panel.scrollTop > 0, hasTextSelection = () => {
      let selection = window.getSelection();
      return !!selection && selection.type === "Range" && !selection.isCollapsed;
    }, allowedPointer = (event) => {
      if (event.pointerType === "mouse")
        return event.button === 0;
      let isTouchLike = event.pointerType === "touch" || event.pointerType === "pen";
      if (ctxRef.current.modal === !1)
        return isTouchLike;
      if (isTouchLike && ctxRef.current.handleOnly)
        return !!targetOf(event)?.closest("[data-scrollsheet-handle]");
      return !1;
    }, resolveDrag = (event) => {
      let wasEnterGrab = enterGrab;
      enterGrab = !1, dragging = !1, pointerId = null;
      let geometry = geometryFor(ctxRef.current.side), maxDetent = maxDetentRef.current, revealed = readRevealed(track, geometry, maxDetent);
      if (snapSuspended)
        track.style.scrollSnapType = "", snapSuspended = !1;
      dialog.removeAttribute("data-scrollsheet-dragging");
      let moved = maxMove > DRAG_CLICK_SUPPRESS_PX;
      if (moved)
        suppressClick = !0, setTimeout(() => {
          suppressClick = !1;
        }, 400);
      let first = samples[0], last = samples[samples.length - 1], velocityPos = 0;
      if (moved && first && last && last.t > first.t) {
        if (!(performance.now() - last.t > MAX_RELEASE_VELOCITY_AGE_MS)) {
          let rawVelocity = (last.pos - first.pos) / (last.t - first.t), totalDisplacement = last.pos - startPos;
          velocityPos = Math.abs(totalDisplacement) >= MIN_DISPLACEMENT_FOR_VELOCITY_PX && Math.sign(rawVelocity) !== 0 && Math.sign(rawVelocity) !== Math.sign(totalDisplacement) ? 0 : rawVelocity;
        }
      }
      let revealedVelocity = -geometry.sign * velocityPos, projected = Math.min(Math.max(revealed + revealedVelocity * DRAG_PROJECTION_MS, 0), maxDetent), current = ctxRef.current;
      if (wasEnterGrab && !moved) {
        let target = resolveSpec(current.activeDetent);
        if (target)
          animRef.current?.cancel(), startTween(track, mapScroll(target.height, maxDetent, geometry.sign), geometry.axis, !0);
        current.onRelease?.(event, !0);
        return;
      }
      let step = current.flick === "step" && Math.abs(revealedVelocity) > 0.3;
      if (current.dismissible && isBelowCloseThreshold(step && startDetentIndex > 0 ? revealed : projected, firstDetentRef.current, current.closeThreshold)) {
        current.onRelease?.(event, !1), current.setOpen(!1);
        return;
      }
      let nearest = nearestDetent(projected, resolvedRef.current);
      if (step) {
        let past = resolvedRef.current.filter((detent) => (detent.height - revealed) * revealedVelocity > 0);
        nearest = past[revealedVelocity > 0 ? 0 : past.length - 1] ?? nearest;
      }
      if (nearest && current.sequentialDetents)
        nearest = clampSequentialDetent(nearest, startDetentIndex, resolvedRef.current);
      if (nearest) {
        animRef.current?.cancel();
        let rawTarget = mapScroll(nearest.height, maxDetent, geometry.sign), landing = nearest.spec;
        startTween(track, rawTarget, geometry.axis, !0).finished.then((completed) => {
          if (completed && moved)
            ctxRef.current.setActiveDetent(landing);
        });
      }
      current.onRelease?.(event, !0);
    }, endDrag = (event) => {
      if (pending && event.pointerId === pending.id)
        pending = null;
      if (!dragging || event.pointerId !== pointerId)
        return;
      resolveDrag(event);
    }, wheelProbeTimer, wheelCapTimer, wheelVerifyTimer, wheelScrollEndJudge = null, wheelSessionScrollEndPos = null, onSessionScrollEnd = () => {
      wheelSessionScrollEndPos = track[geometryFor(ctxRef.current.side).scrollProp];
    }, cancelWheelSettleWatch = () => {
      clearTimeout(wheelProbeTimer), clearTimeout(wheelCapTimer), clearTimeout(wheelVerifyTimer), track.removeEventListener("scrollend", wheelScrollEndJudge);
    }, restoreWheelSnap = () => {
      if (snapSuspended)
        track.style.scrollSnapType = "", snapSuspended = !1;
    }, endWheelSession = () => {
      wheelTimer = void 0, track.removeEventListener("scrollend", onSessionScrollEnd);
      let current = ctxRef.current;
      if (phaseRef.current !== "open" || resolvedRef.current.length !== 1 || dragging || dialog.hasAttribute("data-scrollsheet-dragging")) {
        wheelAccumulated = 0, dialog.removeAttribute("data-scrollsheet-wheel-session"), restoreWheelSnap();
        return;
      }
      let geometry = geometryFor(current.side), target = mapScroll(firstDetentRef.current, maxDetentRef.current, geometry.sign), judge = () => {
        cancelWheelSettleWatch(), dialog.removeAttribute("data-scrollsheet-wheel-session");
        let accumulated = wheelAccumulated;
        if (wheelAccumulated = 0, phaseRef.current !== "open" || dragging || dialog.hasAttribute("data-scrollsheet-dragging")) {
          restoreWheelSnap();
          return;
        }
        let firstDetent = firstDetentRef.current;
        if (resolveWheelLatch(firstDetent + accumulated, firstDetent, current.closeThreshold) === "dismiss") {
          restoreWheelSnap(), current.setOpen(!1);
          return;
        }
        if (Math.abs(track[geometry.scrollProp] - target) <= 2) {
          restoreWheelSnap();
          return;
        }
        restoreWheelSnap();
        let landInstantly = () => {
          if (animRef.current?.cancel(), geometry.axis === "y")
            track.scrollTo({ top: target, behavior: "instant" });
          else
            track.scrollTo({ left: target, behavior: "instant" });
        }, correctVerified = (attempt) => {
          animRef.current?.cancel(), startTween(track, target, geometry.axis, !0);
          let startGap = Math.abs(track[geometry.scrollProp] - target);
          wheelVerifyTimer = setTimeout(() => {
            let gap = Math.abs(track[geometry.scrollProp] - target);
            if (gap <= 2 || gap < startGap)
              return;
            if (attempt >= 2) {
              landInstantly();
              return;
            }
            correctVerified(attempt + 1);
          }, 150);
        };
        correctVerified(1);
      };
      if (wheelSessionScrollEndPos !== null && track[geometry.scrollProp] === wheelSessionScrollEndPos) {
        judge();
        return;
      }
      wheelScrollEndJudge = judge, track.addEventListener("scrollend", judge);
      let posAtIdle = track[geometry.scrollProp];
      wheelProbeTimer = setTimeout(() => {
        if (track[geometry.scrollProp] === posAtIdle) {
          judge();
          return;
        }
        wheelCapTimer = setTimeout(judge, 700);
      }, 50);
    }, onWheel = (event) => {
      if (resolvedRef.current.length !== 1)
        return;
      if (!ctxRef.current.dismissible)
        return;
      if (dragging || dialog.hasAttribute("data-scrollsheet-dragging"))
        return;
      if (cancelWheelSettleWatch(), !wheelTimer) {
        if (animRef.current?.cancel(), dialog.setAttribute("data-scrollsheet-wheel-session", ""), !snapSuspended)
          track.style.scrollSnapType = "none", snapSuspended = !0;
        wheelSessionScrollEndPos = null, track.addEventListener("scrollend", onSessionScrollEnd);
      }
      let geometry = geometryFor(ctxRef.current.side), raw = geometry.axis === "y" ? event.deltaY : event.deltaX, pageUnit = geometry.axis === "y" ? track.clientHeight : track.clientWidth, unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? pageUnit || 800 : 1;
      wheelAccumulated += geometry.sign * raw * unit, clearTimeout(wheelTimer), wheelTimer = setTimeout(endWheelSession, WHEEL_SESSION_IDLE_MS);
    }, onPointerDown = (event) => {
      if (dragging)
        return;
      if (!allowedPointer(event))
        return;
      if (ctxRef.current.disableDrag)
        return;
      let target = targetOf(event), onHandle = !!target?.closest("[data-scrollsheet-handle]");
      if (!onHandle && !(target && panel.contains(target)))
        return;
      if (ctxRef.current.handleOnly && !onHandle)
        return;
      let nestedScroller = target?.closest("[data-scrollsheet-nested-scroll]"), touchLike = event.pointerType === "touch" || event.pointerType === "pen";
      if (!onHandle && touchLike && ctxRef.current.modal === !1 && ctxRef.current.side === "bottom" && nestedScroller instanceof HTMLElement) {
        if (nestedScroller.scrollTop <= 0)
          pending = { id: event.pointerId, x: event.clientX, y: event.clientY, t: performance.now(), nested: !0 };
        return;
      }
      if (!onHandle && touchLike && ctxRef.current.modal === !1 && target?.closest("button") && !target.closest("input, textarea, select, [contenteditable], [data-scrollsheet-no-drag], [data-vaul-no-drag]")) {
        pending = { id: event.pointerId, x: event.clientX, y: event.clientY, t: performance.now() };
        return;
      }
      if (!onHandle) {
        if (target?.closest(NO_DRAG_SELECTOR))
          return;
        if (isAtMaxWithInternalScroll())
          return;
      }
      if (hasTextSelection())
        return;
      if (phaseRef.current === "opening") {
        let leg = enterExitRef.current;
        if (leg && !leg.settled) {
          let { value } = leg.stop(), geometryNow = geometryFor(ctxRef.current.side), panelSize = geometryNow.axis === "y" ? panel.offsetHeight : panel.offsetWidth, offsetPx = Math.max(0, value) * (panelSize + OFFSCREEN_EXTRA_PX), committed = getComputedStyle(panel).transform;
          if (committed && committed !== "none" && typeof DOMMatrix < "u") {
            let matrix = new DOMMatrix(committed), travelSide = transformSide(ctxRef.current.side, detachedRef.current, panel);
            offsetPx = Math.abs((travelSide === "left" || travelSide === "right" ? "x" : "y") === "y" ? matrix.m42 : matrix.m41);
          }
          let maxDetent = maxDetentRef.current, revealedNow = readRevealed(track, geometryNow, maxDetent), handedRevealed = Math.max(0, revealedNow - offsetPx);
          panel.style.transform = "", jumpScroll(track, geometryNow.axis, mapScroll(handedRevealed, maxDetent, geometryNow.sign)), enterGrab = !0, setPhase("open"), ctxRef.current.onOpenChangeComplete?.(!0), beginDragSession(event, target);
          return;
        }
      }
      if (event.pointerType === "mouse" && !onHandle) {
        pending = { id: event.pointerId, x: event.clientX, y: event.clientY, t: performance.now() }, capture(target ?? panel, event);
        return;
      }
      beginDragSession(event, targetOf(event));
    }, capture = (element, event) => {
      try {
        element.setPointerCapture(event.pointerId);
      } catch (err) {
        if (!(err instanceof DOMException && err.name === "NotFoundError"))
          throw err;
      }
    }, beginDragSession = (event, captureTarget, origin) => {
      event.preventDefault(), clearTimeout(wheelTimer), wheelTimer = void 0, cancelWheelSettleWatch(), track.removeEventListener("scrollend", onSessionScrollEnd), wheelAccumulated = 0, dialog.removeAttribute("data-scrollsheet-wheel-session");
      let geometry = geometryFor(ctxRef.current.side);
      if (dragging = !0, pointerId = event.pointerId, startPos = origin?.pos ?? posOf(event, geometry.axis), startRevealed = readRevealed(track, geometry, maxDetentRef.current), startDetentIndex = nearestDetent(startRevealed, resolvedRef.current)?.index ?? -1, samples = [{ t: origin?.t ?? performance.now(), pos: startPos }], maxMove = 0, animRef.current?.cancel(), track.style.scrollSnapType)
        enterGrab = !0;
      track.style.scrollSnapType = "none", snapSuspended = !0, capture(captureTarget ?? panel, event), dialog.setAttribute("data-scrollsheet-dragging", "");
    }, onPointerMove = (event) => {
      if (pending && event.pointerId === pending.id && !dragging) {
        if (event.pointerType === "mouse" && event.buttons === 0) {
          pending = null;
          return;
        }
        let geometry = geometryFor(ctxRef.current.side), axisDelta = Math.abs(geometry.axis === "y" ? event.clientY - pending.y : event.clientX - pending.x), crossDelta = Math.abs(geometry.axis === "y" ? event.clientX - pending.x : event.clientY - pending.y);
        if (pending.nested && event.clientY < pending.y - 6) {
          pending = null;
          return;
        }
        if (axisDelta > 6 && axisDelta >= crossDelta) {
          window.getSelection()?.removeAllRanges();
          let origin = {
            pos: geometry.axis === "y" ? pending.y : pending.x,
            t: pending.t
          };
          pending = null, beginDragSession(event, targetOf(event), origin);
        } else if (crossDelta > 6 && crossDelta > axisDelta) {
          pending = null;
          return;
        } else
          return;
      }
      if (!dragging || event.pointerId !== pointerId)
        return;
      if (event.pointerType === "mouse" && event.buttons === 0) {
        resolveDrag(event);
        return;
      }
      let geometry = geometryFor(ctxRef.current.side), currentPos = posOf(event, geometry.axis), d = currentPos - startPos;
      maxMove = Math.max(maxMove, Math.abs(d));
      let maxDetent = maxDetentRef.current, revealedDelta = -geometry.sign * d, rawRevealed = startRevealed + revealedDelta, revealed = Math.min(Math.max(rawRevealed, 0), maxDetent);
      jumpScroll(track, geometry.axis, mapScroll(revealed, maxDetent, geometry.sign));
      let now = performance.now();
      samples.push({ t: now, pos: currentPos });
      while (samples.length > 2 && now - samples[0].t > DRAG_VELOCITY_WINDOW_MS)
        samples.shift();
    }, onTouchStart = (event) => {
      if (dragging && ctxRef.current.modal === !1 && !targetOf(event)?.closest("[data-scrollsheet-handle]"))
        event.preventDefault();
    }, onClickCapture = (event) => {
      if (!suppressClick)
        return;
      suppressClick = !1, event.stopPropagation(), event.preventDefault();
    };
    return dialog.addEventListener("touchstart", onTouchStart, { passive: !1 }), dialog.addEventListener("pointerdown", onPointerDown), dialog.addEventListener("pointermove", onPointerMove), dialog.addEventListener("pointerup", endDrag), dialog.addEventListener("pointercancel", endDrag), dialog.addEventListener("click", onClickCapture, { capture: !0 }), track.addEventListener("wheel", onWheel, { passive: !0 }), () => {
      if (snapSuspended)
        track.style.scrollSnapType = "";
      dialog.removeEventListener("touchstart", onTouchStart), dialog.removeEventListener("pointerdown", onPointerDown), dialog.removeEventListener("pointermove", onPointerMove), dialog.removeEventListener("pointerup", endDrag), dialog.removeEventListener("pointercancel", endDrag), dialog.removeEventListener("click", onClickCapture, { capture: !0 }), track.removeEventListener("wheel", onWheel), clearTimeout(wheelTimer), cancelWheelSettleWatch(), track.removeEventListener("scrollend", onSessionScrollEnd), dialog.removeAttribute("data-scrollsheet-wheel-session");
    };
  }, [present, startTween, resolveSpec]);
}

// packages/scrollsheet/src/internal/use-enter-exit-leg.ts
import * as React9 from "react";

// packages/scrollsheet/src/motion/animate.ts
function animate(el, prop, from, to, toCss, curve, config, extraChannels) {
  let settled = !1, animation = null, resolveFinished, finished = new Promise((resolve) => {
    resolveFinished = resolve;
  }), startedAt = typeof performance < "u" ? performance.now() : 0, safeCancel = () => {
    try {
      animation?.cancel();
    } catch {}
    animation = null;
  };
  if (curve.durationMs > 0 && typeof el.animate === "function")
    try {
      let keyframes = { [prop]: [toCss(from), toCss(to)] };
      if (extraChannels)
        for (let [extraProp, format] of Object.entries(extraChannels))
          keyframes[extraProp] = [format(from), format(to)];
      animation = el.animate(keyframes, {
        duration: curve.durationMs,
        easing: curve.easing,
        fill: "both"
      }), animation.finished.then(() => {
        if (settled)
          return;
        settled = !0, safeCancel(), resolveFinished();
      }, () => {});
    } catch {
      animation = null;
    }
  if (!animation && !settled)
    settled = !0, queueMicrotask(() => resolveFinished());
  return {
    get settled() {
      return settled;
    },
    to,
    durationMs: curve.durationMs,
    finished,
    stop() {
      if (settled || !animation)
        return { value: to, velocity: 0 };
      settled = !0;
      let elapsed = performance.now() - startedAt, distance = to - from, result = { value: to, velocity: 0 };
      if (elapsed < curve.durationMs) {
        let sample = sampleSpringAt(config, elapsed);
        result = {
          value: from + sample.value * distance,
          velocity: sample.velocity * distance
        };
      }
      try {
        animation.commitStyles();
      } catch {
        el.style.setProperty(prop, toCss(result.value));
      }
      return safeCancel(), result;
    },
    cancel() {
      if (settled)
        return;
      settled = !0, safeCancel();
    }
  };
}

// packages/scrollsheet/src/motion/spring-leg.ts
function scaleSheetSpring(speed) {
  return speed === 1 ? SHEET_SPRING_CONFIG : timeScaleSpring(SHEET_SPRING_CONFIG, speed);
}
function timeScaleSpring(config, k) {
  let { stiffness = 260, damping = 30 } = config;
  return {
    ...config,
    stiffness: stiffness * k * k,
    damping: damping * k,
    ...config.velocity !== void 0 ? { velocity: config.velocity * k } : {}
  };
}
function selectEnterExitCurve({
  from,
  to,
  velocity,
  reduced,
  noTravel,
  linearEasing,
  speed = 1
}) {
  let config = scaleSheetSpring(speed), durationMs = Math.round(SHEET_SPRING.durationMs / speed);
  if (reduced || noTravel || Math.abs(to - from) < 0.001)
    return { curve: { easing: "linear", durationMs: 0 }, config };
  if (!linearEasing)
    return { curve: { easing: "ease-out", durationMs }, config };
  if (velocity !== 0) {
    let base = spring2({ ...SHEET_SPRING_CONFIG, velocity: velocity / speed });
    return {
      curve: { ...base, durationMs: Math.round(base.durationMs / speed) },
      config: { ...config, velocity }
    };
  }
  return { curve: speed === 1 ? SHEET_SPRING : { ...SHEET_SPRING, durationMs }, config };
}
var MIN_DISMISS_DURATION_MS = 140, REVEALED_FRACTION_SKIP = 0.98;
function scaleDismissDuration(curve, revealedFraction) {
  if (curve.durationMs <= 0 || revealedFraction >= REVEALED_FRACTION_SKIP)
    return curve;
  return {
    ...curve,
    durationMs: Math.max(Math.min(MIN_DISMISS_DURATION_MS, curve.durationMs), Math.round(curve.durationMs * revealedFraction))
  };
}

// packages/scrollsheet/src/internal/use-enter-exit-leg.ts
function useEnterExitLeg({
  phase,
  setPhase,
  panelRef,
  dialogRef,
  ctxRef,
  overlayOpenRef,
  previousFocusRef,
  childCountRef,
  childProgressRef,
  detachedRef
}) {
  let enterExitRef = React9.useRef(null), startEnterExitLeg = React9.useCallback((to) => {
    let panel = panelRef.current;
    if (!panel)
      return null;
    let side = ctxRef.current.side, prev = enterExitRef.current, from = to === 0 ? 1 : 0, velocity = 0;
    if (prev && !prev.settled) {
      let s = prev.stop();
      from = s.value;
      let distance = to - from;
      velocity = Math.abs(distance) > 0.001 ? s.velocity / distance : 0;
    }
    let reduced = prefersReducedMotion(), noTravel = getComputedStyle(panel).getPropertyValue("--scrollsheet-travel").trim() === "none", { curve, config } = selectEnterExitCurve({
      from,
      to,
      velocity,
      reduced,
      noTravel,
      linearEasing: env().linearEasing,
      speed: ctxRef.current.animationSpeed
    });
    if (ctxRef.current.center) {
      let handle = animate(panel, "transform", from, to, (v) => `scale(${(1 - CENTER_ZOOM_RANGE * v).toFixed(4)})`, curve, config, { opacity: (v) => (1 - v).toFixed(4) });
      return enterExitRef.current = handle, handle;
    }
    if (to === 1 && curve.durationMs > 0) {
      let track = dialogRef.current?.querySelector(".scrollsheet-track"), geometry = geometryFor(side), rect = panel.getBoundingClientRect(), size = geometry.axis === "x" ? rect.width : rect.height;
      if (track && size > 0) {
        let scrollSize = geometry.axis === "x" ? track.scrollWidth : track.scrollHeight, clientSize = geometry.axis === "x" ? track.clientWidth : track.clientHeight, range = scrollSize - clientSize;
        if (range > 0) {
          let raw = Math.min(Math.max(track[geometry.scrollProp], 0), range), revealed = mapScroll(raw, range, geometry.sign), fraction = Math.min(1, Math.max(0, revealed) / Math.min(size, range)), shortened = scaleDismissDuration(curve, fraction);
          if (shortened.durationMs > 0 && shortened.durationMs !== curve.durationMs)
            config = timeScaleSpring(config, curve.durationMs / shortened.durationMs);
          curve = shortened;
        }
      }
    }
    let travelSide = transformSide(side, detachedRef.current, panel), inset = restingInset(panel, travelSide), handle = animate(panel, "transform", from, to, (v) => offscreenTransform(travelSide, v, inset), curve, config);
    return enterExitRef.current = handle, handle;
  }, []);
  return React9.useLayoutEffect(() => {
    if (phase !== "opening" && phase !== "closing")
      return;
    let to = phase === "opening" ? 0 : 1, leg = enterExitRef.current;
    if (!leg || leg.settled || leg.to !== to)
      leg = startEnterExitLeg(to);
    let alive = !0, finish = () => {
      if (!alive)
        return;
      alive = !1, clearTimeout(backstop);
      let panel = panelRef.current;
      if (panel)
        panel.style.transform = "", panel.style.opacity = "";
      if (to === 0) {
        if (panel && childCountRef.current > 0 && childProgressRef.current > 0)
          applyRecede(panel, ctxRef.current.side, childProgressRef.current, !1);
        setPhase("open"), ctxRef.current.onOpenChangeComplete?.(!0);
      } else {
        let dialog = dialogRef.current;
        if (dialog && overlayOpenRef.current) {
          if ("showModal" in dialog)
            dialog.close();
          else
            dialog.hidePopover();
          overlayOpenRef.current = !1;
        }
        restoreFocusFallback(previousFocusRef.current), previousFocusRef.current = null, setPhase("pre"), ctxRef.current.onOpenChangeComplete?.(!1);
      }
    }, backstop = setTimeout(finish, (leg?.durationMs ?? 0) + 150);
    return leg?.finished.then(finish), () => {
      alive = !1, clearTimeout(backstop);
    };
  }, [phase, startEnterExitLeg]), { enterExitRef };
}

// packages/scrollsheet/src/internal/presentation-flip-loader.ts
var presentationFlip = createFeatureLoader(() => import("./chunk-dbpr05f7.mjs"));

// packages/scrollsheet/src/internal/body-freeze-loader.ts
var bodyFreeze = createFeatureLoader(() => import("./chunk-4xk6rq7t.mjs"));
if (isIOS())
  bodyFreeze.preload();

// packages/scrollsheet/src/internal/keyboard-viewport-loader.ts
var keyboardViewport = createFeatureLoader(() => import("./chunk-0d4rax8m.mjs"));

// packages/scrollsheet/src/internal/nested-scroll-loader.ts
var nestedScroll = createFeatureLoader(() => import("./chunk-yy1zb7xq.mjs"));

// packages/scrollsheet/src/internal/scrollbar-layout.ts
function hasScrollableOverflow(container) {
  return container.scrollHeight > container.clientHeight + 1;
}
function layoutScrollbarThumb(container, thumb) {
  if (!hasScrollableOverflow(container))
    return thumb.removeAttribute("data-visible"), !1;
  let { clientHeight: trackSize, scrollHeight: contentSize } = container, thumbSize = Math.max(24, trackSize / contentSize * trackSize), travel = Math.max(0, trackSize - 6 - thumbSize), fraction = container.scrollTop / (contentSize - trackSize);
  return thumb.style.height = `${thumbSize}px`, thumb.style.transform = `translateY(${container.scrollTop + 3 + fraction * travel}px)`, !0;
}
function createThumbController(container, thumb) {
  let raf = 0, hideTimer = null, show = (hideAfterMs) => {
    if (thumb.setAttribute("data-visible", ""), hideTimer)
      clearTimeout(hideTimer);
    hideTimer = setTimeout(() => thumb.removeAttribute("data-visible"), hideAfterMs);
  };
  return {
    flash() {
      if (layoutScrollbarThumb(container, thumb))
        show(900);
    },
    scheduleScrollUpdate() {
      if (raf)
        return;
      raf = requestAnimationFrame(() => {
        if (raf = 0, layoutScrollbarThumb(container, thumb))
          show(700);
      });
    },
    dispose() {
      if (raf)
        cancelAnimationFrame(raf);
      if (hideTimer)
        clearTimeout(hideTimer);
    }
  };
}

// packages/scrollsheet/src/internal/use-overlay-scrollbar.ts
import * as React10 from "react";
function useOverlayScrollbar({
  present,
  scrollbar,
  panelRef,
  scrollbarRef
}) {
  React10.useEffect(() => {
    if (!present || scrollbar !== "overlay")
      return;
    let panel = panelRef.current, thumb = scrollbarRef.current;
    if (!panel || !thumb)
      return;
    let controller = createThumbController(panel, thumb);
    controller.flash();
    let onScroll = () => controller.scheduleScrollUpdate();
    return panel.addEventListener("scroll", onScroll, { passive: !0 }), () => {
      panel.removeEventListener("scroll", onScroll), controller.dispose();
    };
  }, [present, scrollbar]);
}

// packages/scrollsheet/src/internal/use-sheet-measure.ts
import * as React11 from "react";

// packages/scrollsheet/src/motion/snap-stops.ts
function syncSnapStops({
  canvas,
  side,
  dismissible,
  resolved,
  maxDetent
}) {
  if (!canvas)
    return;
  let geometry = geometryFor(side);
  for (let el of Array.from(canvas.querySelectorAll(":scope > .scrollsheet-snap")))
    el.remove();
  let stops = dismissible ? [0, ...resolved.map((d) => d.height)] : resolved.map((d) => d.height), posProp = geometry.axis === "y" ? "top" : "left";
  for (let height of stops) {
    let stop = document.createElement("div");
    stop.className = "scrollsheet-snap", stop.style[posProp] = `${mapScroll(height, maxDetent, geometry.sign)}px`, stop.setAttribute("aria-hidden", "true"), canvas.appendChild(stop);
  }
}

// packages/scrollsheet/src/internal/use-sheet-measure.ts
function useSheetMeasure(dialogRef, trackRef, canvasRef, panelRef, bodyRef, ctxRef, fillRef, resolvedRef, maxDetentRef, firstDetentRef, dimStartRef, dimEndRef, baseRadiusRef, fullHeightRef, detachedRef) {
  let lastInsetMirrorRef = React11.useRef(""), measureCtxRef = React11.useRef(null), measure = React11.useCallback((rebuildSnapStops = !0) => {
    let dialog = dialogRef.current, track = trackRef.current, canvas = canvasRef.current, body = bodyRef.current, panel = panelRef.current;
    if (!dialog || !track || !canvas || !body || !panel)
      return;
    let geometry = geometryFor(ctxRef.current.side), panelStyle = getComputedStyle(panel);
    canvas.style.setProperty("--scrollsheet-panel-bg", panelStyle.backgroundColor);
    let hasHandle = body.querySelector("[data-scrollsheet-handle]") !== null;
    setBoolAttr(dialog, "data-scrollsheet-has-handle", hasHandle);
    let footer = body.querySelector("[data-scrollsheet-footer]");
    if (setBoolAttr(dialog, "data-scrollsheet-has-footer", footer !== null), footer)
      dialog.style.setProperty("--scrollsheet-footer-height", `${footer.offsetHeight}px`), warnFooterNested(footer, body);
    if (ctxRef.current.center)
      return;
    let viewportSize = track[geometry.clientSizeProp], rawInsetBottom = panelStyle.getPropertyValue("--scrollsheet-inset-bottom"), parsedInsetBottom = Number.parseFloat(rawInsetBottom), detached = Number.isFinite(parsedInsetBottom) && parsedInsetBottom > 0;
    detachedRef.current = detached, setBoolAttr(dialog, "data-scrollsheet-detached", detached);
    let insetMirror = `${detached ? parsedInsetBottom : 0}px`;
    if (canvas && lastInsetMirrorRef.current !== insetMirror)
      lastInsetMirrorRef.current = insetMirror, canvas.style.setProperty("--scrollsheet-ib", insetMirror);
    let measureCtx = {
      viewportHeight: viewportSize,
      contentHeight: measureContentHeight(body, geometry.offsetSizeProp, fillRef.current || footer !== null, panelStyle, geometry.axis),
      topInset: detached ? parsedInsetBottom * 2 : 0
    };
    measureCtxRef.current = measureCtx;
    let resolved = resolveDetents(ctxRef.current.detents, measureCtx);
    resolvedRef.current = resolved;
    let maxDetent = resolved[resolved.length - 1]?.height ?? 0, firstDetent = resolved[0]?.height ?? 0;
    maxDetentRef.current = maxDetent, firstDetentRef.current = firstDetent;
    let undimmedSpec = ctxRef.current.largestUndimmedDetent, resolvedDimStart = undimmedSpec !== void 0 ? Math.round(resolveDetent(undimmedSpec, measureCtx)) : 0, dimStart = Math.max(0, Math.min(maxDetent - 1, resolvedDimStart));
    if (undimmedSpec !== void 0 && resolvedDimStart > maxDetent)
      warnLargestUndimmedDetentOutOfRange();
    let dimEnd = resolved.find((d) => d.height > dimStart)?.height ?? maxDetent;
    dimStartRef.current = dimStart, dimEndRef.current = dimEnd, dialog.style.setProperty("--scrollsheet-max-detent", `${maxDetent}px`), dialog.style.setProperty("--scrollsheet-first-detent", `${firstDetent}px`), dialog.style.setProperty("--scrollsheet-fade-start", `${dimStart}px`), dialog.style.setProperty("--scrollsheet-fade-end", `${dimEnd}px`), fullHeightRef.current = maxDetent >= viewportSize - 1;
    let rawRadius = panelStyle.getPropertyValue("--scrollsheet-radius").trim(), parsedRadius = Number.parseFloat(rawRadius);
    baseRadiusRef.current = Number.isFinite(parsedRadius) ? parsedRadius : DEFAULT_RADIUS_PX;
    let rtl = panelStyle.direction === "rtl";
    if (setBoolAttr(dialog, "data-scrollsheet-rtl", rtl), rebuildSnapStops)
      syncSnapStops2();
  }, []), syncSnapStops2 = React11.useCallback(() => {
    syncSnapStops({
      canvas: canvasRef.current,
      side: ctxRef.current.side,
      dismissible: ctxRef.current.dismissible,
      resolved: resolvedRef.current,
      maxDetent: maxDetentRef.current
    });
  }, []), resolveSpec = React11.useCallback((spec) => {
    let resolved = resolvedRef.current, bySpec = resolved.find((d) => Object.is(d.spec, spec));
    if (bySpec)
      return bySpec;
    let measureCtx = measureCtxRef.current;
    if (measureCtx) {
      let height = Math.round(resolveDetent(spec, measureCtx));
      return nearestDetent(height, resolved) ?? resolved[resolved.length - 1];
    }
    return resolved[resolved.length - 1];
  }, []);
  return [measure, syncSnapStops2, resolveSpec];
}

// packages/scrollsheet/src/internal/use-stack-recede.ts
import * as React12 from "react";
function useStackRecede({
  parentStack,
  present,
  phase,
  phaseRef,
  panelRef,
  ctxRef,
  childCountRef,
  childProgressRef,
  setChildCount
}) {
  let childKeyRef = React12.useRef({}), childrenRef = React12.useRef(/* @__PURE__ */ new Map), stackValue = React12.useMemo(() => {
    let applyEffective = (live) => {
      let effective = 0;
      for (let p of childrenRef.current.values())
        effective = Math.max(effective, p);
      if (childProgressRef.current = effective, phaseRef.current !== "open")
        return;
      applyRecede(panelRef.current, ctxRef.current.side, effective, live);
    };
    return {
      setChildOpen: (open, key) => {
        let children = childrenRef.current;
        if (open) {
          if (children.size === 0)
            clearRecede(panelRef.current);
          children.set(key, children.get(key) ?? 0);
        } else
          children.delete(key), applyEffective(!1);
        childCountRef.current = children.size, setChildCount(children.size);
      },
      setChildProgress: (progress, live, key) => {
        let children = childrenRef.current;
        if (!children.has(key))
          return;
        children.set(key, progress), applyEffective(live);
      }
    };
  }, []), stackActive = present && phase !== "closing";
  return React12.useEffect(() => {
    if (!parentStack || !stackActive)
      return;
    let key = childKeyRef.current;
    return parentStack.setChildOpen(!0, key), () => parentStack.setChildOpen(!1, key);
  }, [parentStack, stackActive]), { stackValue, childKey: childKeyRef.current };
}

// packages/scrollsheet/src/content.tsx
import { jsxDEV as jsxDEV3, Fragment as Fragment2 } from "react/jsx-dev-runtime";
var ESC_CLAIMED = /* @__PURE__ */ Symbol.for("scrollsheet-esc-claimed"), Content4 = /* @__PURE__ */ React13.forwardRef(function({ children, className, fill = !1, asChild = !1, ...panelProps }, ref) {
  let ctx = useSheetContext("Content"), parentStack = React13.useContext(StackContext), [phase, setPhase] = React13.useState("pre"), [childCount, setChildCount] = React13.useState(0), [mounted, setMounted] = React13.useState(!1);
  React13.useEffect(() => setMounted(!0), []);
  let dialogOk = hasDialogSupport(), sda = env().scrollTimeline, dialogRef = React13.useRef(null), overlayOpenRef = React13.useRef(!1), backdropRef = React13.useRef(null), trackRef = React13.useRef(null), canvasRef = React13.useRef(null), panelRef = React13.useRef(null), bodyRef = React13.useRef(null), setCanvasNode = React13.useMemo(() => composeRefs(canvasRef, ctx.setCanvasEl), [ctx.setCanvasEl]), resolvedRef = React13.useRef([]), maxDetentRef = React13.useRef(0), firstDetentRef = React13.useRef(0), dimStartRef = React13.useRef(0), dimEndRef = React13.useRef(0), atMaxRef = React13.useRef(!1), pressedInsideRef = React13.useRef(!1), travelInfoRef = React13.useRef({
    range: [0, 0],
    progressAtDetents: /* @__PURE__ */ new Map
  }), lastKbHangRef = React13.useRef(-1), lastRevealRef = React13.useRef(-1), radiusOverrideAppliedRef = React13.useRef(!1), animRef = React13.useRef(null), tweenActiveRef = React13.useRef(!1), settleTimerRef = React13.useRef(null), themeColorRef = React13.useRef(null), bottomChromeRef = React13.useRef(null), topChromeRef = React13.useRef(null), bottomChromeDimRef = React13.useRef(null), previousFocusRef = React13.useRef(null), openerElementRef = React13.useRef(null), backgroundTargetRef = React13.useRef(null), scrollbarRef = React13.useRef(null), baseRadiusRef = React13.useRef(DEFAULT_RADIUS_PX), fullHeightRef = React13.useRef(!1), detachedRef = React13.useRef(!1), backgroundAppliedRef = React13.useRef(null), ctxRef = React13.useRef(ctx), phaseRef = React13.useRef(phase), parentStackRef = React13.useRef(parentStack), lastUserInputRef = React13.useRef(0), phantomScrollRef = React13.useRef(!1), lastScrollPosRef = React13.useRef(null), programmaticScrollMarkRef = React13.useRef(0), markProgrammaticScroll = React13.useCallback(() => {
    programmaticScrollMarkRef.current = performance.now();
  }, []), fillRef = React13.useRef(fill), present = dialogOk && mounted && (ctx.open || phase !== "pre"), initialBaselineGapRef = React13.useRef(void 0);
  React13.useInsertionEffect(() => {
    if (ctxRef.current = ctx, phaseRef.current = phase, parentStackRef.current = parentStack, fillRef.current = fill, present && ctx.open && !overlayOpenRef.current) {
      injectStyles(ctx.nonce);
      let preOpenFocus = document.activeElement;
      previousFocusRef.current = preOpenFocus instanceof HTMLElement ? preOpenFocus : null, sampleViewportGap(initialBaselineGapRef);
    }
  });
  let resolveBackgroundEffect = React13.useCallback(() => {
    let explicit = ctxRef.current.backgroundEffect;
    if (explicit)
      return explicit === "none" ? void 0 : explicit;
    if (ctxRef.current.side !== "bottom")
      return;
    if (!fullHeightRef.current || detachedRef.current)
      return;
    let target = backgroundTargetRef.current, opener = openerElementRef.current;
    if (!target || !opener || !target.contains(opener))
      return;
    return "scale";
  }, []), degraded = !dialogOk && mounted && ctx.open, nonModal = ctx.modal === !1;
  React13.useEffect(() => {
    if (!degraded)
      return;
    warnMissingDialogSupport(), injectStyles(ctx.nonce);
  }, [degraded, ctx.nonce]);
  let fallbackMod = fallbackSheet.useFeature(!dialogOk && mounted), composedPanelRef = React13.useMemo(() => composeRefs(panelRef, ref), [ref]), childCountRef = React13.useRef(0), childProgressRef = React13.useRef(0), { stackValue, childKey } = useStackRecede({
    parentStack,
    present,
    phase,
    phaseRef,
    panelRef,
    ctxRef,
    childCountRef,
    childProgressRef,
    setChildCount
  }), [measure, syncSnapStops, resolveSpec] = useSheetMeasure(dialogRef, trackRef, canvasRef, panelRef, bodyRef, ctxRef, fillRef, resolvedRef, maxDetentRef, firstDetentRef, dimStartRef, dimEndRef, baseRadiusRef, fullHeightRef, detachedRef), writeDim = (value) => {
    for (let el of [backdropRef.current, topChromeRef.current, bottomChromeDimRef.current])
      el?.style.setProperty("--scrollsheet-dim", value);
  }, updateTravel = React13.useCallback(() => {
    let dialog = dialogRef.current, track = trackRef.current;
    if (!dialog || !track)
      return;
    if (ctxRef.current.center)
      return;
    let geometry = geometryFor(ctxRef.current.side), maxDetent = maxDetentRef.current, revealed = readRevealed(track, geometry, maxDetent);
    if (dialog.hasAttribute("data-scrollsheet-kb")) {
      let hang = Math.max(0, Math.round(maxDetent - revealed));
      if (hang !== lastKbHangRef.current)
        lastKbHangRef.current = hang, canvasRef.current?.style.setProperty("--scrollsheet-kb-hang", `${hang}px`);
    } else
      lastKbHangRef.current = -1;
    let revealPx = Math.max(0, Math.round(revealed));
    if (revealPx !== lastRevealRef.current)
      lastRevealRef.current = revealPx, bottomChromeRef.current?.style.setProperty("--scrollsheet-reveal", `${revealPx}px`);
    let firstDetent = firstDetentRef.current, travelProgress = firstDetent > 0 ? Math.min(1, revealed / firstDetent) : 0, dimStart = dimStartRef.current, dimRange = dimEndRef.current - dimStart, dimProgress = dimRange > 0 ? clamp01((revealed - dimStart) / dimRange) : revealed >= dimEndRef.current ? 1 : 0;
    if (!sdaOwnsBackdrop(env().scrollTimeline, phaseRef.current))
      backdropRef.current?.style.setProperty("--scrollsheet-progress", round3(travelProgress)), writeDim(round3(dimProgress));
    themeColorRef.current?.apply(dimProgress, travelProgress > 0);
    let atMax = maxDetent > 0 && revealed >= maxDetent - 1;
    if (atMax !== atMaxRef.current)
      atMaxRef.current = atMax, setBoolAttr(dialog, "data-scrollsheet-at-max", atMax);
    if (ctxRef.current.onTravel) {
      let info = travelInfoRef.current;
      info.range = [0, maxDetent], fillProgressAtDetents(info.progressAtDetents, resolvedRef.current, revealed), ctxRef.current.onTravel(revealed, travelProgress, info);
    }
    let panel = panelRef.current;
    if (panel && fullHeightRef.current && !detachedRef.current) {
      let t = clamp01((maxDetent - revealed) / FULL_HEIGHT_RADIUS_FLATTEN_PX);
      applyFullHeightRadius(panel, ctxRef.current.side, baseRadiusRef.current * t), radiusOverrideAppliedRef.current = !0;
    } else if (panel && radiusOverrideAppliedRef.current)
      panel.style.borderRadius = "", radiusOverrideAppliedRef.current = !1;
    if (parentStackRef.current && phaseRef.current === "open")
      parentStackRef.current.setChildProgress(travelProgress, !0, childKey);
    let bgTarget = backgroundTargetRef.current, effect = resolveBackgroundEffect();
    if (bgTarget && effect)
      applyBackgroundEffect(bgTarget, effect, travelProgress, phaseRef.current === "open", ctxRef.current.animationSpeed), backgroundAppliedRef.current = effect;
    else if (bgTarget && backgroundAppliedRef.current)
      applyBackgroundEffect(bgTarget, backgroundAppliedRef.current, 0, !1, ctxRef.current.animationSpeed), backgroundAppliedRef.current = null;
  }, []), startTween = React13.useCallback((track, target, axis, suspendSnap = !1) => {
    let durationMs = TRAVEL_MS / ctxRef.current.animationSpeed, animation = animateScrollTo(track, target, durationMs, axis, suspendSnap);
    animRef.current = animation, tweenActiveRef.current = !0;
    let cleared = !1, clear = () => {
      if (cleared || animRef.current !== animation)
        return;
      cleared = !0, tweenActiveRef.current = !1;
    };
    return animation.finished.finally(clear), setTimeout(clear, durationMs + 100), animation;
  }, []), settle = React13.useCallback(() => {
    if (tweenActiveRef.current)
      return;
    if (dialogRef.current?.hasAttribute("data-scrollsheet-dragging"))
      return;
    if (dialogRef.current?.hasAttribute("data-scrollsheet-wheel-session"))
      return;
    let track = trackRef.current;
    if (!track || track.style.scrollSnapType)
      return;
    let current = ctxRef.current, geometry = geometryFor(current.side);
    if (phantomScrollRef.current) {
      phantomScrollRef.current = !1;
      let target = resolveSpec(current.activeDetent);
      if (target) {
        let raw = mapScroll(target.height, maxDetentRef.current, geometry.sign);
        if (Math.abs(track[geometry.scrollProp] - raw) > 1)
          startTween(track, raw, geometry.axis, !0);
      }
      return;
    }
    let revealed = readRevealed(track, geometry, maxDetentRef.current);
    if (current.dismissible && isBelowCloseThreshold(revealed, firstDetentRef.current, current.closeThreshold)) {
      current.setOpen(!1);
      return;
    }
    let nearest = nearestDetent(revealed, resolvedRef.current);
    if (nearest && current.sequentialDetents)
      nearest = clampSequentialDetent(nearest, resolveSpec(current.activeDetent)?.index ?? -1, resolvedRef.current);
    if (nearest && !Object.is(nearest.spec, current.activeDetent))
      current.setActiveDetent(nearest.spec);
  }, [resolveSpec, startTween]), openOverlay = (dialog) => {
    if (overlayOpenRef.current)
      return;
    openerElementRef.current = ctx.openerRef.current ?? previousFocusRef.current, ctx.openerRef.current = null;
    let held = dialog.contains(document.activeElement) ? document.activeElement : null;
    if (held?.setAttribute("autofocus", ""), "showModal" in dialog)
      if (ctx.modal)
        dialog.showModal();
      else
        dialog.show();
    else
      dialog.showPopover();
    held?.removeAttribute("autofocus"), overlayOpenRef.current = !0;
  };
  React13.useLayoutEffect(() => {
    if (!present || !ctx.open || phase !== "pre")
      return;
    let dialog = dialogRef.current, track = trackRef.current, panel = panelRef.current;
    if (!dialog || !track || !panel)
      return;
    let geometry = geometryFor(ctx.side);
    if (openOverlay(dialog), measure(), ctx.center)
      backdropRef.current?.style.setProperty("--scrollsheet-progress", "1"), writeDim("1"), themeColorRef.current?.apply(1, !0);
    else {
      let target = resolveSpec(ctx.activeDetent), rawTarget = mapScroll(target?.height ?? maxDetentRef.current, maxDetentRef.current, geometry.sign);
      jumpScroll(track, geometry.axis, rawTarget), updateTravel();
    }
    let active = document.activeElement;
    if (!active || active === dialog || !dialog.contains(active))
      panel.focus({ preventScroll: !0 });
    let raf = requestAnimationFrame(() => {
      clearTimeout(timer), setPhase("opening");
    }), timer = setTimeout(() => {
      cancelAnimationFrame(raf), setPhase("opening");
    }, 64);
    return () => {
      cancelAnimationFrame(raf), clearTimeout(timer);
    };
  }, [
    present,
    ctx.open,
    phase,
    ctx.activeDetent,
    ctx.side,
    ctx.center,
    ctx.modal,
    measure,
    resolveSpec,
    updateTravel
  ]);
  let { enterExitRef } = useEnterExitLeg({
    phase,
    setPhase,
    panelRef,
    dialogRef,
    ctxRef,
    overlayOpenRef,
    previousFocusRef,
    childCountRef,
    childProgressRef,
    detachedRef
  });
  React13.useEffect(() => {
    if (!ctx.open)
      pressedInsideRef.current = !1;
    if (!ctx.open && (phase === "opening" || phase === "open"))
      animRef.current?.cancel(), themeColorRef.current?.apply(0, !1), clearRecede(panelRef.current), setPhase("closing");
    if (ctx.open && phase === "closing")
      setPhase("opening");
  }, [ctx.open, phase]);
  let themeMod = themeColor.useFeature(ctx.themeColorDimming);
  useBackgroundEffect({
    present,
    backgroundEffect: ctx.backgroundEffect,
    backgroundRef: ctx.backgroundRef,
    backgroundTargetRef,
    backgroundAppliedRef,
    ctxRef
  }), React13.useEffect(() => {
    if (!present)
      return;
    let dialog = dialogRef.current;
    if (!dialog)
      return;
    let stamp = () => {
      lastUserInputRef.current = performance.now(), phantomScrollRef.current = !1;
    }, stampMove = (event) => {
      if (event.buttons !== 0)
        stamp();
    }, opts = { capture: !0, passive: !0 }, events = ["pointerdown", "pointerup", "touchstart", "touchend", "wheel", "keydown"], moveEvents = ["pointermove", "touchmove"];
    for (let name of events)
      dialog.addEventListener(name, stamp, opts);
    for (let name of moveEvents)
      dialog.addEventListener(name, stampMove, opts);
    return () => {
      for (let name of events)
        dialog.removeEventListener(name, stamp, opts);
      for (let name of moveEvents)
        dialog.removeEventListener(name, stampMove, opts);
    };
  }, [present]), React13.useEffect(() => {
    if (present)
      lastUserInputRef.current = 0, programmaticScrollMarkRef.current = 0;
  }, [present]), React13.useEffect(() => {
    if (!present)
      return;
    if (ctx.center)
      return;
    let track = trackRef.current;
    if (!track)
      return;
    let raf = 0;
    lastScrollPosRef.current = null, phantomScrollRef.current = !1;
    let onScroll = () => {
      let pos = track[geometryFor(ctxRef.current.side).scrollProp], prev = lastScrollPosRef.current;
      lastScrollPosRef.current = pos;
      let marked = isMarkLive(programmaticScrollMarkRef.current, performance.now());
      if (marked)
        programmaticScrollMarkRef.current = 0;
      if (!marked && isPhantomScrollStep(prev, pos, ctxRef.current.phantomScrollGuard, lastUserInputRef.current, performance.now(), tweenActiveRef.current, dialogRef.current?.hasAttribute("data-scrollsheet-dragging") ?? !1, dialogRef.current?.hasAttribute("data-scrollsheet-wheel-session") ?? !1))
        phantomScrollRef.current = !0;
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0, updateTravel();
        });
      if (!env().scrollend) {
        if (settleTimerRef.current)
          clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(() => {
          if (phaseRef.current === "open")
            settle();
        }, SETTLE_FALLBACK_MS);
      }
    }, onScrollEnd = () => {
      if (phaseRef.current === "open")
        settle();
    };
    if (track.addEventListener("scroll", onScroll, { passive: !0 }), env().scrollend)
      track.addEventListener("scrollend", onScrollEnd);
    return () => {
      if (track.removeEventListener("scroll", onScroll), track.removeEventListener("scrollend", onScrollEnd), raf)
        cancelAnimationFrame(raf);
      if (settleTimerRef.current)
        clearTimeout(settleTimerRef.current);
    };
  }, [present, ctx.center, ctx.side, settle, updateTravel]);
  let detentsKey = `${ctx.detents.join("|")}/${ctx.largestUndimmedDetent ?? ""}`, measuredDetentsKeyRef = React13.useRef(detentsKey);
  React13.useEffect(() => {
    if (phase !== "open" || measuredDetentsKeyRef.current === detentsKey)
      return;
    measuredDetentsKeyRef.current = detentsKey, measure(), updateTravel();
  }, [detentsKey, phase, measure, updateTravel]), React13.useEffect(() => {
    if (phase !== "open")
      return;
    if (dialogRef.current && !getComputedStyle(dialogRef.current).getPropertyValue("--scrollsheet-ease"))
      warnCoreStylesMissing();
    if (dialogRef.current?.hasAttribute("data-scrollsheet-dragging"))
      return;
    let track = trackRef.current;
    if (!track)
      return;
    let geometry = geometryFor(ctxRef.current.side), target = resolveSpec(ctx.activeDetent);
    if (!target)
      return;
    let rawTarget = mapScroll(target.height, maxDetentRef.current, geometry.sign);
    if (!tweenActiveRef.current && Math.abs(track[geometry.scrollProp] - rawTarget) <= 2)
      return;
    animRef.current?.cancel(), startTween(track, rawTarget, geometry.axis);
  }, [ctx.activeDetent, detentsKey, phase, resolveSpec, startTween]);
  let morphMod = contentMorph.useFeature(!0), [kbNeeded, setKbNeeded] = React13.useState(!1);
  React13.useEffect(() => {
    if (!present || kbNeeded)
      return;
    let dialog = dialogRef.current;
    if (!dialog)
      return;
    let isEditable = (t) => t instanceof HTMLElement && (t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA");
    if (isEditable(document.activeElement) && dialog.contains(document.activeElement)) {
      setKbNeeded(!0);
      return;
    }
    let detect = (event) => {
      if (isEditable(event.target))
        sampleViewportGap(initialBaselineGapRef), setKbNeeded(!0);
    };
    return dialog.addEventListener("focusin", detect, { capture: !0, passive: !0 }), () => dialog.removeEventListener("focusin", detect, { capture: !0 });
  }, [present, kbNeeded]);
  let kbMod = keyboardViewport.useFeature(kbNeeded), flipMod = presentationFlip.useFeature(ctx.desktopProfile);
  useOverlayScrollbar({ present, scrollbar: ctx.scrollbar, panelRef, scrollbarRef });
  let freezeMod = bodyFreeze.useFeature(mounted && isIOS()), [nestedNeeded, setNestedNeeded] = React13.useState(!1);
  React13.useEffect(() => {
    if (!present || nestedNeeded)
      return;
    let dialog = dialogRef.current;
    if (!dialog)
      return;
    let check = () => {
      if (!dialog.querySelector("[data-scrollsheet-nested-scroll]"))
        return !1;
      return setNestedNeeded(!0), !0;
    };
    if (check())
      return;
    let observer = new MutationObserver(() => {
      if (check())
        observer.disconnect();
    });
    return observer.observe(dialog, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      attributeFilter: ["data-scrollsheet-nested-scroll"]
    }), () => observer.disconnect();
  }, [present, nestedNeeded]);
  let nestedMod = nestedScroll.useFeature(nestedNeeded), featureProps = {
    present,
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
    jumpScroll,
    markProgrammaticScroll,
    initialBaselineGapRef,
    side: ctx.side,
    center: ctx.center,
    activeDetent: ctx.activeDetent,
    scrollbar: ctx.scrollbar,
    dialogRef,
    panelRef,
    resolvedRef,
    updateTravel,
    backdropRef,
    canvasRef,
    detachedRef,
    topChromeRef,
    bottomChromeRef,
    bottomChromeDimRef,
    themeColorRef,
    isAtScrollBoundary,
    setBoolAttr,
    createThumbController,
    hasScrollableOverflow
  };
  if (useDragEngine({
    present,
    dialogRef,
    trackRef,
    panelRef,
    ctxRef,
    phaseRef,
    enterExitRef,
    animRef,
    maxDetentRef,
    firstDetentRef,
    resolvedRef,
    detachedRef,
    setPhase,
    resolveSpec,
    startTween
  }), useCloseWatcher({
    present: present && ctx.open,
    nonModal,
    escapeDismissible: ctx.escapeDismissible,
    onClose: () => ctx.setOpen(!1)
  }), React13.useEffect(() => () => {
    animRef.current?.cancel(), enterExitRef.current?.cancel();
    let dialog = dialogRef.current;
    if (dialog && overlayOpenRef.current) {
      if ("showModal" in dialog)
        dialog.close();
      else
        dialog.hidePopover();
      overlayOpenRef.current = !1;
    }
    clearRecede(panelRef.current);
  }, []), degraded) {
    if (!fallbackMod)
      return null;
    return /* @__PURE__ */ jsxDEV3(fallbackMod.FallbackSheet, {
      ref: composedPanelRef,
      side: ctx.center ? "center" : ctx.side,
      modal: ctx.modal !== !1,
      nonce: ctx.nonce,
      backdropDismissible: ctx.backdropDismissible,
      escapeDismissible: ctx.escapeDismissible,
      onDismiss: () => ctx.setOpen(!1),
      labelledBy: ctx.hasTitle ? ctx.titleId : void 0,
      describedBy: ctx.hasDescription ? ctx.descriptionId : void 0,
      className,
      panelProps,
      children
    }, void 0, !1, void 0, this);
  }
  if (!present)
    return null;
  let usePopover = nonModal && hasPopoverSupport(), setDialogRef = (node) => {
    dialogRef.current = node;
  }, bottomChromeSentinel = ctx.themeColorDimming && ctx.side === "bottom" && !ctx.center ? /* @__PURE__ */ jsxDEV3("div", {
    ref: bottomChromeRef,
    "aria-hidden": "true",
    className: "scrollsheet-bottom-sentinel"
  }, void 0, !1, void 0, this) : null, kbFadeEl = ctx.side === "bottom" && !ctx.center ? /* @__PURE__ */ jsxDEV3("div", {
    className: "scrollsheet-kb-fade",
    "aria-hidden": "true"
  }, void 0, !1, void 0, this) : null, isOutside = (target) => target === trackRef.current || target === canvasRef.current, chromeStrips = !nonModal && ctx.themeColorDimming, flipFeature = flipMod && ctx.desktopProfile ? /* @__PURE__ */ jsxDEV3(flipMod.PresentationFlipFeature, {
    ...featureProps
  }, void 0, !1, void 0, this) : null, morphFeature = morphMod ? /* @__PURE__ */ jsxDEV3(morphMod.ContentMorphFeature, {
    ...featureProps
  }, void 0, !1, void 0, this) : null, kbFeature = kbMod && kbNeeded ? /* @__PURE__ */ jsxDEV3(kbMod.KeyboardViewportFeature, {
    ...featureProps
  }, void 0, !1, void 0, this) : null, nestedFeature = nestedMod && nestedNeeded ? /* @__PURE__ */ jsxDEV3(nestedMod.NestedScrollFeature, {
    ...featureProps
  }, void 0, !1, void 0, this) : null, freezeFeature = freezeMod ? /* @__PURE__ */ jsxDEV3(freezeMod.BodyFreezeFeature, {
    active: ctx.modal
  }, void 0, !1, void 0, this) : null, themeFeature = themeMod && ctx.themeColorDimming ? /* @__PURE__ */ jsxDEV3(themeMod.ThemeColorFeature, {
    ...featureProps
  }, void 0, !1, void 0, this) : null, innerContent = /* @__PURE__ */ jsxDEV3(Fragment2, {
    children: [
      flipFeature,
      morphFeature,
      kbFeature,
      nestedFeature,
      freezeFeature,
      chromeStrips && /* @__PURE__ */ jsxDEV3("div", {
        ref: topChromeRef,
        "aria-hidden": "true",
        className: "scrollsheet-backdrop scrollsheet-top-chrome"
      }, void 0, !1, void 0, this),
      chromeStrips && /* @__PURE__ */ jsxDEV3("div", {
        ref: bottomChromeDimRef,
        "aria-hidden": "true",
        className: "scrollsheet-backdrop scrollsheet-bottom-chrome"
      }, void 0, !1, void 0, this),
      !nonModal && /* @__PURE__ */ jsxDEV3("div", {
        ref: (el) => {
          if (backdropRef.current = el, el && parentStack && ctx.open)
            openOverlay(el.parentElement);
        },
        className: "scrollsheet-backdrop",
        "data-scrollsheet-backdrop": !0
      }, void 0, !1, void 0, this),
      /* @__PURE__ */ jsxDEV3("div", {
        ref: trackRef,
        className: "scrollsheet-track",
        role: "presentation",
        onPointerDownCapture: (event) => {
          pressedInsideRef.current = !isOutside(event.target);
        },
        onClick: (event) => {
          let pressedInside = pressedInsideRef.current && event.detail > 0;
          if (pressedInsideRef.current = !1, ctx.backdropDismissible && isOutside(event.target) && !pressedInside)
            ctx.setOpen(!1);
        },
        children: /* @__PURE__ */ jsxDEV3("div", {
          ref: setCanvasNode,
          className: "scrollsheet-canvas",
          children: [
            (() => {
              let validChild = asChild && React13.isValidElement(children) && children.type !== React13.Fragment ? children : null;
              if (asChild && !validChild)
                warnContentAsChildInvalidChild();
              let panelBody = /* @__PURE__ */ jsxDEV3(StackContext.Provider, {
                value: stackValue,
                children: /* @__PURE__ */ jsxDEV3("div", {
                  ref: bodyRef,
                  className: "scrollsheet-body",
                  "data-scrollsheet-body": !0,
                  "data-scrollsheet-fill": fill ? "" : void 0,
                  children: validChild ? validChild.props.children : children
                }, void 0, !1, void 0, this)
              }, void 0, !1, void 0, this), scrollbarEl = ctx.scrollbar === "overlay" && /* @__PURE__ */ jsxDEV3("div", {
                ref: scrollbarRef,
                className: "scrollsheet-scrollbar",
                "aria-hidden": "true"
              }, void 0, !1, void 0, this), PanelComp = validChild ? Slot : "div", panelChildren = validChild ? React13.cloneElement(validChild, void 0, panelBody, scrollbarEl) : /* @__PURE__ */ jsxDEV3(Fragment2, {
                children: [
                  panelBody,
                  scrollbarEl
                ]
              }, void 0, !0, void 0, this);
              return /* @__PURE__ */ jsxDEV3(PanelComp, {
                role: "document",
                tabIndex: -1,
                ...panelProps,
                "aria-label": void 0,
                ref: composedPanelRef,
                className: className ? `scrollsheet-panel ${className}` : "scrollsheet-panel",
                "data-scrollsheet-panel": !0,
                "data-scrollsheet-fill": fill ? "" : void 0,
                children: panelChildren
              }, void 0, !1, void 0, this);
            })(),
            kbFadeEl
          ]
        }, void 0, !0, void 0, this)
      }, void 0, !1, void 0, this),
      themeFeature
    ]
  }, void 0, !0, void 0, this), onNonModalKeyDown = (event) => {
    if (event.key !== "Escape")
      return;
    let native = event.nativeEvent;
    if (native[ESC_CLAIMED])
      return;
    if (native[ESC_CLAIMED] = !0, ctx.escapeDismissible)
      event.preventDefault(), ctx.setOpen(!1);
  }, Host = usePopover ? "div" : "dialog", hostProps = nonModal ? {
    popover: usePopover ? "manual" : void 0,
    "data-scrollsheet-modal": "false",
    role: "dialog",
    "aria-modal": "false",
    onKeyDown: onNonModalKeyDown
  } : {
    closedby: hasClosedBySupport() ? resolveClosedBy(ctx.escapeDismissible) : void 0,
    onCancel: (event) => {
      if (event.target !== event.currentTarget)
        return;
      if (event.preventDefault(), ctx.escapeDismissible)
        ctx.setOpen(!1);
    },
    onClose: (event) => {
      if (event.target !== event.currentTarget)
        return;
      if (phaseRef.current !== "closing" && phaseRef.current !== "pre")
        overlayOpenRef.current = !1, restoreFocusFallback(previousFocusRef.current), previousFocusRef.current = null, ctx.setOpen(!1), setPhase("pre"), ctx.onOpenChangeComplete?.(!1);
    }
  };
  return createPortal(/* @__PURE__ */ jsxDEV3(Fragment2, {
    children: [
      bottomChromeSentinel,
      /* @__PURE__ */ jsxDEV3(Host, {
        ref: setDialogRef,
        className: "scrollsheet-dialog",
        "data-scrollsheet-state": phase,
        "data-scrollsheet-side": ctx.center ? "center" : ctx.side,
        "data-scrollsheet-sda": sda ? "" : void 0,
        "data-scrollsheet-scrollbar": ctx.scrollbar,
        "data-scrollsheet-flick": ctx.flick,
        "data-scrollsheet-handle-only": ctx.handleOnly ? "" : void 0,
        "data-scrollsheet-disable-drag": ctx.disableDrag ? "" : void 0,
        "data-scrollsheet-behind": childCount > 0 ? "" : void 0,
        "aria-labelledby": ctx.hasTitle ? ctx.titleId : void 0,
        "aria-describedby": ctx.hasDescription ? ctx.descriptionId : void 0,
        "aria-label": !ctx.hasTitle ? panelProps["aria-label"] : void 0,
        style: ctx.animationSpeed === 1 ? void 0 : {
          "--scrollsheet-dur": `${Math.round(SHEET_SPRING.durationMs / ctx.animationSpeed)}ms`
        },
        ...hostProps,
        children: innerContent
      }, void 0, !1, void 0, this)
    ]
  }, void 0, !0, void 0, this), document.body);
});

// packages/scrollsheet/src/misc.tsx
import * as React14 from "react";
import { jsxDEV as jsxDEV4 } from "react/jsx-dev-runtime";
var Title2 = /* @__PURE__ */ React14.forwardRef(function({ asChild, ...props }, ref) {
  let ctx = useSheetContext("Title");
  return React14.useEffect(() => ctx.registerTitle(), [ctx.registerTitle]), /* @__PURE__ */ jsxDEV4(asChild ? Slot : "h2", {
    ...props,
    ref,
    id: ctx.titleId
  }, void 0, !1, void 0, this);
}), Description2 = /* @__PURE__ */ React14.forwardRef(function({ asChild, ...props }, ref) {
  let ctx = useSheetContext("Description");
  return React14.useEffect(() => ctx.registerDescription(), [ctx.registerDescription]), /* @__PURE__ */ jsxDEV4(asChild ? Slot : "p", {
    ...props,
    ref,
    id: ctx.descriptionId
  }, void 0, !1, void 0, this);
}), Footer2 = /* @__PURE__ */ React14.forwardRef(function({ asChild, className, ...props }, ref) {
  return /* @__PURE__ */ jsxDEV4(asChild ? Slot : "div", {
    ...props,
    ref,
    className: cn("scrollsheet-footer", className),
    "data-scrollsheet-footer": ""
  }, void 0, !1, void 0, this);
}), Close2 = /* @__PURE__ */ React14.forwardRef(function({ asChild, onClick, children, className, ...props }, ref) {
  let ctx = useSheetContext("Close"), Comp = asChild ? Slot : "button", selfClosing = !asChild && children === void 0;
  return /* @__PURE__ */ jsxDEV4(Comp, {
    ...asChild ? {} : { type: "button" },
    ...props,
    "aria-label": props["aria-label"] ?? (selfClosing ? "Close" : void 0),
    ref,
    className: selfClosing ? cn("scrollsheet-close", className) : className,
    onClick: (event) => {
      if (onClick?.(event), !event.defaultPrevented)
        ctx.setOpen(!1);
    },
    children: selfClosing ? /* @__PURE__ */ jsxDEV4("svg", {
      "aria-hidden": "true",
      width: "14",
      height: "14",
      viewBox: "0 0 14 14",
      fill: "none",
      children: /* @__PURE__ */ jsxDEV4("path", {
        d: "M3 3l8 8M11 3l-8 8",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round"
      }, void 0, !1, void 0, this)
    }, void 0, !1, void 0, this) : children
  }, void 0, !1, void 0, this);
});

export { useSheetContext, Root4, composeRefs, Slot, Trigger2, spring2, injectStylesInto2, Content4, Title2, Description2, Footer2, Close2 };
