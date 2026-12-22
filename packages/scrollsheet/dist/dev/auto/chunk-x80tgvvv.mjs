"use client";
import {
  useSheetContext,
  Root4,
  Slot,
  Trigger2,
  Content4,
  Title2,
  Description2,
  Footer2,
  Close2
} from "./chunk-n7qx7gtv.mjs";
import {
  warnOnce,
  cn
} from "./chunk-n1ax7vjq.mjs";

// packages/scrollsheet/src/handle.tsx
import * as React from "react";
import { createPortal } from "react-dom";
import { jsxDEV } from "react/jsx-dev-runtime";
function detentLabel(spec) {
  if (spec === "full")
    return "Full";
  if (spec === "medium")
    return "Half";
  if (spec === "content")
    return "Fit content";
  if (typeof spec === "number")
    return spec > 1 ? `${spec}px` : `${Math.round(spec * 100)}%`;
  return spec ?? "";
}
var Handle2 = /* @__PURE__ */ React.forwardRef(function({ asChild, onClick, onKeyDown, className, variant = "inside", ...props }, ref) {
  let ctx = useSheetContext("Handle"), [mounted, setMounted] = React.useState(!1);
  React.useEffect(() => setMounted(!0), []);
  let outside = variant === "outside" && ctx.side === "bottom" && !(mounted && !ctx.canvasEl), variantAttr = outside ? "outside" : variant === "floating" ? "floating" : void 0, specs = ctx.detents, horizontal = ctx.side === "left" || ctx.side === "right", multi = specs.length >= 2, activeIndex = specs.findIndex((s) => Object.is(s, ctx.activeDetent)), move = (delta) => {
    if (!multi)
      return !1;
    let next = specs[activeIndex + delta];
    if (next === void 0)
      return !1;
    return ctx.setActiveDetent(next), !0;
  }, sliderAria = multi ? {
    role: "slider",
    "aria-orientation": horizontal ? "horizontal" : "vertical",
    "aria-valuemin": 0,
    "aria-valuemax": specs.length - 1,
    ...activeIndex >= 0 ? {
      "aria-valuenow": activeIndex,
      "aria-valuetext": detentLabel(specs[activeIndex])
    } : {}
  } : {}, button = /* @__PURE__ */ jsxDEV(asChild ? Slot : "button", {
    ...asChild ? {} : { type: "button" },
    "aria-label": horizontal ? "Adjust sheet width" : "Adjust sheet height",
    ...sliderAria,
    ...props,
    ref,
    className: cn("scrollsheet-handle", className),
    "data-scrollsheet-handle": !0,
    "data-scrollsheet-handle-variant": variantAttr,
    onClick: (event) => {
      if (onClick?.(event), event.defaultPrevented)
        return;
      if (!multi)
        return;
      let next = specs[(activeIndex + 1) % specs.length];
      if (next !== void 0)
        ctx.setActiveDetent(next);
    },
    onKeyDown: (event) => {
      if (onKeyDown?.(event), event.defaultPrevented)
        return;
      let expandKey = horizontal ? "ArrowRight" : "ArrowUp", collapseKey = horizontal ? "ArrowLeft" : "ArrowDown";
      if (event.key === expandKey)
        event.preventDefault(), move(1);
      else if (event.key === collapseKey) {
        if (event.preventDefault(), !move(-1) && ctx.dismissible)
          ctx.setOpen(!1);
      } else if (multi && event.key === "Home") {
        event.preventDefault();
        let first = specs[0];
        if (first !== void 0)
          ctx.setActiveDetent(first);
      } else if (multi && event.key === "End") {
        event.preventDefault();
        let last = specs[specs.length - 1];
        if (last !== void 0)
          ctx.setActiveDetent(last);
      }
    }
  }, void 0, !1, void 0, this);
  if (outside)
    return ctx.canvasEl ? createPortal(button, ctx.canvasEl) : null;
  return button;
});

// packages/scrollsheet/src/drawer/index.tsx
import * as React2 from "react";
import { jsxDEV as jsxDEV2, Fragment } from "react/jsx-dev-runtime";
var wrapperClaims = /* @__PURE__ */ new Map, VAUL_CLOSE_THRESHOLD = 0.25, collectIgnored = (entries) => entries.filter(([, v]) => v !== void 0).map(([k]) => k);
function toDetentSpec(point) {
  if (typeof point === "number")
    return point;
  if (point === "fit-content" || point === "content")
    return "content";
  if (/^\d+(\.\d+)?px$/.test(point))
    return `${Number.parseFloat(point)}px`;
  let parsed = Number.parseFloat(point);
  return Number.isFinite(parsed) ? parsed : "content";
}
function resolveFadeFromIndex2(snapPoints, fadeFromIndex) {
  if (!snapPoints || snapPoints.length === 0)
    return;
  let index = fadeFromIndex ?? snapPoints.length - 1, point = snapPoints[index];
  return point !== void 0 ? toDetentSpec(point) : void 0;
}
function resolveCloseThreshold2(snapPoints, closeThreshold) {
  if (snapPoints !== void 0 && snapPoints.length > 0)
    return;
  return Math.min(1, Math.max(0, 1 - (closeThreshold ?? VAUL_CLOSE_THRESHOLD)));
}
function composeOpenChange2(onOpenChange, onClose) {
  if (!onOpenChange && !onClose)
    return;
  return (next) => {
    if (!next)
      onClose?.();
    onOpenChange?.(next);
  };
}
function Root2(props) {
  let {
    children,
    open,
    defaultOpen,
    onOpenChange,
    onClose,
    dismissible,
    snapPoints,
    activeSnapPoint,
    setActiveSnapPoint,
    onAnimationEnd,
    direction,
    modal,
    shouldScaleBackground,
    closeThreshold,
    fadeFromIndex,
    snapToSequentialPoint,
    handleOnly,
    onRelease,
    actionsRef,
    backdropDismissible,
    escapeDismissible,
    keyboardExpands,
    flick,
    onTravel,
    scrollbar,
    animationSpeed,
    nonce
  } = props;
  {
    let ignored = collectIgnored([
      ["setBackgroundColorOnScale", props.setBackgroundColorOnScale],
      ["noBodyStyles", props.noBodyStyles],
      ["disablePreventScroll", props.disablePreventScroll],
      ["preventScrollRestoration", props.preventScrollRestoration],
      ["repositionInputs", props.repositionInputs],
      ["scrollLockTimeout", props.scrollLockTimeout],
      ["onDrag", props.onDrag],
      ["container", props.container],
      ["fixed", props.fixed],
      ["autoFocus", props.autoFocus],
      ["nested", props.nested]
    ]);
    if (ignored.length > 0)
      warnOnce("root-ignored-props", `[scrollsheet Drawer] These <Drawer.Root> props from vaul have no effect in this compat layer and are ignored: ${ignored.join(", ")}. See the vaul migration notes in the README.${props.onDrag !== void 0 ? " onDrag: the native onTravel prop works on this same <Drawer.Root>." : ""}`);
  }
  let detents = snapPoints && snapPoints.length > 0 ? snapPoints.map(toDetentSpec) : void 0, activeDetent = activeSnapPoint != null ? toDetentSpec(activeSnapPoint) : void 0, largestUndimmedDetent = resolveFadeFromIndex2(snapPoints, fadeFromIndex), resolvedCloseThreshold = resolveCloseThreshold2(snapPoints, closeThreshold);
  if (snapPoints !== void 0 && snapPoints.length > 0 && closeThreshold !== void 0)
    warnOnce("close-threshold-with-snap-points", "[scrollsheet Drawer] <Drawer.Root closeThreshold> has no effect when snapPoints is set — this matches real vaul, where closeThreshold is dead code once snapPoints exist (its onRelease returns through the snap-points branch before ever reading it). Use the native Sheet.Root `closeThreshold` (a live 0-1 fraction of the first detent, works alongside detents) if you want the upgrade.");
  let handleRelease = onRelease || void 0, handleOpenChange = composeOpenChange2(onOpenChange, onClose), handleActiveDetentChange = (detent) => {
    if (!setActiveSnapPoint)
      return;
    let match = snapPoints?.find((point) => Object.is(toDetentSpec(point), detent));
    setActiveSnapPoint(match ?? detent);
  };
  return React2.useEffect(() => {
    if (!shouldScaleBackground)
      return;
    let existing = document.querySelector("[data-scrollsheet-background]");
    if (existing && !wrapperClaims.has(existing))
      return;
    let wrapper = existing ?? document.querySelector("[data-vaul-drawer-wrapper]");
    if (!wrapper)
      return;
    let count = wrapperClaims.get(wrapper) ?? 0;
    if (wrapperClaims.set(wrapper, count + 1), count === 0)
      wrapper.setAttribute("data-scrollsheet-background", "");
    return () => {
      let remaining = (wrapperClaims.get(wrapper) ?? 1) - 1;
      if (remaining <= 0)
        wrapperClaims.delete(wrapper), wrapper.removeAttribute("data-scrollsheet-background");
      else
        wrapperClaims.set(wrapper, remaining);
    };
  }, [shouldScaleBackground]), /* @__PURE__ */ jsxDEV2(DirectionContext.Provider, {
    value: direction ?? "bottom",
    children: /* @__PURE__ */ jsxDEV2(Root4, {
      open,
      defaultOpen,
      onOpenChange: handleOpenChange,
      onOpenChangeComplete: onAnimationEnd,
      dismissible,
      detents,
      activeDetent,
      onActiveDetentChange: setActiveSnapPoint ? handleActiveDetentChange : void 0,
      side: direction,
      modal,
      backgroundEffect: shouldScaleBackground ? "scale" : "none",
      largestUndimmedDetent,
      handleOnly,
      sequentialDetents: snapToSequentialPoint,
      closeThreshold: resolvedCloseThreshold,
      onRelease: handleRelease,
      actionsRef,
      backdropDismissible,
      escapeDismissible,
      keyboardExpands,
      flick,
      onTravel,
      scrollbar,
      animationSpeed,
      nonce,
      children
    }, void 0, !1, void 0, this)
  }, void 0, !1, void 0, this);
}
var DirectionContext = /* @__PURE__ */ React2.createContext("bottom"), NestedRoot2 = Root2;
function Portal2(props) {
  if (props.container !== void 0)
    warnOnce("portal-container", "[scrollsheet Drawer] <Drawer.Portal container> has no effect — scrollsheet's <dialog> always renders into the browser's top layer (effectively document.body), so there's no separate container to portal into.");
  return /* @__PURE__ */ jsxDEV2(Fragment, {
    children: props.children
  }, void 0, !1, void 0, this);
}
function Overlay2(_props) {
  return null;
}
function hasMultipleSnapPoints2(detents) {
  return detents.length > 1;
}
var Content2 = /* @__PURE__ */ React2.forwardRef(function({
  onPointerDownOutside,
  onOpenAutoFocus,
  onEscapeKeyDown,
  onCloseAutoFocus,
  onInteractOutside,
  onFocusOutside,
  forceMount,
  ...props
}, ref) {
  let ctx = useSheetContext("Content"), direction = React2.useContext(DirectionContext), snapPointsActive = hasMultipleSnapPoints2(ctx.detents);
  {
    let ignored = collectIgnored([
      ["onPointerDownOutside", onPointerDownOutside],
      ["onOpenAutoFocus", onOpenAutoFocus],
      ["onEscapeKeyDown", onEscapeKeyDown],
      ["onCloseAutoFocus", onCloseAutoFocus],
      ["onInteractOutside", onInteractOutside],
      ["onFocusOutside", onFocusOutside],
      ["forceMount", forceMount]
    ]);
    if (ignored.length > 0)
      warnOnce("content-ignored-props", `[scrollsheet Drawer] These <Drawer.Content> props from vaul have no effect in this compat layer and are stripped before reaching the DOM: ${ignored.join(", ")}. See the vaul migration notes in the README.${onPointerDownOutside !== void 0 || onInteractOutside !== void 0 || onEscapeKeyDown !== void 0 ? " To block backdrop-tap dismissal, set backdropDismissible={false} on <Drawer.Root>; to block Esc, escapeDismissible={false}." : ""}`);
  }
  return /* @__PURE__ */ jsxDEV2(Content4, {
    ...props,
    ref,
    "data-vaul-drawer": "",
    "data-vaul-drawer-direction": direction,
    "data-vaul-snap-points": snapPointsActive ? "true" : "false"
  }, void 0, !1, void 0, this);
});
function composeHandleClick2(preventCycle, onClick) {
  return (event) => {
    if (onClick?.(event), preventCycle)
      event.preventDefault();
  };
}
var Handle3 = /* @__PURE__ */ React2.forwardRef(function({ preventCycle, onClick, ...props }, ref) {
  let ctx = useSheetContext("Handle");
  return /* @__PURE__ */ jsxDEV2(Handle2, {
    ...props,
    ref,
    "data-vaul-handle": "",
    "data-vaul-drawer-visible": ctx.open ? "true" : "false",
    onClick: composeHandleClick2(preventCycle, onClick)
  }, void 0, !1, void 0, this);
}), DrawerClose = /* @__PURE__ */ React2.forwardRef(function({ children, ...props }, ref) {
  return /* @__PURE__ */ jsxDEV2(Close2, {
    ...props,
    ref,
    children: children ?? null
  }, void 0, !1, void 0, this);
});
var Drawer2 = {
  Root: Root2,
  NestedRoot: NestedRoot2,
  Trigger: Trigger2,
  Portal: Portal2,
  Overlay: Overlay2,
  Content: Content2,
  Close: DrawerClose,
  Title: Title2,
  Description: Description2,
  Handle: Handle3,
  Footer: Footer2
};

export { Handle2, resolveFadeFromIndex2, resolveCloseThreshold2, composeOpenChange2, Root2, NestedRoot2, Portal2, Overlay2, hasMultipleSnapPoints2, Content2, composeHandleClick2, Handle3, DrawerClose, Drawer2 };
