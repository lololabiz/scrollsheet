"use client";
import {
  useSheetContext,
  Root4,
  composeRefs,
  Trigger2,
  Content4,
  Title2,
  Description2,
  Close2
} from "./chunk-n7qx7gtv.mjs";
import {
  warnOnce
} from "./chunk-n1ax7vjq.mjs";

// packages/scrollsheet/src/dialog/index.tsx
import * as React from "react";
import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
var collectIgnored = (entries) => entries.filter(([, v]) => v !== void 0).map(([k]) => k);
function Root3({
  children,
  open,
  defaultOpen,
  onOpenChange,
  modal,
  actionsRef,
  backdropDismissible,
  escapeDismissible,
  onOpenChangeComplete,
  animationSpeed,
  nonce
}) {
  return /* @__PURE__ */ jsxDEV(Root4, {
    open,
    defaultOpen,
    onOpenChange,
    onOpenChangeComplete,
    modal,
    side: "center",
    actionsRef,
    backdropDismissible,
    escapeDismissible,
    animationSpeed,
    nonce,
    children
  }, void 0, !1, void 0, this);
}
function Portal3(props) {
  if (props.container !== void 0)
    warnOnce("dialog-portal-container", "[scrollsheet Dialog] <Dialog.Portal container> has no effect — scrollsheet's <dialog> always renders into the browser's top layer (effectively document.body), so there's no separate container to portal into.");
  return /* @__PURE__ */ jsxDEV(Fragment, {
    children: props.children
  }, void 0, !1, void 0, this);
}
function Overlay3(_props) {
  return warnOnce("dialog-overlay", "[scrollsheet Dialog] <Dialog.Overlay> renders nothing — scrollsheet draws its own backdrop (.scrollsheet-backdrop, themeable via the --scrollsheet-backdrop CSS variable) as part of the centered panel. Restyle the backdrop through that class/variable instead of <Dialog.Overlay>."), null;
}
function phaseToDataState2(phase) {
  return phase === "opening" || phase === "open" ? "open" : "closed";
}
var Content3 = /* @__PURE__ */ React.forwardRef(function({
  onPointerDownOutside,
  onInteractOutside,
  onEscapeKeyDown,
  onOpenAutoFocus,
  onCloseAutoFocus,
  onFocusOutside,
  forceMount,
  ...props
}, ref) {
  let ctx = useSheetContext("Content"), [panelNode, setPanelNode] = React.useState(null), [dataState, setDataState] = React.useState("closed"), setRefs = React.useMemo(() => composeRefs(setPanelNode, ref), [ref]);
  React.useLayoutEffect(() => {
    if (!panelNode)
      return;
    let host = panelNode.closest("[data-scrollsheet-state]");
    if (!host) {
      setDataState(ctx.open ? "open" : "closed");
      return;
    }
    let sync = () => setDataState(phaseToDataState2(host.getAttribute("data-scrollsheet-state")));
    sync();
    let observer = new MutationObserver(sync);
    return observer.observe(host, { attributes: !0, attributeFilter: ["data-scrollsheet-state"] }), () => observer.disconnect();
  }, [panelNode, ctx.open]);
  {
    let outsidePointerIgnored = collectIgnored([
      ["onPointerDownOutside", onPointerDownOutside],
      ["onInteractOutside", onInteractOutside]
    ]);
    if (outsidePointerIgnored.length > 0)
      warnOnce("dialog-content-outside-pointer", `[scrollsheet Dialog] These <Dialog.Content> props from @radix-ui/react-dialog have no effect in this compat layer and are stripped before reaching the DOM: ${outsidePointerIgnored.join(", ")}. scrollsheet dismisses on backdrop CLICK, not pointerdown (see Content's doc comment for why) — preventDefault-on-outside to keep the dialog open becomes backdropDismissible={false} on <Dialog.Root>.`);
    if (onEscapeKeyDown !== void 0)
      warnOnce("dialog-content-escape-key", "[scrollsheet Dialog] <Dialog.Content onEscapeKeyDown> has no effect in this compat layer and is stripped before reaching the DOM. preventDefault-on-Escape to keep the dialog open becomes escapeDismissible={false} on <Dialog.Root>.");
    let focusIgnored = collectIgnored([
      ["onOpenAutoFocus", onOpenAutoFocus],
      ["onCloseAutoFocus", onCloseAutoFocus],
      ["onFocusOutside", onFocusOutside]
    ]);
    if (focusIgnored.length > 0)
      warnOnce("dialog-content-focus", `[scrollsheet Dialog] These <Dialog.Content> props from @radix-ui/react-dialog have no effect in this compat layer and are stripped before reaching the DOM: ${focusIgnored.join(", ")}. The native <dialog> manages focus itself — there is no scrollsheet equivalent to hook into.`);
    if (forceMount !== void 0)
      warnOnce("dialog-content-force-mount", "[scrollsheet Dialog] <Dialog.Content forceMount> has no effect in this compat layer and is stripped before reaching the DOM. scrollsheet's own phase machine already keeps Content mounted through its exit animation — there is no separate mount-forcing lever.");
  }
  return /* @__PURE__ */ jsxDEV(Content4, {
    ...props,
    ref: setRefs,
    "data-state": dataState
  }, void 0, !1, void 0, this);
}), DialogClose = /* @__PURE__ */ React.forwardRef(function({ children, ...props }, ref) {
  return /* @__PURE__ */ jsxDEV(Close2, {
    ...props,
    ref,
    children: children ?? null
  }, void 0, !1, void 0, this);
});
var Dialog2 = {
  Root: Root3,
  Trigger: Trigger2,
  Portal: Portal3,
  Overlay: Overlay3,
  Content: Content3,
  Close: DialogClose,
  Title: Title2,
  Description: Description2
};

export { Root3, Portal3, Overlay3, phaseToDataState2, Content3, DialogClose, Dialog2 };
