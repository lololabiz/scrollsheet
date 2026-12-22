"use client";
import {
  Root4,
  Trigger2,
  injectStylesInto2,
  Content4,
  Title2,
  Description2,
  Footer2,
  Close2
} from "./chunk-f14as4aw.mjs";
import {
  hasDialogSupport
} from "./chunk-58bj1xj8.mjs";
import {
  Handle2,
  Drawer2
} from "./chunk-7xc7dcq1.mjs";
import"./chunk-agw3d10j.mjs";
import {
  Dialog2
} from "./chunk-b1h1sne5.mjs";
import {
  toast2,
  useSonner2,
  useToasts2,
  injectToastStylesInto2,
  ToasterShell
} from "./chunk-t0q0n7we.mjs";
import {
  spring2
} from "./chunk-k53cr5n0.mjs";
// packages/scrollsheet/src/index.ts
function isSupported() {
  return hasDialogSupport();
}
var Sheet = {
  Root: Root4,
  Trigger: Trigger2,
  Content: Content4,
  Handle: Handle2,
  Title: Title2,
  Description: Description2,
  Close: Close2,
  Footer: Footer2
};
export {
  Close2 as Close,
  Content4 as Content,
  Description2 as Description,
  Dialog2 as Dialog,
  Drawer2 as Drawer,
  Footer2 as Footer,
  Handle2 as Handle,
  Root4 as Root,
  Sheet,
  Title2 as Title,
  ToasterShell as Toaster,
  Trigger2 as Trigger,
  injectStylesInto2 as injectStylesInto,
  injectToastStylesInto2 as injectToastStylesInto,
  isSupported,
  spring2 as spring,
  toast2 as toast,
  useSonner2 as useSonner,
  useToasts2 as useToasts
};
