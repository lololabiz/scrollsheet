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
} from "./chunk-f14as4aw.mjs";

// packages/scrollsheet/src/dialog/index.tsx
import * as React from "react";
import { jsx, Fragment } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx(Root4, {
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
  });
}
function Portal3(props) {
  return /* @__PURE__ */ jsx(Fragment, {
    children: props.children
  });
}
function Overlay3(_props) {
  return null;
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
  return React.useLayoutEffect(() => {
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
  }, [panelNode, ctx.open]), /* @__PURE__ */ jsx(Content4, {
    ...props,
    ref: setRefs,
    "data-state": dataState
  });
}), DialogClose = /* @__PURE__ */ React.forwardRef(function({ children, ...props }, ref) {
  return /* @__PURE__ */ jsx(Close2, {
    ...props,
    ref,
    children: children ?? null
  });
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
