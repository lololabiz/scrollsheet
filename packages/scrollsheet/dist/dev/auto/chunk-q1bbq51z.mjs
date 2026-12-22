"use client";
import {
  warnOnce,
  prefersReducedMotion,
  createStyleInjector,
  useCloseWatcher,
  cn
} from "./chunk-n1ax7vjq.mjs";

// packages/scrollsheet/src/toast/state.ts
import * as React from "react";
var toasts = [], listeners = /* @__PURE__ */ new Set, uid = 0, MAX_HISTORY_SIZE = 100, history = [];
function trimHistory() {
  let toRemove = history.length - MAX_HISTORY_SIZE;
  if (toRemove <= 0)
    return;
  let liveIds = new Set(toasts.map((t) => t.id));
  history = history.filter((record) => {
    if (toRemove > 0 && !liveIds.has(record.id))
      return toRemove -= 1, !1;
    return !0;
  });
}
function recordHistory(record) {
  let index = history.findIndex((t) => t.id === record.id);
  if (index === -1) {
    history = [...history, record], trimHistory();
    return;
  }
  history = history.map((t, i) => i === index ? record : t);
}
function nextId() {
  return uid += 1, uid;
}
function publish() {
  for (let listener of listeners)
    listener();
}
function subscribe(listener) {
  return listeners.add(listener), () => listeners.delete(listener);
}
function getSnapshot() {
  return toasts;
}
var EMPTY_TOASTS = [];
function getServerSnapshot() {
  return EMPTY_TOASTS;
}
function upsert(id, patch, fallbackType) {
  let resolvedId = id ?? nextId(), index = toasts.findIndex((t) => t.id === resolvedId), type = patch.type ?? fallbackType, record;
  if (index === -1)
    record = {
      dismissible: !0,
      ...patch,
      id: resolvedId,
      type,
      createdAt: Date.now()
    }, toasts = [...toasts, record];
  else
    record = { ...toasts[index], ...patch, id: resolvedId, type }, toasts = toasts.map((t, i) => i === index ? record : t);
  return recordHistory(record), publish(), resolvedId;
}
function dismiss(id) {
  if (id === void 0) {
    let swept = new Set(toasts);
    for (let t of swept) {
      if (!toasts.includes(t))
        continue;
      t.onDismiss?.(t);
    }
    toasts = toasts.filter((t) => !swept.has(t)), publish();
    return;
  }
  let existing = toasts.find((t) => t.id === id);
  if (!existing)
    return id;
  return existing.onDismiss?.(existing), toasts = toasts.filter((t) => t !== existing), publish(), id;
}
function expire(id) {
  let existing = toasts.find((t) => t.id === id);
  if (!existing)
    return;
  existing.onAutoClose?.(existing), toasts = toasts.filter((t) => t !== existing), publish();
}
function baseToast(message, data) {
  return upsert(data?.id, { ...data, title: message }, "default");
}
function withType(type) {
  return (message, data) => upsert(data?.id, { ...data, title: message }, type);
}
var toastImpl = baseToast;
toastImpl.success = withType("success");
toastImpl.error = withType("error");
toastImpl.info = withType("info");
toastImpl.warning = withType("warning");
toastImpl.loading = withType("loading");
toastImpl.message = withType("default");
toastImpl.custom = (jsx, data) => {
  let id = data?.id ?? nextId();
  return upsert(id, { ...data, jsx: jsx(id) }, "default");
};
function isHttpResponse(value) {
  return typeof value === "object" && value !== null && "ok" in value && typeof value.ok === "boolean" && "status" in value && typeof value.status === "number";
}
function isPromiseExtendedResult(value) {
  return typeof value === "object" && value !== null && !React.isValidElement(value);
}
function applyPromiseSettlement(id, base, resolved, fallbackTitle, description, type) {
  let { message, ...rest } = isPromiseExtendedResult(resolved) ? resolved : { message: resolved };
  upsert(id, { ...base, description, ...rest, title: message ?? fallbackTitle, type }, type);
}
function promiseImpl(promiseOrFn, data) {
  let { loading, success, error, finally: onFinally, description, ...rest } = data, id = data.id ?? nextId();
  if (loading !== void 0)
    upsert(id, {
      ...rest,
      description: typeof description === "function" ? void 0 : description,
      title: loading,
      type: "loading"
    }, "loading");
  let settle = typeof promiseOrFn === "function" ? promiseOrFn() : promiseOrFn, settled, chain = settle.then(async (result) => {
    let failure = isHttpResponse(result) && !result.ok ? `HTTP error! status: ${result.status}` : result instanceof Error && result;
    if (failure) {
      settled = { ok: !1, reason: result };
      let resolvedDescription = typeof description === "function" ? await description(failure) : description, resolved = typeof error === "function" ? await error(failure) : error;
      applyPromiseSettlement(id, rest, resolved, "Error", resolvedDescription, "error");
      return;
    }
    if (settled = { ok: !0, value: result }, success === void 0) {
      dismiss(id);
      return;
    }
    let resolvedDescription = typeof description === "function" ? await description(result) : description, resolved = typeof success === "function" ? await success(result) : success;
    applyPromiseSettlement(id, rest, resolved, "Success", resolvedDescription, "success");
  }).catch(async (err) => {
    if (settled = { ok: !1, reason: err }, error === void 0) {
      dismiss(id);
      return;
    }
    let resolvedDescription = typeof description === "function" ? await description(err) : description, resolved = typeof error === "function" ? await error(err) : error;
    applyPromiseSettlement(id, rest, resolved, "Error", resolvedDescription, "error");
  }).finally(() => onFinally?.());
  return Object.assign(id, { unwrap: () => chain.then(() => {
    if (settled.ok)
      return settled.value;
    throw settled.reason;
  }) });
}
toastImpl.promise = promiseImpl;
toastImpl.dismiss = dismiss;
toastImpl.getToasts = () => toasts;
toastImpl.getHistory = () => history;
var toast2 = toastImpl;
function useSonner2() {
  return { toasts: React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) };
}
var useToasts2 = useSonner2;
function selectToasterToasts(all, toasterId) {
  return all.filter((t) => toasterId === void 0 ? t.toasterId === void 0 : t.toasterId === toasterId);
}
function selectPositionToasts(all, position, defaultPosition) {
  return all.filter((t) => t.position === void 0 ? position === defaultPosition : t.position === position);
}
// packages/scrollsheet/src/toast/shell/toaster-shell.tsx
import * as React8 from "react";
import { createPortal } from "react-dom";

// packages/scrollsheet/src/toast/toast-css.generated.ts
var TOAST_CSS = ".scrollsheet-toast{border-radius:var(--scrollsheet-toast-radius,14px);color:#18181b;background:#fff;border:1px solid #00000014;align-items:flex-start;gap:10px;padding:16px;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;font-size:13px;display:flex;box-shadow:0 4px 12px #0000001a}.scrollsheet-toast[data-scrollsheet-custom]{box-shadow:none;background:0 0;border:none;padding:0}.scrollsheet-toast-icon{color:#fff;background:#6b7280;border-radius:50%;flex:none;place-items:center;width:18px;height:18px;margin-top:1px;font-size:11px;line-height:1;display:grid}.scrollsheet-toast-icon[data-type=success]{background:#22c55e}.scrollsheet-toast-icon[data-type=error]{background:#ef4444}.scrollsheet-toast-icon[data-type=warning]{background:#f59e0b}.scrollsheet-toast-icon[data-type=info]{background:#3b82f6}.scrollsheet-toast-icon[data-type=loading]{background:0 0}.scrollsheet-toast-spinner{border:2px solid #00000026;border-top-color:#0000008c;border-radius:50%;width:14px;height:14px;animation:.6s linear infinite scrollsheet-toast-spin}@keyframes scrollsheet-toast-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.scrollsheet-toast-spinner{animation-duration:1.6s}}.scrollsheet-toast-body{flex-direction:column;flex:1;gap:4px;min-width:0;display:flex}.scrollsheet-toast-title{font-size:13px;font-weight:500;line-height:1.35}.scrollsheet-toast-description{color:#0009;font-size:13px;line-height:1.4}.scrollsheet-toast-actions{flex:none;align-items:center;gap:6px;display:flex}.scrollsheet-toast-action,.scrollsheet-toast-cancel{cursor:pointer;border:none;border-radius:4px;height:24px;padding:0 8px;font-size:12px;font-weight:500}.scrollsheet-toast-action{color:#fff;background:#18181b}.scrollsheet-toast-cancel{color:#18181b;background:#0000000f}.scrollsheet-toast-close{color:#00000080;cursor:pointer;background:0 0;border:none;border-radius:50%;flex:none;place-items:center;width:20px;height:20px;padding:0;font-size:14px;line-height:1;display:grid}.scrollsheet-toast-close:hover{background:#0000000f}[data-scrollsheet-toaster]{z-index:2147483647;width:min(356px, calc(100vw - 2 * var(--scrollsheet-toast-offset,var(--sonner-offset,24px))));outline:none;margin:0;padding:0;list-style:none;position:fixed}[data-scrollsheet-toaster][data-x-position=right]{right:var(--scrollsheet-toast-offset,var(--sonner-offset,24px))}[data-scrollsheet-toaster][data-x-position=left]{left:var(--scrollsheet-toast-offset,var(--sonner-offset,24px))}[data-scrollsheet-toaster][data-x-position=center]{left:50%;transform:translate(-50%)}[data-scrollsheet-toaster][data-y-position=top]{top:var(--scrollsheet-toast-offset,var(--sonner-offset,24px))}[data-scrollsheet-toaster][data-y-position=bottom]{bottom:var(--scrollsheet-toast-offset,var(--sonner-offset,24px))}.scrollsheet-toast{--scrollsheet-toast-lift:-1;--scrollsheet-toast-y:translateY(100%);opacity:0;transform:var(--scrollsheet-toast-y);touch-action:none;box-sizing:border-box;overflow-wrap:anywhere;transition:transform .25s,opacity .25s,height .25s;position:absolute;left:0;right:0}.scrollsheet-toast[data-y-position=top]{--scrollsheet-toast-lift:1;--scrollsheet-toast-y:translateY(-100%);top:0}.scrollsheet-toast[data-y-position=bottom]{bottom:0}.scrollsheet-toast[data-mounted]{--scrollsheet-toast-y:translateY(0);opacity:1}.scrollsheet-toast[data-expanded=false][data-front=false]{--scrollsheet-toast-y:translateY(calc(var(--scrollsheet-toast-lift) * var(--scrollsheet-toast-gap,var(--sonner-gap,14px)) * var(--scrollsheet-toast-toasts-before,var(--sonner-toasts-before,0)))) scale(calc(1 - var(--scrollsheet-toast-toasts-before,var(--sonner-toasts-before,0)) * .05));height:var(--scrollsheet-toast-front-height,var(--sonner-front-height,auto));overflow:hidden}.scrollsheet-toast[data-expanded=false][data-front=false]>*{opacity:0}:where(.scrollsheet-toast)>*{transition:opacity .417s linear(0, .197 8%, .486 16%, .702 24%, .837 32%, .914 40%, .989 64%, 1)}.scrollsheet-toast[data-mounted][data-expanded=true]{--scrollsheet-toast-y:translateY(calc(var(--scrollsheet-toast-lift) * var(--scrollsheet-toast-stack-offset,var(--sonner-stack-offset,0px))));height:var(--scrollsheet-toast-initial-height,var(--sonner-initial-height,auto))}.scrollsheet-toast[data-visible=false]{opacity:0;pointer-events:none}.scrollsheet-toast[data-removed]{pointer-events:none}.scrollsheet-toast[data-removed][data-front=true]{--scrollsheet-toast-y:translateY(calc(var(--scrollsheet-toast-lift) * -100%));opacity:0}.scrollsheet-toast[data-removed][data-front=false][data-expanded=true]{--scrollsheet-toast-y:translateY(calc(var(--scrollsheet-toast-lift) * var(--scrollsheet-toast-stack-offset,var(--sonner-stack-offset,0px)) + var(--scrollsheet-toast-lift) * -100%));opacity:0}.scrollsheet-toast[data-removed][data-front=false][data-expanded=false]{--scrollsheet-toast-y:translateY(40%);opacity:0}.scrollsheet-toast[data-swiping=true]{transform:var(--scrollsheet-toast-y) translateY(var(--scrollsheet-toast-swipe-y,var(--sonner-swipe-y,0px))) translateX(var(--scrollsheet-toast-swipe-x,var(--sonner-swipe-x,0px)));transition:none}.scrollsheet-toast[data-swiped=true]{-webkit-user-select:none;user-select:none}.scrollsheet-toast[data-swipe-out=true]{animation:.2s ease-out forwards scrollsheet-toast-swipe-out}.scrollsheet-toast[data-swipe-direction=left]{--scrollsheet-toast-swipe-out-x:-1}.scrollsheet-toast[data-swipe-direction=right]{--scrollsheet-toast-swipe-out-x:1}.scrollsheet-toast[data-swipe-direction=up]{--scrollsheet-toast-swipe-out-y:-1}.scrollsheet-toast[data-swipe-direction=down]{--scrollsheet-toast-swipe-out-y:1}@keyframes scrollsheet-toast-swipe-out{0%{transform:var(--scrollsheet-toast-y) translateY(var(--scrollsheet-toast-swipe-y,var(--sonner-swipe-y,0px))) translateX(var(--scrollsheet-toast-swipe-x,var(--sonner-swipe-x,0px)));opacity:1}to{transform:var(--scrollsheet-toast-y) translateY(calc(var(--scrollsheet-toast-swipe-y,var(--sonner-swipe-y,0px)) + var(--scrollsheet-toast-swipe-out-y,var(--sonner-swipe-out-y,0)) * 100%)) translateX(calc(var(--scrollsheet-toast-swipe-x,var(--sonner-swipe-x,0px)) + var(--scrollsheet-toast-swipe-out-x,var(--sonner-swipe-out-x,0)) * 100%));opacity:0}}@media (prefers-reduced-motion:reduce){.scrollsheet-toast{transition:none!important;animation:none!important}.scrollsheet-toast>*{transition-duration:.12s}}@media (max-width:600px){[data-scrollsheet-toaster]{right:var(--scrollsheet-toast-mobile-offset,var(--sonner-mobile-offset,16px));left:var(--scrollsheet-toast-mobile-offset,var(--sonner-mobile-offset,16px));width:100%}[data-scrollsheet-toaster] .scrollsheet-toast{width:calc(100% - var(--scrollsheet-toast-mobile-offset,var(--sonner-mobile-offset,16px)) * 2)}[data-scrollsheet-toaster][data-x-position=left]{left:var(--scrollsheet-toast-mobile-offset,var(--sonner-mobile-offset,16px))}[data-scrollsheet-toaster][data-y-position=bottom]{bottom:var(--scrollsheet-toast-mobile-offset,var(--sonner-mobile-offset,16px))}[data-scrollsheet-toaster][data-y-position=top]{top:var(--scrollsheet-toast-mobile-offset,var(--sonner-mobile-offset,16px))}[data-scrollsheet-toaster][data-x-position=center]{left:var(--scrollsheet-toast-mobile-offset,var(--sonner-mobile-offset,16px));right:var(--scrollsheet-toast-mobile-offset,var(--sonner-mobile-offset,16px));transform:none}}";

// packages/scrollsheet/src/toast/toast-styles.ts
var { injectDocument, injectShadowRoot } = createStyleInjector(TOAST_CSS, "data-sonner-toast-styles");
function injectToastStyles(nonce) {
  injectDocument(nonce);
}
function injectToastStylesInto2(root, nonce) {
  injectShadowRoot(root, nonce);
}

// packages/scrollsheet/src/toast/toaster-shared.ts
import * as React2 from "react";
function resolveVisibleToasts2(count) {
  if (count === void 0)
    return 3;
  return Math.max(1, Math.floor(count));
}
function useMountedFlag() {
  let [mounted, setMounted] = React2.useState(!1);
  return React2.useEffect(() => {
    if (prefersReducedMotion()) {
      setMounted(!0);
      return;
    }
    let raf2 = 0, raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setMounted(!0));
    });
    return () => {
      cancelAnimationFrame(raf1), cancelAnimationFrame(raf2);
    };
  }, []), mounted;
}
function useIsDocumentHidden() {
  let [hidden, setHidden] = React2.useState(() => typeof document < "u" && document.hidden);
  return React2.useEffect(() => {
    let onVisibilityChange = () => setHidden(document.hidden);
    return document.addEventListener("visibilitychange", onVisibilityChange), () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []), hidden;
}

// packages/scrollsheet/src/toast/use-toast-exit.ts
import * as React3 from "react";
var EXIT_MS = 220, EMPTY_MAP = /* @__PURE__ */ new Map;
function toIdMap(records) {
  return new Map(records.map((r) => [r.id, r]));
}
function sameIds(a, b) {
  if (a.size !== b.size)
    return !1;
  for (let id of a.keys())
    if (!b.has(id))
      return !1;
  return !0;
}
function useToastExit(live) {
  let [exiting, setExiting] = React3.useState(() => EMPTY_MAP), [prevLive, setPrevLive] = React3.useState(() => toIdMap(live)), timersRef = React3.useRef(/* @__PURE__ */ new Map), liveIds = new Set(live.map((r) => r.id)), renderExiting = exiting;
  if (!sameIds(prevLive, liveIds)) {
    let justRemoved = [];
    for (let [id, record] of prevLive) {
      if (liveIds.has(id))
        continue;
      justRemoved.push(record);
    }
    if (setPrevLive(toIdMap(live)), justRemoved.length > 0) {
      let next = new Map(exiting);
      for (let record of justRemoved)
        next.set(record.id, record);
      renderExiting = next, setExiting(next);
    }
  }
  React3.useEffect(() => {
    let reduced = prefersReducedMotion();
    for (let [id] of exiting) {
      if (timersRef.current.has(id))
        continue;
      let timer = setTimeout(() => {
        timersRef.current.delete(id), setExiting((prev) => {
          if (!prev.has(id))
            return prev;
          let next = new Map(prev);
          return next.delete(id), next;
        });
      }, reduced ? 0 : EXIT_MS);
      timersRef.current.set(id, timer);
    }
    for (let [id, timer] of timersRef.current)
      if (!exiting.has(id))
        clearTimeout(timer), timersRef.current.delete(id);
  }, [exiting]), React3.useEffect(() => {
    let timers = timersRef.current;
    return () => {
      for (let timer of timers.values())
        clearTimeout(timer);
      timers.clear();
    };
  }, []);
  let rows = live.map((record) => ({ record, exiting: !1 }));
  for (let [id, record] of renderExiting)
    if (!liveIds.has(id))
      rows.push({ record, exiting: !0 });
  return rows;
}

// packages/scrollsheet/src/toast/shell/shell-selectors.ts
function splitPosition(position) {
  let [y, x] = position.split("-");
  return { y, x };
}
function computePossiblePositions(defaultPosition, toasts) {
  let seen = /* @__PURE__ */ new Set([defaultPosition]);
  for (let t of toasts)
    if (t.position)
      seen.add(t.position);
  return [...seen];
}
function computeRowOffsets(newestFirst, heights, gap) {
  let cumulativeHeight = 0;
  return newestFirst.map((record, index) => {
    let stackOffset = index * gap + cumulativeHeight;
    return cumulativeHeight += heights.get(record.id) ?? 0, { id: record.id, index, stackOffset };
  });
}
function findNewestDismissible(toasts) {
  for (let i = toasts.length - 1;i >= 0; i -= 1) {
    let t = toasts[i];
    if (t && t.dismissible !== !1)
      return t;
  }
  return;
}

// packages/scrollsheet/src/toast/shell/swipe-math.ts
var SWIPE_DISMISS_THRESHOLD_PX = 45, SWIPE_VELOCITY_THRESHOLD = 0.11, SWIPE_LOCK_THRESHOLD_PX = 1;
function getDefaultSwipeDirections(position) {
  let { y, x } = splitPosition(position), directions = [y];
  if (x === "left" || x === "right")
    directions.push(x);
  return directions;
}
function lockSwipeAxis(dx, dy) {
  if (Math.abs(dx) <= SWIPE_LOCK_THRESHOLD_PX && Math.abs(dy) <= SWIPE_LOCK_THRESHOLD_PX)
    return null;
  return Math.abs(dx) > Math.abs(dy) ? "x" : "y";
}
function dampenSwipeDelta(delta) {
  let damping = 1 / (1.5 + Math.abs(delta) / 20), dampened = delta * damping;
  return Math.abs(dampened) < Math.abs(delta) ? dampened : delta;
}
function computeSwipeAxisAmount(axis, delta, directions) {
  let negativeDir = axis === "x" ? "left" : "top", positiveDir = axis === "x" ? "right" : "bottom";
  if (!(directions.includes(negativeDir) || directions.includes(positiveDir)))
    return 0;
  return directions.includes(negativeDir) && delta < 0 || directions.includes(positiveDir) && delta > 0 ? delta : dampenSwipeDelta(delta);
}
function isSwipeReleaseAllowed(axis, amount, directions) {
  if (axis === "x")
    return directions.includes(amount > 0 ? "right" : "left");
  return directions.includes(amount > 0 ? "bottom" : "top");
}
function shouldDismissOnSwipeRelease(amount, velocity, thresholdPx = SWIPE_DISMISS_THRESHOLD_PX, velocityThreshold = SWIPE_VELOCITY_THRESHOLD) {
  return Math.abs(amount) >= thresholdPx || velocity > velocityThreshold;
}
function resolveSwipeOutDirection(axis, amount) {
  if (axis === "x")
    return amount > 0 ? "right" : "left";
  return amount > 0 ? "down" : "up";
}

// packages/scrollsheet/src/toast/shell/toast-row.tsx
import * as React5 from "react";

// packages/scrollsheet/src/toast/shell/use-toast-swipe.ts
import * as React4 from "react";
var ZERO_AMOUNT = { x: 0, y: 0 };
function unwindSwipe(el) {
  el.setAttribute("data-swiping", "false"), el.setAttribute("data-swiped", "false"), el.style.setProperty("--scrollsheet-toast-swipe-x", "0px"), el.style.setProperty("--scrollsheet-toast-swipe-y", "0px");
}
function useToastSwipe(elRef, enabled, directions, onSwipeDismiss) {
  let draggingRef = React4.useRef(!1), axisRef = React4.useRef(null), startRef = React4.useRef(ZERO_AMOUNT), amountRef = React4.useRef(ZERO_AMOUNT), dragStartRef = React4.useRef(0), onSwipeDismissRef = React4.useRef(onSwipeDismiss);
  onSwipeDismissRef.current = onSwipeDismiss;
  let onPointerDown = React4.useCallback((event) => {
    if (!enabled || event.button !== 0)
      return;
    if (event.target.tagName === "BUTTON")
      return;
    let el = elRef.current;
    if (!el)
      return;
    draggingRef.current = !0, axisRef.current = null, amountRef.current = ZERO_AMOUNT, startRef.current = { x: event.clientX, y: event.clientY }, dragStartRef.current = Date.now(), el.setPointerCapture(event.pointerId), el.setAttribute("data-swiping", "true");
  }, [enabled, elRef]), onPointerMove = React4.useCallback((event) => {
    if (!draggingRef.current)
      return;
    let el = elRef.current;
    if (!el)
      return;
    if ((window.getSelection?.()?.toString().length ?? 0) > 0)
      return;
    let start = startRef.current, dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (axisRef.current === null)
      axisRef.current = lockSwipeAxis(dx, dy);
    let axis = axisRef.current;
    if (axis === null)
      return;
    let resolved = computeSwipeAxisAmount(axis, axis === "x" ? dx : dy, directions), amount = axis === "x" ? { x: resolved, y: 0 } : { x: 0, y: resolved };
    if (amountRef.current = amount, resolved !== 0)
      el.setAttribute("data-swiped", "true");
    el.style.setProperty("--scrollsheet-toast-swipe-x", `${amount.x}px`), el.style.setProperty("--scrollsheet-toast-swipe-y", `${amount.y}px`);
  }, [elRef, directions]), release = React4.useCallback(() => {
    if (!draggingRef.current)
      return;
    draggingRef.current = !1;
    let el = elRef.current, axis = axisRef.current;
    if (axisRef.current = null, !el)
      return;
    if (axis === null) {
      el.setAttribute("data-swiping", "false");
      return;
    }
    let amount = axis === "x" ? amountRef.current.x : amountRef.current.y, elapsed = Math.max(1, Date.now() - dragStartRef.current), velocity = Math.abs(amount) / elapsed;
    if (isSwipeReleaseAllowed(axis, amount, directions) && shouldDismissOnSwipeRelease(amount, velocity)) {
      let direction = resolveSwipeOutDirection(axis, amount);
      el.setAttribute("data-swipe-direction", direction), el.style.setProperty("--scrollsheet-toast-y", getComputedStyle(el).getPropertyValue("--scrollsheet-toast-y")), el.setAttribute("data-swipe-out", "true"), onSwipeDismissRef.current();
      return;
    }
    unwindSwipe(el);
  }, [elRef, directions]), onPointerUp = React4.useCallback((event) => {
    if (release(), elRef.current?.hasPointerCapture(event.pointerId))
      elRef.current.releasePointerCapture(event.pointerId);
  }, [elRef, release]), onPointerCancel = React4.useCallback((event) => {
    if (!draggingRef.current)
      return;
    draggingRef.current = !1, axisRef.current = null, startRef.current = ZERO_AMOUNT, amountRef.current = ZERO_AMOUNT, dragStartRef.current = 0;
    let el = elRef.current;
    if (!el)
      return;
    if (el.hasPointerCapture(event.pointerId))
      el.releasePointerCapture(event.pointerId);
    unwindSwipe(el);
  }, [elRef]);
  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onLostPointerCapture: onPointerCancel
  };
}

// packages/scrollsheet/src/toast/shell/toast-row.tsx
import { jsxDEV } from "react/jsx-dev-runtime";
var DEFAULT_ICONS = {
  success: "✓",
  error: "✕",
  warning: "!",
  info: "i"
};
function ToastIcon({
  type,
  icons,
  spinnerClassName
}) {
  if (type === "loading")
    return icons?.loading || /* @__PURE__ */ jsxDEV("span", {
      className: spinnerClassName
    }, void 0, !1, void 0, this);
  let fallback = DEFAULT_ICONS[type];
  return fallback ? icons?.[type] ?? fallback : null;
}
function ToastRow({
  record,
  index,
  total,
  stackOffset,
  height,
  frontHeight,
  visible,
  expanded,
  removed,
  yPosition,
  xPosition,
  closeButton,
  directions,
  onDismiss,
  observe,
  toasterClassNames,
  toasterClassName,
  icons,
  toasterCloseButtonAriaLabel,
  toasterStyle,
  sonnerCompat
}) {
  let role = record.type === "error" ? "alert" : "status", mounted = useMountedFlag(), elRef = React5.useRef(null), dismissible = record.dismissible !== !1, isFront = index === 0, setRefs = React5.useCallback((el) => {
    elRef.current = el, observe(record.id, el);
  }, [observe, record.id]), swipeable = !removed && dismissible && record.type !== "loading", swipeHandlers = useToastSwipe(elRef, swipeable, directions, () => onDismiss(record));
  React5.useEffect(() => {
    let el = elRef.current;
    if (el)
      el.inert = removed;
  }, [removed]);
  let style = {
    "--scrollsheet-toast-toasts-before": index,
    "--scrollsheet-toast-stack-offset": `${stackOffset}px`,
    "--scrollsheet-toast-front-height": frontHeight !== void 0 ? `${frontHeight}px` : "0px",
    "--scrollsheet-toast-initial-height": height !== void 0 ? `${height}px` : "auto",
    zIndex: Math.max(0, total - index),
    ...toasterStyle,
    ...record.style
  }, legacy = (name) => sonnerCompat ? name : void 0, slot = (suffix, key) => cn(`scrollsheet-toast-${suffix}`, legacy(`sonner-toast-${suffix}`), toasterClassNames?.[key], record.classNames?.[key]), rootClassName = cn("scrollsheet-toast", legacy("sonner-toast"), toasterClassName, record.className, toasterClassNames?.toast, record.classNames?.toast, toasterClassNames?.[record.type], record.classNames?.[record.type]), rootProps = {
    ref: setRefs,
    className: rootClassName,
    "data-scrollsheet-toast": "",
    "data-sonner-toast": sonnerCompat ? "" : void 0,
    "data-testid": record.testId,
    role,
    style,
    "data-mounted": mounted ? "" : void 0,
    "data-removed": removed ? "" : void 0,
    "data-visible": visible ? "true" : "false",
    "data-front": isFront ? "true" : "false",
    "data-expanded": expanded ? "true" : "false",
    "data-y-position": yPosition,
    "data-x-position": xPosition,
    "data-index": index,
    "data-dismissible": dismissible ? "true" : "false",
    "data-swiping": "false",
    "data-swiped": "false",
    "aria-hidden": removed ? "true" : void 0,
    ...swipeHandlers
  };
  if (record.jsx !== void 0)
    return /* @__PURE__ */ jsxDEV("div", {
      ...rootProps,
      "data-scrollsheet-custom": "",
      "data-sonner-custom": sonnerCompat ? "" : void 0,
      children: record.jsx
    }, void 0, !1, void 0, this);
  let showCloseButton = closeButton && dismissible && record.type !== "loading", hasActions = Boolean(record.action || record.cancel || showCloseButton), closeButtonAriaLabel = record.closeButtonAriaLabel ?? toasterCloseButtonAriaLabel ?? "Close toast";
  return /* @__PURE__ */ jsxDEV("div", {
    ...rootProps,
    "data-type": record.type,
    children: [
      /* @__PURE__ */ jsxDEV("span", {
        className: slot("icon", "icon"),
        "data-type": record.type,
        "aria-hidden": "true",
        children: record.icon ?? /* @__PURE__ */ jsxDEV(ToastIcon, {
          type: record.type,
          icons,
          spinnerClassName: slot("spinner", "loader")
        }, void 0, !1, void 0, this)
      }, void 0, !1, void 0, this),
      /* @__PURE__ */ jsxDEV("div", {
        className: slot("body", "content"),
        children: [
          record.title !== void 0 && /* @__PURE__ */ jsxDEV("div", {
            className: slot("title", "title"),
            children: record.title
          }, void 0, !1, void 0, this),
          record.description !== void 0 && /* @__PURE__ */ jsxDEV("div", {
            className: slot("description", "description"),
            children: record.description
          }, void 0, !1, void 0, this)
        ]
      }, void 0, !0, void 0, this),
      hasActions && /* @__PURE__ */ jsxDEV("div", {
        className: cn("scrollsheet-toast-actions", legacy("sonner-toast-actions")),
        children: [
          record.cancel && /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            className: slot("cancel", "cancelButton"),
            onClick: (event) => {
              if (!dismissible)
                return;
              record.cancel?.onClick(event), onDismiss(record);
            },
            children: record.cancel.label
          }, void 0, !1, void 0, this),
          record.action && /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            className: slot("action", "actionButton"),
            onClick: (event) => {
              if (record.action?.onClick(event), event.defaultPrevented)
                return;
              onDismiss(record);
            },
            children: record.action.label
          }, void 0, !1, void 0, this),
          showCloseButton && /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            className: slot("close", "closeButton"),
            "aria-label": closeButtonAriaLabel,
            onClick: () => onDismiss(record),
            children: icons?.close ?? "×"
          }, void 0, !1, void 0, this)
        ]
      }, void 0, !0, void 0, this)
    ]
  }, void 0, !0, void 0, this);
}

// packages/scrollsheet/src/toast/shell/use-toast-heights.ts
import * as React6 from "react";
function useToastHeights() {
  let [heights, setHeights] = React6.useState(() => /* @__PURE__ */ new Map), observersRef = React6.useRef(/* @__PURE__ */ new Map), setHeight = React6.useCallback((id, height) => {
    setHeights((prev) => prev.get(id) === height ? prev : new Map(prev).set(id, height));
  }, []), forget = React6.useCallback((id) => {
    observersRef.current.get(id)?.disconnect(), observersRef.current.delete(id), setHeights((prev) => {
      if (!prev.has(id))
        return prev;
      let next = new Map(prev);
      return next.delete(id), next;
    });
  }, []), observe = React6.useCallback((id, el) => {
    let observers = observersRef.current;
    if (observers.get(id)?.disconnect(), observers.delete(id), !el || typeof ResizeObserver > "u")
      return;
    let ro = new ResizeObserver(() => setHeight(id, el.getBoundingClientRect().height));
    ro.observe(el), observers.set(id, ro), setHeight(id, el.getBoundingClientRect().height);
  }, [setHeight]);
  return React6.useEffect(() => {
    let observers = observersRef.current;
    return () => {
      for (let ro of observers.values())
        ro.disconnect();
      observers.clear();
    };
  }, []), { heights, observe, forget };
}

// packages/scrollsheet/src/toast/shell/use-toaster-host.ts
import * as React7 from "react";
function openModals() {
  try {
    return [...document.querySelectorAll("dialog:modal")];
  } catch {
    return [];
  }
}
function containsFixed(el) {
  let s = getComputedStyle(el);
  return /transform|translate|rotate|scale|filter|perspective|contain/.test(s.willChange) || [
    s.transform,
    s.translate,
    s.rotate,
    s.scale,
    s.filter,
    s.backdropFilter,
    s.perspective,
    s.contain
  ].some((value) => value && value !== "none");
}
function useToasterHost() {
  let [host, setHost] = React7.useState(null);
  return React7.useEffect(() => {
    let el = document.createElement("div");
    el.style.display = "contents";
    for (let type of ["click", "pointerdown", "pointerup", "mousedown", "mouseup"])
      el.addEventListener(type, (event) => {
        if (el.parentNode !== document.body)
          event.stopPropagation();
      });
    let shown = /* @__PURE__ */ new Set, recheck, place = () => {
      clearTimeout(recheck);
      let open = openModals();
      for (let d of shown)
        if (!open.includes(d))
          shown.delete(d);
      for (let d of open)
        shown.add(d);
      let top = [...shown].pop(), target = top && (el.parentNode === top || !containsFixed(top)) ? top : document.body;
      if (top && target !== top)
        recheck = setTimeout(place, 200);
      if (el.parentNode !== target)
        target.append(el);
      observer.observe(document, {
        subtree: !0,
        attributeFilter: ["open"],
        childList: target !== document.body
      });
    }, observer = new MutationObserver(place);
    return place(), setHost(el), () => {
      observer.disconnect(), clearTimeout(recheck), el.remove();
    };
  }, []), host;
}

// packages/scrollsheet/src/toast/shell/toaster-shell.tsx
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
var DEFAULT_HOTKEY = ["altKey", "KeyT"];
function PositionGroup({
  position,
  defaultPosition,
  toasts,
  visibleToasts,
  gap,
  expanded,
  closeButton,
  swipeDirections,
  toastOptions,
  icons,
  className,
  baseStyle,
  sonnerCompat,
  registerListEl,
  dismissRow,
  onHoverEnter,
  onHoverLeave,
  onInteractingChange
}) {
  let directions = React8.useMemo(() => swipeDirections ?? getDefaultSwipeDirections(position), [swipeDirections, position]), positionToasts = React8.useMemo(() => selectPositionToasts(toasts, position, defaultPosition), [toasts, position, defaultPosition]), newestFirst = React8.useMemo(() => [...positionToasts].reverse(), [positionToasts]), { heights, observe, forget } = useToastHeights(), exitRows = useToastExit(newestFirst), exitingIds = React8.useMemo(() => new Set(exitRows.filter((r) => r.exiting).map((r) => r.record.id)), [exitRows]);
  React8.useEffect(() => {
    for (let id of exitingIds)
      forget(id);
  }, [exitingIds, forget]);
  let offsets = React8.useMemo(() => computeRowOffsets(newestFirst, heights, gap), [newestFirst, heights, gap]), lastOffsetRef = React8.useRef(/* @__PURE__ */ new Map);
  for (let o of offsets)
    lastOffsetRef.current.set(o.id, o);
  if (lastOffsetRef.current.size > offsets.length) {
    let keep = /* @__PURE__ */ new Set([...offsets.map((o) => o.id), ...exitingIds]);
    for (let id of [...lastOffsetRef.current.keys()])
      if (!keep.has(id))
        lastOffsetRef.current.delete(id);
  }
  let frontHeight = heights.get(newestFirst[0]?.id ?? ""), { y, x } = splitPosition(position), listRef = React8.useCallback((el) => registerListEl(position, el), [registerListEl, position]);
  if (exitRows.length === 0)
    return null;
  return /* @__PURE__ */ jsxDEV2("ol", {
    ref: listRef,
    "data-scrollsheet-toaster": "",
    "data-sonner-toaster": sonnerCompat ? "" : void 0,
    "data-scrollsheet-theme": "light",
    "data-sonner-theme": sonnerCompat ? "light" : void 0,
    "data-y-position": y,
    "data-x-position": x,
    tabIndex: -1,
    className,
    style: {
      ...baseStyle,
      "--scrollsheet-toast-gap": `${gap}px`
    },
    onMouseEnter: onHoverEnter,
    onMouseMove: onHoverEnter,
    onMouseLeave: onHoverLeave,
    onPointerDown: (event) => {
      if (event.target.dataset.dismissible === "false")
        return;
      onInteractingChange(!0);
    },
    onPointerUp: () => onInteractingChange(!1),
    onPointerCancel: () => onInteractingChange(!1),
    onLostPointerCapture: () => onInteractingChange(!1),
    children: exitRows.map(({ record, exiting }) => {
      let offset = lastOffsetRef.current.get(record.id), index = offset?.index ?? newestFirst.length;
      return /* @__PURE__ */ jsxDEV2(ToastRow, {
        record,
        index,
        total: newestFirst.length,
        stackOffset: offset?.stackOffset ?? 0,
        height: heights.get(record.id),
        frontHeight,
        visible: !exiting && index < visibleToasts,
        expanded,
        removed: exiting,
        yPosition: y,
        xPosition: x,
        closeButton,
        directions,
        onDismiss: dismissRow,
        observe,
        toasterClassNames: toastOptions?.classNames,
        toasterClassName: toastOptions?.className,
        sonnerCompat,
        icons,
        toasterCloseButtonAriaLabel: toastOptions?.closeButtonAriaLabel,
        toasterStyle: toastOptions?.style
      }, record.id, !1, void 0, this);
    })
  }, void 0, !1, void 0, this);
}
function resolveShellPosition(position) {
  return position ?? "bottom-right";
}
function ToasterShell({
  id,
  toasterId,
  position,
  theme,
  richColors,
  expand: forceExpand,
  visibleToasts: visibleToastsProp,
  closeButton = !1,
  duration: durationProp,
  gap = 14,
  offset,
  swipeDirections,
  toastOptions,
  icons,
  className,
  style,
  containerAriaLabel = "Notifications",
  hotkey = DEFAULT_HOTKEY,
  nonce,
  sonnerCompat = !0
}) {
  let resolvedId = id ?? toasterId;
  if (toasterId !== void 0)
    warnOnce("toaster-id-deprecated", `[scrollsheet Toaster] Toaster's "toasterId" prop is deprecated — use "id" instead.`);
  let { toasts: allToasts } = useSonner2(), toasts = React8.useMemo(() => selectToasterToasts(allToasts, resolvedId), [allToasts, resolvedId]), defaultPosition = resolveShellPosition(position), possiblePositions = React8.useMemo(() => computePossiblePositions(defaultPosition, toasts), [defaultPosition, toasts]), visibleToasts = resolveVisibleToasts2(visibleToastsProp), defaultDuration = durationProp ?? toastOptions?.duration ?? 4000;
  if (theme !== void 0 && theme !== "light")
    warnOnce("shell-theme", `[scrollsheet Toaster] theme="${theme}" isn't implemented yet — v1 always renders the static light card real Sonner ships by default.`);
  if (richColors)
    warnOnce("shell-rich-colors", "[scrollsheet Toaster] richColors isn't implemented yet — toasts render with their default icon color only.");
  React8.useEffect(() => {
    injectToastStyles(nonce);
  }, [nonce]);
  let host = useToasterHost(), [hovered, setHovered] = React8.useState(!1), [hotkeyExpanded, setHotkeyExpanded] = React8.useState(!1), [interacting, setInteracting] = React8.useState(!1), expanded = Boolean(forceExpand) || hovered || hotkeyExpanded, isDocumentHidden = useIsDocumentHidden(), handleHoverEnter = React8.useCallback(() => setHovered(!0), []), handleHoverLeave = React8.useCallback(() => {
    if (!interacting)
      setHovered(!1);
  }, [interacting]), dismissRow = React8.useCallback((record) => {
    toast2.dismiss(record.id);
  }, []), listElsRef = React8.useRef(/* @__PURE__ */ new Map), registerListEl = React8.useCallback((pos, el) => {
    if (el)
      listElsRef.current.set(pos, el);
    else
      listElsRef.current.delete(pos);
  }, []);
  React8.useEffect(() => {
    if (hotkey.length === 0)
      return;
    let handleKeyDown = (event) => {
      if (hotkey.every((key) => event[key] || event.code === key)) {
        setHotkeyExpanded(!0);
        let [firstList] = listElsRef.current.values();
        firstList?.focus({ preventScroll: !0 });
      }
      if (event.code !== "Escape")
        return;
      let active = document.activeElement, focusedEntry = [...listElsRef.current.entries()].find(([, el]) => active === el || el.contains(active));
      if (!focusedEntry)
        return;
      if (event.preventDefault(), hotkeyExpanded) {
        setHotkeyExpanded(!1);
        return;
      }
      let [focusedPosition] = focusedEntry, positionToasts = selectPositionToasts(toasts, focusedPosition, defaultPosition), front = findNewestDismissible(positionToasts);
      if (front)
        dismissRow(front);
    };
    return document.addEventListener("keydown", handleKeyDown), () => document.removeEventListener("keydown", handleKeyDown);
  }, [hotkey, hotkeyExpanded, toasts, defaultPosition, dismissRow]);
  let timersRef = React8.useRef(/* @__PURE__ */ new Map);
  if (React8.useEffect(() => {
    let timers = timersRef.current, liveIds = new Set(toasts.map((t) => t.id));
    for (let [id, entry] of timers) {
      if (liveIds.has(id))
        continue;
      if (entry.timer)
        clearTimeout(entry.timer);
      timers.delete(id);
    }
    let paused = expanded || interacting || isDocumentHidden;
    for (let t of toasts) {
      if (t.type === "loading") {
        let stale = timers.get(t.id);
        if (stale) {
          if (stale.timer)
            clearTimeout(stale.timer);
          timers.delete(t.id);
        }
        continue;
      }
      let ms = t.duration ?? toastOptions?.duration ?? defaultDuration, existing = timers.get(t.id);
      if (!existing || existing.record !== t) {
        if (existing?.timer)
          clearTimeout(existing.timer);
        let entry = { timer: null, startedAt: 0, remaining: ms, record: t };
        if (timers.set(t.id, entry), Number.isFinite(ms) && !paused)
          entry.startedAt = Date.now(), entry.timer = setTimeout(() => {
            timersRef.current.delete(t.id), expire(t.id);
          }, ms);
        continue;
      }
      if (paused) {
        if (existing.timer) {
          clearTimeout(existing.timer);
          let elapsed = Date.now() - existing.startedAt;
          existing.remaining = Math.max(0, existing.remaining - elapsed), existing.timer = null;
        }
        continue;
      }
      if (existing.timer || !Number.isFinite(existing.remaining))
        continue;
      existing.startedAt = Date.now(), existing.timer = setTimeout(() => {
        timersRef.current.delete(t.id), expire(t.id);
      }, existing.remaining);
    }
  }, [toasts, expanded, interacting, isDocumentHidden, defaultDuration, toastOptions?.duration]), React8.useEffect(() => {
    let timers = timersRef.current;
    return () => {
      for (let entry of timers.values())
        if (entry.timer)
          clearTimeout(entry.timer);
      timers.clear();
    };
  }, []), useCloseWatcher({
    present: toasts.some((t) => t.dismissible !== !1),
    nonModal: !0,
    escapeDismissible: !0,
    onClose: () => {
      let target = findNewestDismissible(toasts);
      if (target)
        dismissRow(target);
    }
  }), !host)
    return null;
  let offsetValue = offset !== void 0 ? typeof offset === "number" ? `${offset}px` : offset : void 0, baseStyle = {
    ...style,
    "--scrollsheet-toast-offset": offsetValue
  };
  return createPortal(/* @__PURE__ */ jsxDEV2("section", {
    "aria-label": containerAriaLabel,
    tabIndex: -1,
    "aria-live": "polite",
    "aria-relevant": "additions text",
    "aria-atomic": "false",
    "data-react-aria-top-layer": "",
    children: possiblePositions.map((groupPosition) => /* @__PURE__ */ jsxDEV2(PositionGroup, {
      position: groupPosition,
      defaultPosition,
      toasts,
      visibleToasts,
      gap,
      expanded,
      closeButton,
      swipeDirections,
      toastOptions,
      icons,
      className,
      baseStyle,
      sonnerCompat,
      registerListEl,
      dismissRow,
      onHoverEnter: handleHoverEnter,
      onHoverLeave: handleHoverLeave,
      onInteractingChange: setInteracting
    }, groupPosition, !1, void 0, this))
  }, void 0, !1, void 0, this), host);
}
export { toast2, useSonner2, useToasts2, injectToastStylesInto2, resolveVisibleToasts2, ToasterShell };
