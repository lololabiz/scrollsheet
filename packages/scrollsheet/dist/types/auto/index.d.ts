import * as React$1 from 'react';

/**
 * Detents — the stops a sheet can rest at, in the spirit of
 * UISheetPresentationController's `detents`.
 *
 * A detent resolves to the visible height of the sheet in px.
 * Accepted forms:
 *   - 'full'            → viewport height minus top inset
 *   - 'medium'          → 50% of viewport
 *   - 'content'         → natural content height (measured, capped at full)
 *   - number in (0, 1]  → fraction of viewport
 *   - `${number}px`     → absolute pixels
 */
export type DetentSpec = "full" | "medium" | "content" | number | `${number}px`;
/**
 * Per-side axis geometry.
 *
 * The whole engine (content.tsx) is written once against an abstract
 * "revealed px" concept: 0 = fully hidden, `maxDetent` = fully revealed. The
 * DOM's scroll position is the mechanism, but which raw value corresponds to
 * "revealed" depends on which canvas edge the panel is pinned to:
 * bottom/right sit at the canvas's *far* end, so raw scroll IS revealed px
 * directly; top/left sit at the *near* end (flush with the screen when fully
 * open), so raw scroll is mirrored: revealed = maxDetent - rawScroll.
 * `mapScroll` is the self-inverse conversion between the two spaces.
 */
export type Side = "bottom" | "top" | "left" | "right";
/**
 * onTravel's third argument. Reused and mutated in place every travel frame
 * (see content.tsx's updateTravel) — read it synchronously, don't retain the
 * reference across frames.
 */
export interface TravelInfo {
	/** [0, maxDetent] — the full resolved travel range in px, this frame. */
	range: readonly [
		number,
		number
	];
	/**
	 * 0-1 progress toward EACH configured detent, keyed by the detent's
	 * resolved height in px (not its spec — a spec like 'content' isn't a
	 * stable identity across resizes, but its resolved height this frame is
	 * what a consumer interpolates against).
	 */
	progressAtDetents: ReadonlyMap<number, number>;
}
/** Imperative escape hatch — see `actionsRef` on `<Sheet.Root>`. */
export interface SheetActions {
	open(): void;
	close(): void;
	/**
	 * Moves the sheet to `detent` through the same `setActiveDetent` path a
	 * controlled `activeDetent` change uses, so it animates identically. Warns
	 * in dev (once) if `detent` isn't one of this sheet's configured
	 * `detents` — only the panel's *rest position* resolves to the nearest
	 * configured detent in that case; `activeDetent`/`onActiveDetentChange`
	 * (and Handle's `aria-valuenow`/`aria-valuetext`) still reflect the
	 * literal value passed in here, not the resolved one.
	 */
	snapTo(detent: DetentSpec): void;
}
export interface SheetRootProps {
	children?: React$1.ReactNode;
	/** Controlled open state. */
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	/**
	 * Fires once the open/close *transition* finishes (not just the state
	 * flip) — `true` when the sheet has fully settled open, `false` once it's
	 * fully closed and unmounted. Backed by the same phase timers that drive
	 * `data-scrollsheet-state`/`data-scrollsheet-side` (see Content) — no
	 * separate timer of its own.
	 */
	onOpenChangeComplete?: (open: boolean) => void;
	/**
	 * Imperative escape hatch for cases a controlled `open`/`activeDetent`
	 * prop is awkward for (deep links, push notifications, a descendant
	 * component reaching up without prop-drilling): `ref.current?.close()` /
	 * `.open()` / `.snapTo(detent)`. Thin wrappers over the same `setOpen`/
	 * `setActiveDetent` the rest of the sheet uses — not a separate code path.
	 */
	actionsRef?: React$1.Ref<SheetActions>;
	/**
	 * The stops the sheet can rest at, UISheetPresentationController-style.
	 * `'content'` (natural height), `'medium'` (50%), `'full'`, a 0–1 fraction,
	 * or `'320px'`. List them shortest first: the sheet sorts by height, but
	 * `<Sheet.Handle>`'s click cycle, arrow keys, and slider value follow
	 * this array's order.
	 * @default ['content']
	 */
	detents?: readonly DetentSpec[];
	/** Controlled active detent (one of `detents`). */
	activeDetent?: DetentSpec;
	onActiveDetentChange?: (detent: DetentSpec) => void;
	/**
	 * Master switch: when false, swipe/drag-to-dismiss, backdrop tap and Esc
	 * all stop closing the sheet. `escapeDismissible`/`backdropDismissible`
	 * below let you turn off just one of the pointer/keyboard paths while
	 * leaving the others (and swipe-to-dismiss, which only this prop gates)
	 * alone — both default to whatever `dismissible` is.
	 * @default true
	 */
	dismissible?: boolean;
	/** Whether Esc closes the sheet. @default `dismissible` */
	escapeDismissible?: boolean;
	/** Whether tapping the backdrop/empty track closes the sheet. @default `dismissible` */
	backdropDismissible?: boolean;
	/** CSP nonce for the injected style tag. */
	nonce?: string;
	/**
	 * Blend the page's `<meta name="theme-color">` toward black as the sheet
	 * travels, so the browser chrome (iOS Safari tints both the status bar area
	 * and the bottom toolbar from this tag; Android tints the status bar) dims
	 * along with the backdrop. Every theme-color tag is dimmed from its own
	 * base color, so the usual media-scoped light/dark pair works and stays
	 * correct even if the OS scheme flips while the sheet is open. On a
	 * bottom-anchored attached sheet, the strip behind the bottom toolbar takes
	 * the panel's own color instead (via a fixed sentinel element), so the bar
	 * reads as part of the sheet, not the dimmed page. No-ops if no
	 * tag holds a parseable color, or on platforms that ignore theme-color.
	 * @default false
	 */
	themeColorDimming?: boolean;
	/**
	 * Fires on every frame the sheet travels: revealed px, 0-1 progress
	 * (against the first detent, same number `--scrollsheet-progress` uses),
	 * and `info` — per-detent progress plus the resolved travel range. `info`
	 * is reused and mutated in place every frame (this is the highest-
	 * frequency callback in the library); read it synchronously, don't store
	 * the reference. Keep this handler cheap — it runs on every travel frame.
	 */
	onTravel?: (revealedPx: number, progress: number, info: TravelInfo) => void;
	/**
	 * Which edge the sheet is anchored to, or `"center"` for a centered modal
	 * dialog: content-sized, consumer CSS owns width, zoom+fade instead of
	 * travel, no detents or drag. @default 'bottom'
	 */
	side?: Side | "center";
	/**
	 * Overrides the resolved presentation once the viewport reaches
	 * `desktopBreakpoint` — `side` stays the base presentation below it.
	 * Resolved via a `matchMedia` subscription: server render and the first
	 * client paint both resolve to `side` (never read from `window` during
	 * render — that's what would warn on hydration), the desktop check lands
	 * after mount. Crossing the breakpoint while the sheet is open
	 * re-presents instantly, no morph. Unset: `side` applies at every width,
	 * today's behavior exactly.
	 */
	desktopSide?: Side | "center";
	/**
	 * The min-width (px) `desktopSide` takes over at. Only meaningful paired
	 * with `desktopSide` — set alone, it warns once in dev and does nothing.
	 * @default 768
	 */
	desktopBreakpoint?: number;
	/**
	 * When false, the page behind stays fully interactive and scrollable — no
	 * backdrop, no focus trap, no inert-ing the rest of the page. Renders on a
	 * `<div popover="manual">` (top layer, non-blocking) where supported,
	 * falling back to a non-modal `<dialog>` (`.show()`) otherwise.
	 * @default true
	 */
	modal?: boolean;
	/**
	 * Applies an iOS-style card effect to the page element marked
	 * `data-scrollsheet-background`, driven by this sheet's own travel
	 * progress. `'scale'` scales/insets/rounds it; `'parallax'` only shifts it.
	 * No-ops if no element is marked.
	 *
	 * Left unset, a full-height bottom sheet in the mobile presentation gets
	 * `'scale'` — that is how the platform presents a sheet that covers the
	 * screen. Desktop drawers dock beside the page and never move it, and a
	 * detached (floating-card) sheet never claims the full screen, so neither
	 * defaults on. `'none'` opts out anywhere.
	 */
	backgroundEffect?: "scale" | "parallax" | "none";
	/**
	 * Explicit target for backgroundEffect, instead of the default document-wide
	 * `[data-scrollsheet-background]` query. Pass the same ref you'd otherwise
	 * mark with the attribute. Skips the ownership check the implicit default
	 * applies (an explicit ref is unambiguous about which page element it
	 * means) — matches how an explicit `backgroundEffect` prop today already
	 * bypasses the implicit default's full-height/opener-containment check.
	 */
	backgroundRef?: React$1.RefObject<HTMLElement | null>;
	/**
	 * Inner-content-overflow scrollbar style, for the panel's own scroll at
	 * max detent (or any content taller than the panel). `'overlay'`: a thin
	 * auto-hiding thumb (iOS/macOS-style). `'hidden'`: no thumb, no native
	 * scrollbar either. `'native'`: let the browser draw
	 * its own.
	 * @default 'overlay'
	 */
	scrollbar?: "overlay" | "hidden" | "native";
	/**
	 * Scoped to exactly two things: the backdrop's opacity and
	 * `themeColorDimming`. Both stay fully transparent/undimmed while the
	 * sheet is at or below this detent's resolved height, then interpolate
	 * from there up to the next detent above it (or the tallest detent, if
	 * this is already the tallest). Unset (default): dims across the full
	 * range from closed to the first detent, today's behavior. Does *not*
	 * affect `onTravel`'s progress argument, `--scrollsheet-progress`,
	 * stacking recede, or `backgroundEffect` — those all track the sheet's
	 * full-range travel 1:1 regardless of this prop.
	 */
	largestUndimmedDetent?: DetentSpec;
	/**
	 * Drag sessions (mouse, and touch on non-modal sheets) only start from
	 * `<Sheet.Handle>` — a pointerdown elsewhere on the panel no-ops. Modal
	 * touch (native scroll drives the gesture) is restricted via
	 * `touch-action` instead, except at the tallest detent, where the panel's
	 * own content scroll still needs it.
	 * @default false
	 */
	handleOnly?: boolean;
	/**
	 * No drag sessions at all, handle included — detent changes are
	 * programmatic (`activeDetent`, `actionsRef`) or click/keyboard
	 * (`<Sheet.Handle>`) only. Esc and backdrop dismissal are unaffected.
	 * @default false
	 */
	disableDrag?: boolean;
	/**
	 * A release never skips over an intermediate detent — the resolved target
	 * is clamped to the immediate neighbor of the detent the gesture started
	 * from (or, for a native-scroll settle, the last settled detent).
	 * @default false
	 */
	sequentialDetents?: boolean;
	/**
	 * How a fast release picks its detent. `'project'` carries the velocity
	 * forward, which can cross several detents. `'step'` lands on the next detent
	 * past the release point. A slow release settles on the nearest detent either
	 * way.
	 * @default 'project'
	 */
	flick?: "step" | "project";
	/**
	 * Fraction (0-1) of the first detent below which a release dismisses the
	 * sheet, replacing the built-in half-of-first-detent rule.
	 * @default 0.5
	 */
	closeThreshold?: number;
	/**
	 * Wind back scroll excursions nobody performed — a single scroll event
	 * that teleports the track with no recent input on the dialog (test
	 * tooling's scrollIntoViewIfNeeded, browser find-in-page, focus scrolls,
	 * extensions) — instead of letting them dismiss the sheet or change its
	 * detent. Disable only if your integration legitimately jump-scrolls the
	 * track programmatically outside the sheet's own APIs.
	 *
	 * Covers sheets resting taller than the 120px jump floor; compact sheets
	 * below it are exempt by design — their closed-stop hop is
	 * indistinguishable from a screen reader's single-jump dismiss.
	 * @default true
	 */
	phantomScrollGuard?: boolean;
	/**
	 * Bottom sheets only. When the software keyboard opens with a text field
	 * focused inside the sheet, promote to the tallest detent so the field
	 * has the whole remaining viewport to scroll within — a short peek detent
	 * can't show a field the keyboard would otherwise cover. Restores the
	 * previous detent on blur unless something else (a drag, a controlled
	 * change) moved the sheet in between. Gated on the keyboard actually
	 * appearing (a nonzero measured inset), never on focus alone, so a
	 * desktop click into an input doesn't expand anything. Promotion goes
	 * through the same `setActiveDetent` path a controlled change uses — a
	 * controlled sheet must apply `onActiveDetentChange` back to
	 * `activeDetent` or this prop has no visible effect.
	 * @default false
	 */
	keyboardExpands?: boolean;
	/**
	 * Plays every sheet animation this many times faster: the open/close
	 * spring, programmatic detent travel (Handle, `snapTo`, controlled
	 * `activeDetent`), the content-height morph, and the backdrop/recede/
	 * `backgroundEffect` transitions. `2` halves every duration, `0.5`
	 * doubles it. The spring keeps its shape (same damping ratio, no added
	 * overshoot); only its clock changes. Finger-driven travel is unaffected,
	 * and `prefers-reduced-motion` still wins. Non-finite or non-positive
	 * values fall back to 1.
	 * @default 1
	 */
	animationSpeed?: number;
	/**
	 * Fires once a drag session resolves, with the real pointer event (the
	 * `buttons===0` recovery path may pass the triggering `pointermove`
	 * instead of a `pointerup`) and whether the sheet is staying open —
	 * `false` only when the release resolved to a dismiss.
	 */
	onRelease?: (event: PointerEvent, willRemainOpen: boolean) => void;
}
export declare function Root({ children, open: openProp, defaultOpen, onOpenChange, onOpenChangeComplete, actionsRef, detents, activeDetent: activeDetentProp, onActiveDetentChange, dismissible, escapeDismissible, backdropDismissible, nonce, themeColorDimming, onTravel, side, desktopSide, desktopBreakpoint: desktopBreakpointProp, modal, backgroundEffect, backgroundRef, scrollbar, largestUndimmedDetent, handleOnly, disableDrag, sequentialDetents, flick, closeThreshold, phantomScrollGuard, keyboardExpands, animationSpeed: animationSpeedProp, onRelease, }: SheetRootProps): React$1.JSX.Element;
export interface SheetTriggerProps extends React$1.ComponentProps<"button"> {
	/**
	 * Render the child element instead of a `<button>`, merging the trigger's
	 * props (aria, onClick) into it — for custom button components or links.
	 */
	asChild?: boolean;
}
export declare const Trigger: React$1.ForwardRefExoticComponent<Omit<SheetTriggerProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
export interface SheetContentProps extends React$1.ComponentProps<"div"> {
	/** Accessible name when no <Sheet.Title> is rendered. */
	"aria-label"?: string;
	/**
	 * Stretches [data-scrollsheet-body] to fill the panel (flex column, the
	 * body itself flex:1/min-height:0) instead of sizing to its natural content
	 * height. Promotes the docs "Full-height content" recipe into the library —
	 * write your own inner-scroll child (flex:1, overflow-y:auto) with no CSS
	 * of your own required on the wrapper.
	 * @default false
	 */
	fill?: boolean;
	/**
	 * Render the child element instead of scrollsheet's own panel `<div>`,
	 * merging the panel's props (role, tabIndex, ref, `data-scrollsheet-*`)
	 * into it — matches Radix `Dialog.Content asChild`: the child replaces the
	 * panel outright rather than nesting inside it. The child must be a single
	 * non-Fragment element; whatever it was given as its own children is
	 * hoisted into the body wrapper below (detent measurement and stacking
	 * still need a real DOM descendant there regardless of which element ends
	 * up as the panel).
	 * If `children` isn't a single non-Fragment element (missing, a string,
	 * multiple elements, a `<>...</>` Fragment…), `asChild` is ignored for
	 * that render — the default panel `<div>` is used instead, with a
	 * one-time dev warning.
	 * @default false
	 */
	asChild?: boolean;
}
export declare const Content: React$1.ForwardRefExoticComponent<Omit<SheetContentProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
export interface SheetTitleProps extends React$1.ComponentProps<"h2"> {
	/** Render the child element instead of an `<h2>`, merging props into it. */
	asChild?: boolean;
}
export declare const Title: React$1.ForwardRefExoticComponent<Omit<SheetTitleProps, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
export interface SheetDescriptionProps extends React$1.ComponentProps<"p"> {
	/** Render the child element instead of a `<p>`, merging props into it. */
	asChild?: boolean;
}
export declare const Description: React$1.ForwardRefExoticComponent<Omit<SheetDescriptionProps, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
export interface SheetFooterProps extends React$1.ComponentProps<"div"> {
	/** Render the child element instead of a `<div>`, merging props into it. */
	asChild?: boolean;
}
/**
 * Stays at the sheet's visible bottom edge at every detent, above the keyboard,
 * and absorbs the home-indicator inset so its background runs under it.
 * Render it as a direct child of `Sheet.Content`, or inside a wrapper with
 * `display: contents` (a `<form>`, say).
 */
export declare const Footer: React$1.ForwardRefExoticComponent<Omit<SheetFooterProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
export interface SheetCloseProps extends React$1.ComponentProps<"button"> {
	/** Render the child element instead of a `<button>`, merging props into it. */
	asChild?: boolean;
}
export declare const Close: React$1.ForwardRefExoticComponent<Omit<SheetCloseProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
/**
 * Radix's own `Dialog.Root` props (`open`/`defaultOpen`/`onOpenChange`/
 * `modal`) map straight onto `Sheet.Root` — there's nothing left over to
 * strip or warn about. The Pick below adds scrollsheet-native props that
 * have no Radix counterpart at all, forwarded untranslated (the beta.3
 * `DrawerRootProps` passthrough precedent, src/drawer/index.tsx's Root):
 * `actionsRef` is scrollsheet's imperative open()/close()/snapTo() escape
 * hatch (`snapTo` is inert here — center mode has no detents to snap to);
 * `backdropDismissible`/`escapeDismissible` are the direct replacement for
 * Radix's `onPointerDownOutside`/`onInteractOutside`/`onEscapeKeyDown`
 * preventDefault idiom — see Content's doc comment for the exact recipe;
 * `onOpenChangeComplete` fires once the open/close *transition* itself
 * finishes, not just the state flip — Radix has no built-in equivalent.
 */
export interface DialogRootProps extends Pick<SheetRootProps, "actionsRef" | "animationSpeed" | "backdropDismissible" | "escapeDismissible" | "nonce" | "onOpenChangeComplete"> {
	children?: React$1.ReactNode;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	/**
	 * Maps to scrollsheet `modal` — `false` renders non-modal (the page stays
	 * interactive: no backdrop block, no focus trap). Matches Radix's own
	 * default.
	 * @default true
	 */
	modal?: boolean;
}
declare function Root$1({ children, open, defaultOpen, onOpenChange, modal, actionsRef, backdropDismissible, escapeDismissible, onOpenChangeComplete, animationSpeed, nonce, }: DialogRootProps): React$1.JSX.Element;
export interface DialogPortalProps {
	children?: React$1.ReactNode;
	/** Ignored — scrollsheet's `<dialog>` always renders into the browser's top layer. */
	container?: HTMLElement | null;
}
declare function Portal(props: DialogPortalProps): React$1.JSX.Element;
export type DialogOverlayProps = React$1.ComponentProps<"div">;
declare function Overlay(_props: DialogOverlayProps): null;
export interface DialogContentProps extends SheetContentProps {
	onPointerDownOutside?: (event: CustomEvent) => void;
	onInteractOutside?: (event: CustomEvent) => void;
	onEscapeKeyDown?: (event: KeyboardEvent) => void;
	onOpenAutoFocus?: (event: Event) => void;
	onCloseAutoFocus?: (event: Event) => void;
	onFocusOutside?: (event: CustomEvent) => void;
	forceMount?: boolean;
}
/** Namespace-style access matching Radix's `<Dialog.Root>…</Dialog.Root>` shape. */
export declare const Dialog: {
	Root: typeof Root$1;
	Trigger: React$1.ForwardRefExoticComponent<Omit<SheetTriggerProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Portal: typeof Portal;
	Overlay: typeof Overlay;
	Content: React$1.ForwardRefExoticComponent<Omit<DialogContentProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
	Close: React$1.ForwardRefExoticComponent<Omit<SheetCloseProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Title: React$1.ForwardRefExoticComponent<Omit<SheetTitleProps, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
	Description: React$1.ForwardRefExoticComponent<Omit<SheetDescriptionProps, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
};
export interface SheetHandleProps extends React$1.ComponentProps<"button"> {
	/** Render the child element instead of a `<button>`, merging props into it. */
	asChild?: boolean;
	/**
	 * Where the pill sits. `'inside'` (default) flows at the top of the
	 * sheet's content. `'floating'` overlays the content — absolutely
	 * positioned over the panel's top edge, for full-bleed content (maps,
	 * photos) a flow pill would push down. `'outside'` floats in the backdrop
	 * above the sheet's top edge (bottom sheets only; other sides render as
	 * `'inside'`) — it rides the canvas layer outside the panel's clip and
	 * drags, clicks, and keys exactly like the others.
	 * @default 'inside'
	 */
	variant?: "inside" | "floating" | "outside";
}
/**
 * The grabber pill. Click cycles detents; ArrowUp/ArrowDown (or Left/Right
 * for side sheets) move between them, Home/End jump to the first/last — so
 * multi-detent sheets are fully keyboard-operable. With two or more detents
 * it exposes itself as a slider (role, value min/max/now, value text) so
 * screen readers announce the current stop, not just "button".
 *
 * The handle is optional. It's purely a click/keyboard affordance layered on
 * top of the drag engine, which listens on the whole panel, not the handle —
 * omit `<Sheet.Handle>` and the whole panel still drags and dismisses, in
 * every mode (modal and non-modal) and every side (bottom/top/left/right).
 * There's no boolean prop for this; omission is the API.
 */
export declare const Handle: React$1.ForwardRefExoticComponent<Omit<SheetHandleProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
/** vaul's snap point shape: a 0–1 fraction, an absolute `'###px'` string, or `'fit-content'`. */
export type VaulSnapPoint = number | string;
/**
 * vaul's own props, translated — plus (via the Pick) the scrollsheet-native
 * props that have no vaul counterpart and forward to `Sheet.Root`
 * untranslated: `backdropDismissible` (the escape hatch vaul served with the
 * Radix onPointerDownOutside/onInteractOutside preventDefault idiom),
 * `escapeDismissible` (same for onEscapeKeyDown), `flick`, `keyboardExpands`,
 * `onTravel` (the live counterpart of vaul's ignored `onDrag`), `scrollbar`,
 * `animationSpeed`, `nonce`, and `actionsRef`. Only props with no vaul name-collision are forwarded —
 * anything vaul also has (`closeThreshold`, `modal`, `dismissible`, …) keeps
 * its translated vaul semantics above.
 */
export interface DrawerRootProps extends Pick<SheetRootProps, "actionsRef" | "animationSpeed" | "backdropDismissible" | "escapeDismissible" | "keyboardExpands" | "flick" | "nonce" | "onTravel" | "scrollbar"> {
	children?: React$1.ReactNode;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	/**
	 * Fires whenever the drawer closes — every dismiss path (swipe past
	 * threshold, Esc, backdrop tap, imperative `close()`) funnels through the
	 * same `onOpenChange` wiring this is layered on top of, matching real
	 * vaul's `closeDrawer()`, which calls `onClose` on every one of those
	 * paths too.
	 */
	onClose?: () => void;
	/** @default true */
	dismissible?: boolean;
	/** Fractions (0–1), `'###px'` strings, or `'fit-content'` — translated to scrollsheet `detents`. */
	snapPoints?: readonly VaulSnapPoint[];
	/** Optionally-controlled active snap point; `null` means "no explicit snap point". */
	activeSnapPoint?: VaulSnapPoint | null;
	setActiveSnapPoint?: (snapPoint: VaulSnapPoint | null) => void;
	/** Fires when the open/close transition actually completes — wired to `onOpenChangeComplete`, exact rather than vaul's timer. */
	onAnimationEnd?: (open: boolean) => void;
	/** Ignored — the native `<dialog>` manages focus itself. */
	autoFocus?: boolean;
	/** Ignored — nesting is automatic: a `<Drawer.Content>` rendered inside another registers itself. */
	nested?: boolean;
	/** Maps to scrollsheet `side` — all four edges. */
	direction?: "top" | "bottom" | "left" | "right";
	/** Maps to scrollsheet `modal` — `false` renders non-modal (Popover top layer, page stays interactive). */
	modal?: boolean;
	/**
	 * Maps to `backgroundEffect="scale"`; vaul's own `[data-vaul-drawer-wrapper]`
	 * is picked up as the target. Left false (vaul's default), this maps to
	 * `'none'`, not unset — vaul never scales the page unless asked, so the
	 * scrollsheet default for full-height sheets must not leak in here.
	 */
	shouldScaleBackground?: boolean;
	/**
	 * Maps to scrollsheet `closeThreshold` — but only when `snapPoints` is
	 * unset. In real vaul, `closeThreshold` is dead code once `snapPoints`
	 * exist (its `onRelease` returns through the snap-points branch before
	 * ever reading it); this compat layer matches that rather than giving the
	 * prop unconditional live effect. Passing both together warns once in dev
	 * — use the native `Sheet.Root closeThreshold` directly if you want it to
	 * combine with detents.
	 *
	 * Omitted (with `snapPoints` unset) resolves to vaul's own default of
	 * `0.25` (`CLOSE_THRESHOLD` in vaul's `src/constants.ts`) — not
	 * scrollsheet's own `0.5` default, which is twice the drag distance.
	 */
	closeThreshold?: number;
	/**
	 * Maps to `largestUndimmedDetent`, resolved against `snapPoints` at this
	 * index. Omitted (with `snapPoints` set) defaults to `snapPoints.length -
	 * 1` — vaul's own default, meaning no dim until the topmost snap point —
	 * not "dim across the full range" (scrollsheet's own default when
	 * `largestUndimmedDetent` is never touched at all).
	 */
	fadeFromIndex?: number;
	/** Maps to `sequentialDetents`. */
	snapToSequentialPoint?: boolean;
	/** Maps to `handleOnly` directly. */
	handleOnly?: boolean;
	/**
	 * Maps to `onRelease`. Typed as vaul's own `React.PointerEvent<HTMLDivElement>`
	 * (rather than scrollsheet's wider native-`PointerEvent` type) so a
	 * handler already typed against vaul's declaration still assigns cleanly —
	 * see the internal cast in `Root` for why this is safe at runtime.
	 */
	onRelease?: (event: React$1.PointerEvent<HTMLDivElement>, open: boolean) => void;
	setBackgroundColorOnScale?: boolean;
	noBodyStyles?: boolean;
	disablePreventScroll?: boolean;
	preventScrollRestoration?: boolean;
	repositionInputs?: boolean;
	scrollLockTimeout?: number;
	onDrag?: (event: React$1.PointerEvent, percentageDragged: number) => void;
	container?: HTMLElement | null;
	/**
	 * Ignored — real vaul's `fixed` swaps its own keyboard-avoidance strategy
	 * (resize instead of translate); scrollsheet's `useKeyboardViewport` has
	 * no equivalent toggle.
	 */
	fixed?: boolean;
}
declare function Root$2(props: DrawerRootProps): React$1.JSX.Element;
export type DrawerNestedRootProps = DrawerRootProps;
export interface DrawerPortalProps {
	children?: React$1.ReactNode;
	/** Ignored — the native `<dialog>` always renders into the browser's top layer. */
	container?: HTMLElement | null;
}
declare function Portal$1(props: DrawerPortalProps): React$1.JSX.Element;
export type DrawerOverlayProps = React$1.ComponentProps<"div">;
declare function Overlay$1(_props: DrawerOverlayProps): null;
export interface DrawerContentProps extends SheetContentProps {
	onPointerDownOutside?: (event: CustomEvent) => void;
	onOpenAutoFocus?: (event: Event) => void;
	onEscapeKeyDown?: (event: KeyboardEvent) => void;
	onCloseAutoFocus?: (event: Event) => void;
	onInteractOutside?: (event: CustomEvent) => void;
	onFocusOutside?: (event: CustomEvent) => void;
	forceMount?: boolean;
}
export interface DrawerHandleProps extends SheetHandleProps {
	/**
	 * Suppresses the click-to-cycle-detents behavior — the handle still
	 * renders, drags, and is keyboard-operable as usual, but a click no
	 * longer advances to the next detent. Mirrors real vaul's own
	 * `preventCycle`, which guards the same click path (vaul's handle has no
	 * keyboard cycling to suppress).
	 */
	preventCycle?: boolean;
}
/** Namespace-style access matching vaul's `<Drawer.Root>…</Drawer.Root>` shape. */
export declare const Drawer: {
	Root: typeof Root$2;
	NestedRoot: typeof Root$2;
	Trigger: React$1.ForwardRefExoticComponent<Omit<SheetTriggerProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Portal: typeof Portal$1;
	Overlay: typeof Overlay$1;
	Content: React$1.ForwardRefExoticComponent<Omit<DrawerContentProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
	Close: React$1.ForwardRefExoticComponent<Omit<SheetCloseProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Title: React$1.ForwardRefExoticComponent<Omit<SheetTitleProps, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
	Description: React$1.ForwardRefExoticComponent<Omit<SheetDescriptionProps, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
	Handle: React$1.ForwardRefExoticComponent<Omit<DrawerHandleProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Footer: React$1.ForwardRefExoticComponent<Omit<SheetFooterProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
};
/**
 * Spring physics → CSS `linear()` easing.
 *
 * Simulates a damped spring and samples it into a `linear()` timing function,
 * so transitions get real spring motion with zero JS on the animation path.
 * The output runs on the compositor; the simulation runs once (and is cached).
 *
 * The per-regime closed-form solutions in `createSpringSolver` are adapted from
 * motion-dom's spring generator (MIT license) —
 * https://github.com/motiondivision/motion, packages/motion-dom/src/animation/generators/spring.ts —
 * re-derived for this library's fixed 0 → 1 progress convention instead of motion's
 * generic origin/target pair.
 */
export interface SpringConfig {
	/** Stiffness (N/m). Higher = snappier. */
	stiffness?: number;
	/** Damping coefficient. Higher = less oscillation. */
	damping?: number;
	/** Mass. Higher = more inertia. */
	mass?: number;
	/** Initial velocity in units of total-distance per second (from a gesture handoff). */
	velocity?: number;
	/** Rest threshold as a fraction of distance. */
	restDelta?: number;
}
export interface SpringCurve {
	/** CSS timing function: `linear(0, 0.29 4.3%, …, 1)` */
	easing: string;
	/** Duration in ms that pairs with the easing. */
	durationMs: number;
}
/**
 * Simulate the spring in closed form, then sample down to `linear()` keypoints.
 * Throws if the config cannot settle inside the search horizon (for example
 * damping 0) instead of silently truncating the curve.
 */
export declare function spring(config?: SpringConfig): SpringCurve;
/**
 * Injects scrollsheet's core stylesheet into a shadow root via
 * adoptedStyleSheets instead of the default document.head <style> tag —
 * call once per shadow root, before any Sheet.Content inside it opens.
 * Falls back silently to a <style> element appended to the shadow root
 * itself on engines without constructable stylesheets (Safari <16.4);
 * `injectStyles`'s own document.head path is unaffected either way.
 *
 * `nonce` only applies on that fallback path: it sets the injected
 * `<style>` element's `nonce` attribute so a CSP `style-src` policy with
 * `'nonce-...'` allows it. The `adoptedStyleSheets` path constructs a
 * `CSSStyleSheet` and adopts it directly — it is never parsed as an inline
 * style element, so CSP has no inline-style check to gate there and `nonce`
 * is accepted (for a stable signature across both paths) but unused.
 */
export declare function injectStylesInto(root: ShadowRoot, nonce?: string): void;
/** Drives the row's icon/role and the `data-type` attribute the stylesheet reads. */
export type ToastType = "default" | "success" | "error" | "warning" | "info" | "loading";
/**
 * The six-value position union (matches real Sonner's own set). Every value
 * routes for real at this layer (see `selectPositionToasts` below) — how
 * many of the six a given `<Toaster>` actually renders is that component's
 * own call, not something this module gates.
 */
export type ToastPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
/** Compat alias for the pre-neutral-naming name — new code should use `ToastPosition`. */
export type SonnerPosition = ToastPosition;
type SwipeDirection = "top" | "right" | "bottom" | "left";
export interface ToastAction {
	label: React$1.ReactNode;
	onClick: (event: React$1.MouseEvent<HTMLButtonElement>) => void;
}
/** Per-slot extra class names, mirrors real Sonner's own `ToastClassnames` field-for-field. */
export interface ToastClassnames {
	toast?: string;
	title?: string;
	description?: string;
	loader?: string;
	closeButton?: string;
	cancelButton?: string;
	actionButton?: string;
	success?: string;
	error?: string;
	info?: string;
	warning?: string;
	loading?: string;
	default?: string;
	content?: string;
	icon?: string;
}
/** Per-type icon overrides, mirrors real Sonner's own `ToastIcons`. */
export interface ToastIcons {
	success?: React$1.ReactNode;
	info?: React$1.ReactNode;
	warning?: React$1.ReactNode;
	error?: React$1.ReactNode;
	loading?: React$1.ReactNode;
	close?: React$1.ReactNode;
}
/** The `data` argument to `toast()` / `.success()` / etc — mirrors Sonner's own `ExternalToast`. */
export interface ToastData {
	/** Update-in-place: reusing an id already in the queue merges onto that entry instead of pushing a new one. */
	id?: number | string;
	description?: React$1.ReactNode;
	/** Milliseconds before auto-dismiss, or `Infinity` to disable it. @default 4000 (Toaster's own `duration`, or `toastOptions.duration`) */
	duration?: number;
	/** @default true */
	dismissible?: boolean;
	icon?: React$1.ReactNode;
	action?: ToastAction;
	cancel?: ToastAction;
	className?: string;
	classNames?: ToastClassnames;
	onDismiss?: (toast: ToastRecord) => void;
	onAutoClose?: (toast: ToastRecord) => void;
	/** Routes this toast to the `<Toaster toasterId>` with the matching id instead of the default, un-keyed toaster. */
	toasterId?: string;
	/** Which position's `<ol>` group this toast renders in — omitted routes to the owning `<Toaster>`'s own `position` prop instead (see `selectPositionToasts`). Valid regardless of which positions that Toaster actually renders. */
	position?: ToastPosition;
	/** Rendered as `data-testid` on the row — mirrors real Sonner's own `testId`. */
	testId?: string;
	/** Overrides the close button's accessible name for this toast only. @default "Close toast" (or the Toaster's own `toastOptions.closeButtonAriaLabel`) */
	closeButtonAriaLabel?: string;
	/**
	 * Inline styles for this toast's row element, merged over the row's own
	 * stacking variables and `toastOptions.style` (last wins, so `top`,
	 * `zIndex`, or any `--scrollsheet-toast-*` variable can be overridden
	 * per-toast) — mirrors real Sonner's own `ExternalToast.style`.
	 */
	style?: React$1.CSSProperties;
}
/** A live queue entry — what `useSonner()` and each row render from. */
export interface ToastRecord extends ToastData {
	id: number | string;
	type: ToastType;
	title?: React$1.ReactNode;
	/** Set by `toast.custom()` — its presence means "render this node verbatim, skip the card chrome" (see ToastRow). */
	jsx?: React$1.ReactNode;
	createdAt: number;
}
type ToastPromiseExtendedResult = Omit<ToastData, "id"> & {
	message?: React$1.ReactNode;
};
export interface ToastPromiseData<T> extends Omit<ToastData, "id" | "description"> {
	id?: number | string;
	loading?: React$1.ReactNode;
	success?: React$1.ReactNode | ((data: T) => React$1.ReactNode | ToastPromiseExtendedResult | Promise<React$1.ReactNode | ToastPromiseExtendedResult>);
	error?: React$1.ReactNode | ((error: unknown) => React$1.ReactNode | ToastPromiseExtendedResult | Promise<React$1.ReactNode | ToastPromiseExtendedResult>);
	/**
	 * A static value carries through to the settled toast unchanged; a
	 * function is called with the settle value (the resolved data, or the
	 * error/HTTP-status string on the error branches) — matches real Sonner's
	 * own per-branch description resolution (it never wipes a static one).
	 */
	description?: React$1.ReactNode | ((value: unknown) => React$1.ReactNode | Promise<React$1.ReactNode>);
	finally?: () => void;
}
type ToastFn = ((message: React$1.ReactNode, data?: ToastData) => number | string) & {
	success: (message: React$1.ReactNode, data?: ToastData) => number | string;
	error: (message: React$1.ReactNode, data?: ToastData) => number | string;
	info: (message: React$1.ReactNode, data?: ToastData) => number | string;
	warning: (message: React$1.ReactNode, data?: ToastData) => number | string;
	loading: (message: React$1.ReactNode, data?: ToastData) => number | string;
	/** Alias for the base call, with no type — matches real Sonner's `toast.message()`. */
	message: (message: React$1.ReactNode, data?: ToastData) => number | string;
	/**
	 * `jsx` is a render function receiving the resolved id (matching real
	 * Sonner), so a custom toast can call `toast.dismiss(id)` on itself. The
	 * resulting node is stored on the record's `jsx` field, which ToastRow
	 * renders verbatim, skipping the card chrome (icon/title/description)
	 * entirely.
	 */
	custom: (jsx: (id: number | string) => React$1.ReactNode, data?: ToastData) => number | string;
	promise: <T>(promiseOrFn: Promise<T> | (() => Promise<T>), data: ToastPromiseData<T>) => (number | string) & {
		unwrap: () => Promise<T>;
	};
	dismiss: (id?: number | string) => number | string | undefined;
	/** Every live (not yet dismissed) toast across every toaster — mirrors real Sonner's own `toast.getToasts()`. */
	getToasts: () => readonly ToastRecord[];
	/** Every toast ever created, oldest-first, capped at 100 — mirrors real Sonner's own `toast.getHistory()`. */
	getHistory: () => readonly ToastRecord[];
};
export declare const toast: ToastFn;
/**
 * Subscribes to the same store `toast()` writes to. Real Sonner's own
 * `useSonner()` takes no arguments and has no visible per-toaster filtering
 * in its public surface — matched here unfiltered, across every toaster.
 * Not verified byte-for-byte against Sonner's source; matches its observed
 * behavior.
 */
export declare function useSonner(): {
	toasts: ToastRecord[];
};
/** Neutral-named alias for `useSonner` — same implementation, the name fresh docs teach. */
export declare const useToasts: typeof useSonner;
export interface ToasterProps {
	/** Routes this Toaster to only the toasts created with a matching `toasterId` — omitted (the common case) renders the default, un-keyed queue. */
	id?: string;
	/** @deprecated Use `id` instead — matches real Sonner's own `Toaster` prop name. */
	toasterId?: string;
	/** Which corner (or edge-center) this Toaster's own default `<ol>` renders in. All six positions are real. @default 'bottom-right' */
	position?: ToastPosition;
	/**
	 * v1 always renders the static light card real Sonner ships by default.
	 * 'dark'/'system' aren't implemented yet (a v1.1 follow-up) and warn once
	 * rather than silently no-op — forcing a real visual mismatch would be
	 * worse than an honest warning.
	 */
	theme?: "light" | "dark" | "system";
	/** Not implemented yet (v1.1) — warns once if set. */
	richColors?: boolean;
	/** Force the row list open (instead of the collapsed front-card-plus-ghosts) even without hover/focus. */
	expand?: boolean;
	/**
	 * Maximum toasts visible (interactive, full opacity) at once per position
	 * group. Beyond this, older toasts become hidden — `data-visible="false"`,
	 * still a real DOM node, still timing — rather than evicted; nothing is
	 * ever dismissed by overflow, and `dismissible: false` earns no special
	 * protection (it overflows into hidden exactly like any other toast).
	 * @default 3 (matches real Sonner's own visibleToasts default)
	 */
	visibleToasts?: number;
	/** @default false */
	closeButton?: boolean;
	/** Milliseconds before auto-dismiss; a per-toast `duration` wins over this. @default 4000 */
	duration?: number;
	/** Gap between stacked rows, px. @default 14 */
	gap?: number;
	/** Distance from the viewport edge, px (or any CSS length). @default 24 (16 at the <600px full-bleed breakpoint) */
	offset?: number | string;
	/**
	 * Which edge(s) each toast may be swiped away from, overriding the
	 * per-position default (a corner position allows both its own y and x
	 * edges; a *-center position only its own y edge). One setting for the
	 * whole Toaster, applied uniformly to every position group it renders —
	 * matches real Sonner's own single Toaster-wide `swipeDirections` prop
	 * (it has no per-toast override).
	 */
	swipeDirections?: readonly SwipeDirection[];
	/** Defaults merged underneath each individual `toast()` call's own options. */
	toastOptions?: Omit<ToastData, "id" | "toasterId">;
	/** Per-type icon overrides; a per-toast `icon` always wins over these. */
	icons?: ToastIcons;
	className?: string;
	style?: React$1.CSSProperties;
	/** Accessible name for the notifications region. @default "Notifications" */
	containerAriaLabel?: string;
	/**
	 * Global keyboard shortcut that expands the stack and moves focus into it
	 * — every field must be truthy on the event (a modifier like `altKey`, or
	 * a `KeyboardEvent.code` match), same contract as real Sonner's own
	 * `hotkey` prop. Escape while focus is inside the region collapses it
	 * back. Pass `[]` to disable.
	 * @default ['altKey', 'KeyT']
	 */
	hotkey?: readonly string[];
	/** CSP nonce for the injected style tag. */
	nonce?: string;
	/**
	 * True (the default) mirrors every neutral class and attribute with its
	 * sonner-dialect twin (`.sonner-toast`, `data-sonner-*`) so CSS written
	 * against real Sonner keeps matching. Set false on a fresh integration
	 * with no Sonner legacy: rows render the `.scrollsheet-toast` names only.
	 * @default true
	 */
	sonnerCompat?: boolean;
}
declare function ToasterShell({ id, toasterId, position, theme, richColors, expand: forceExpand, visibleToasts: visibleToastsProp, closeButton, duration: durationProp, gap, offset, swipeDirections, toastOptions, icons, className, style, containerAriaLabel, hotkey, nonce, sonnerCompat, }: ToasterProps): React$1.ReactPortal | null;
/**
 * Injects the toast stylesheet into a shadow root via adoptedStyleSheets
 * instead of document.head — mirrors src/internal/styles.ts's
 * injectStylesInto. Call once per shadow root that hosts a <Toaster>,
 * before it first renders. A sibling export rather than folding into
 * injectStylesInto: the toast layer is its own chunk (dist/toast/index.mjs) that
 * never loads for a core-only consumer, so its shadow-root injector has to
 * be reachable without pulling core's own chunk (and vice versa) — one
 * shared call would break that tree-shaking boundary.
 *
 * Falls back silently to a <style> element appended to the shadow root
 * itself on engines without constructable stylesheets (Safari <16.4).
 * `nonce` only applies on that fallback path: it sets the injected
 * `<style>` element's `nonce` attribute so a CSP `style-src` policy with
 * `'nonce-...'` allows it. The `adoptedStyleSheets` path constructs a
 * `CSSStyleSheet` and adopts it directly — it is never parsed as an inline
 * style element, so CSP has no inline-style check to gate there and `nonce`
 * is accepted (for a stable signature across both paths) but unused.
 */
export declare function injectToastStylesInto(root: ShadowRoot, nonce?: string): void;
/**
 * Whether this browser runs the full gesture experience — wraps the same
 * `<dialog>` feature check Content uses internally (~97% global; missing on
 * Opera Mini, some old in-app WebViews, iOS ≤15.3).
 *
 * `false` does NOT mean the sheet is unusable: it degrades to a plain
 * fixed-position modal (backdrop, tap-to-close, Escape, focus round-trip)
 * with no detents, drag, or animation. Check this only if you want to swap
 * in a different UI for that ~3% — you no longer have to.
 */
export declare function isSupported(): boolean;
/** Namespace-style access: `<Sheet.Root>…</Sheet.Root>` */
export declare const Sheet: {
	Root: typeof Root;
	Trigger: import("react").ForwardRefExoticComponent<Omit<SheetTriggerProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
	Content: import("react").ForwardRefExoticComponent<Omit<SheetContentProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
	Handle: import("react").ForwardRefExoticComponent<Omit<SheetHandleProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
	Title: import("react").ForwardRefExoticComponent<Omit<SheetTitleProps, "ref"> & import("react").RefAttributes<HTMLHeadingElement>>;
	Description: import("react").ForwardRefExoticComponent<Omit<SheetDescriptionProps, "ref"> & import("react").RefAttributes<HTMLParagraphElement>>;
	Close: import("react").ForwardRefExoticComponent<Omit<SheetCloseProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
	Footer: import("react").ForwardRefExoticComponent<Omit<SheetFooterProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
};

export {
	SheetCloseProps as DialogCloseProps,
	SheetCloseProps as DrawerCloseProps,
	SheetDescriptionProps as DialogDescriptionProps,
	SheetDescriptionProps as DrawerDescriptionProps,
	SheetFooterProps as DrawerFooterProps,
	SheetTitleProps as DialogTitleProps,
	SheetTitleProps as DrawerTitleProps,
	SheetTriggerProps as DialogTriggerProps,
	SheetTriggerProps as DrawerTriggerProps,
	ToasterShell as Toaster,
};

export {};
