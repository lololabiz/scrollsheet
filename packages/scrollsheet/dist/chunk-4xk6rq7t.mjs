"use client";

// packages/scrollsheet/src/internal/use-body-freeze.ts
import * as React from "react";
var frozen = null, holders = 0;
function useBodyFreeze(active) {
  React.useEffect(() => {
    if (!active)
      return;
    if (window.matchMedia("(display-mode: standalone)").matches)
      return;
    if (holders += 1, holders === 1 && frozen === null) {
      let { scrollX, scrollY } = window, s = document.body.style;
      frozen = {
        position: s.position,
        top: s.top,
        left: s.left,
        right: s.right,
        height: s.height,
        scrollX,
        scrollY
      }, s.setProperty("position", "fixed", "important"), s.top = `${-scrollY}px`, s.left = `${-scrollX}px`, s.right = "0", s.height = "auto";
    }
    return () => {
      if (holders -= 1, holders === 0 && frozen !== null) {
        let restore = frozen;
        frozen = null;
        let s = document.body.style;
        s.position = restore.position, s.top = restore.top, s.left = restore.left, s.right = restore.right, s.height = restore.height;
        let root = document.documentElement, prevBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto", window.scrollTo(restore.scrollX, restore.scrollY), root.style.scrollBehavior = prevBehavior;
      }
    };
  }, [active]);
}
function BodyFreezeFeature({ active }) {
  return useBodyFreeze(active), null;
}
export {
  BodyFreezeFeature,
  useBodyFreeze
};
