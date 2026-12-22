import * as React$1 from 'react';

type DetentSpec = "full" | "medium" | "content" | number | `${number}px`;
type Side = "bottom" | "top" | "left" | "right";
interface TravelInfo {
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
interface SheetActions {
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
interface SheetRootProps {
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
interface SheetTriggerProps extends React$1.ComponentProps<"button"> {
	/**
	 * Render the child element instead of a `<button>`, merging the trigger's
	 * props (aria, onClick) into it — for custom button components or links.
	 */
	asChild?: boolean;
}
export declare const Trigger: React$1.ForwardRefExoticComponent<Omit<SheetTriggerProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
interface SheetContentProps extends React$1.ComponentProps<"div"> {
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
interface SheetTitleProps extends React$1.ComponentProps<"h2"> {
	/** Render the child element instead of an `<h2>`, merging props into it. */
	asChild?: boolean;
}
export declare const Title: React$1.ForwardRefExoticComponent<Omit<SheetTitleProps, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
interface SheetDescriptionProps extends React$1.ComponentProps<"p"> {
	/** Render the child element instead of a `<p>`, merging props into it. */
	asChild?: boolean;
}
export declare const Description: React$1.ForwardRefExoticComponent<Omit<SheetDescriptionProps, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
interface SheetFooterProps extends React$1.ComponentProps<"div"> {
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
interface SheetCloseProps extends React$1.ComponentProps<"button"> {
	/** Render the child element instead of a `<button>`, merging props into it. */
	asChild?: boolean;
}
interface SheetHandleProps extends React$1.ComponentProps<"button"> {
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
/** vaul's snap point shape: a 0–1 fraction, an absolute `'###px'` string, or `'fit-content'`. */
export type VaulSnapPoint = number | string;
/**
 * Resolves vaul's `fadeFromIndex` against `snapPoints` into a
 * `largestUndimmedDetent` spec, mirroring real vaul's own default (its
 * `src/index.tsx`: `fadeFromIndex = snapPoints && snapPoints.length - 1`) —
 * omitted with `snapPoints` set defaults to the *topmost* snap point index
 * (no dim until the last snap point), not "no undimmed range at all"
 * (scrollsheet's own default when `largestUndimmedDetent` is never touched).
 * No `snapPoints`, or an out-of-range explicit index, resolves to
 * `undefined` (today's full-dim-range behavior) — pulled out as its own pure
 * function so this index math is unit-testable independent of rendering.
 */
export declare function resolveFadeFromIndex(snapPoints: readonly VaulSnapPoint[] | undefined, fadeFromIndex: number | undefined): DetentSpec | undefined;
/**
 * Resolves vaul's `closeThreshold` against whether `snapPoints` is set,
 * CONVERTING between opposite conventions: vaul counts the fraction dragged
 * AWAY (its 0.25 default = dismiss after a quarter-height drag), scrollsheet
 * counts the fraction still VISIBLE (`isBelowCloseThreshold`: dismiss when
 * `revealed < firstDetent * closeThreshold`, so higher = easier). A raw
 * passthrough inverts the migrated feel — vaul's 0.25 became "drag 75% to
 * dismiss", harder than scrollsheet's own 0.5 default instead of easier —
 * so the mapping is `1 - value`, and an omitted prop resolves to vaul's own
 * `CLOSE_THRESHOLD` default of 0.25 (=> 0.75 here), never `Sheet.Root`'s
 * unrelated 0.5.
 * `snapPoints` set makes `closeThreshold` dead code in real vaul (its
 * `onRelease` returns through the snap-points branch before ever reading
 * it), matched here by always resolving to `undefined` in that case.
 * Pulled out as its own pure function, mirroring `resolveFadeFromIndex`,
 * so the conversion math is unit-testable independent of rendering.
 */
export declare function resolveCloseThreshold(snapPoints: readonly VaulSnapPoint[] | undefined, closeThreshold: number | undefined): number | undefined;
/**
 * Composes vaul's `onClose` on top of `onOpenChange`: `onClose` fires
 * whenever the transition target is `false`, then `onOpenChange` always
 * fires. Real vaul's `closeDrawer()` calls `onClose` from every dismiss
 * path (swipe past threshold, Esc, backdrop, imperative); scrollsheet's own
 * `onOpenChange` is already the single funnel every one of *its* dismiss
 * paths goes through (`useControllableState`'s `onChange`, which fires
 * exactly once per real open/false transition), so layering `onClose` on
 * top of that wiring reproduces "every dismiss path" without a second one.
 * Returns `undefined` when neither callback is given, matching the
 * conditional-wrapper convention `onRelease`'s cast uses below. Pulled out
 * as its own pure function so the composition is unit-testable without a
 * live DOM/click event.
 */
export declare function composeOpenChange(onOpenChange: ((open: boolean) => void) | undefined, onClose: (() => void) | undefined): ((open: boolean) => void) | undefined;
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
export declare function Root(props: DrawerRootProps): React$1.JSX.Element;
/**
 * Nested drawers just work: a `<Drawer.Content>` rendered inside another
 * `<Drawer.Content>` automatically registers with the parent's stacking
 * context (the parent recedes while the child is open), the way iOS stacks
 * sheets. `NestedRoot` is an alias of `Root` kept for drop-in compatibility
 * with vaul's API surface — there's nothing distinct for it to do.
 */
export declare const NestedRoot: typeof Root;
export type DrawerNestedRootProps = DrawerRootProps;
export interface DrawerPortalProps {
	children?: React$1.ReactNode;
	/** Ignored — the native `<dialog>` always renders into the browser's top layer. */
	container?: HTMLElement | null;
}
export declare function Portal(props: DrawerPortalProps): React$1.JSX.Element;
export type DrawerOverlayProps = React$1.ComponentProps<"div">;
/**
 * scrollsheet draws its own backdrop (`.scrollsheet-backdrop`, themeable via
 * the `--scrollsheet-backdrop` CSS variable) that tracks scroll progress, so
 * there's nothing for a separate overlay element to render. This accepts
 * vaul's `<Drawer.Overlay className .../>` so existing JSX doesn't crash —
 * restyle the backdrop through the CSS variable instead.
 */
export declare function Overlay(_props: DrawerOverlayProps): null;
/**
 * Whether translated `snapPoints` produced more than one distinct detent —
 * feeds Content's `data-vaul-snap-points` attribute. vaul's own
 * CSS-selector convention treats a single snap point the same as none
 * (scrollsheet's own single-detent default also resolves to `false` here).
 * Pulled out as its own pure function, mirroring `resolveFadeFromIndex` /
 * `resolveCloseThreshold`, so it's unit-testable independent of rendering
 * (`<Drawer.Content>`'s actual DOM output is behind a client-only mount
 * gate — see content.tsx — so SSR can't observe the attribute directly).
 */
export declare function hasMultipleSnapPoints(detents: readonly DetentSpec[]): boolean;
export interface DrawerContentProps extends SheetContentProps {
	onPointerDownOutside?: (event: CustomEvent) => void;
	onOpenAutoFocus?: (event: Event) => void;
	onEscapeKeyDown?: (event: KeyboardEvent) => void;
	onCloseAutoFocus?: (event: Event) => void;
	onInteractOutside?: (event: CustomEvent) => void;
	onFocusOutside?: (event: CustomEvent) => void;
	forceMount?: boolean;
}
export declare const Content: React$1.ForwardRefExoticComponent<Omit<DrawerContentProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
/**
 * Composes the click handler Handle passes to `SheetHandle`: the caller's
 * own `onClick` always fires first, then — when `preventCycle` is set —
 * `event.preventDefault()`, the same signal `SheetHandle`'s own
 * click-to-cycle logic already checks (`if (event.defaultPrevented) return`
 * in handle.tsx) to skip advancing to the next detent. Mirrors real vaul's
 * `preventCycle`, read inside its own `handleCycleSnapPoints` guard. Pulled
 * out as its own pure function so the composition is unit-testable without
 * a live DOM/click event.
 */
export declare function composeHandleClick(preventCycle: boolean | undefined, onClick: ((event: React$1.MouseEvent<HTMLButtonElement>) => void) | undefined): (event: React$1.MouseEvent<HTMLButtonElement>) => void;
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
export declare const Handle: React$1.ForwardRefExoticComponent<Omit<DrawerHandleProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
/**
 * Sheet.Close's self-closing form renders a styled ✕ default; vaul's own
 * `<Drawer.Close />` renders an empty unstyled button. A migrating user
 * must not get a surprise icon button from a version swap, so the compat
 * Close pins children to null (defined, so the styled-default branch never
 * arms) unless the caller passed some.
 */
declare const DrawerClose: React$1.ForwardRefExoticComponent<Omit<SheetCloseProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
/** Namespace-style access matching vaul's `<Drawer.Root>…</Drawer.Root>` shape. */
export declare const Drawer: {
	Root: typeof Root;
	NestedRoot: typeof Root;
	Trigger: React$1.ForwardRefExoticComponent<Omit<SheetTriggerProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Portal: typeof Portal;
	Overlay: typeof Overlay;
	Content: React$1.ForwardRefExoticComponent<Omit<DrawerContentProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
	Close: React$1.ForwardRefExoticComponent<Omit<SheetCloseProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Title: React$1.ForwardRefExoticComponent<Omit<SheetTitleProps, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
	Description: React$1.ForwardRefExoticComponent<Omit<SheetDescriptionProps, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
	Handle: React$1.ForwardRefExoticComponent<Omit<DrawerHandleProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Footer: React$1.ForwardRefExoticComponent<Omit<SheetFooterProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
};

export {
	DrawerClose as Close,
	SheetCloseProps as DrawerCloseProps,
	SheetDescriptionProps as DrawerDescriptionProps,
	SheetFooterProps as DrawerFooterProps,
	SheetTitleProps as DrawerTitleProps,
	SheetTriggerProps as DrawerTriggerProps,
};

export {};
