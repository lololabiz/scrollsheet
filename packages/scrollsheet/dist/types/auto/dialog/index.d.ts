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
interface SheetCloseProps extends React$1.ComponentProps<"button"> {
	/** Render the child element instead of a `<button>`, merging props into it. */
	asChild?: boolean;
}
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
export declare function Root({ children, open, defaultOpen, onOpenChange, modal, actionsRef, backdropDismissible, escapeDismissible, onOpenChangeComplete, animationSpeed, nonce, }: DialogRootProps): React$1.JSX.Element;
export interface DialogPortalProps {
	children?: React$1.ReactNode;
	/** Ignored — scrollsheet's `<dialog>` always renders into the browser's top layer. */
	container?: HTMLElement | null;
}
export declare function Portal(props: DialogPortalProps): React$1.JSX.Element;
export type DialogOverlayProps = React$1.ComponentProps<"div">;
/**
 * scrollsheet draws its own backdrop (`.scrollsheet-backdrop`, themeable via
 * the `--scrollsheet-backdrop` CSS variable) as part of the centered panel
 * itself, so there's nothing for a separate overlay element to render. This
 * accepts Radix's `<Dialog.Overlay className .../>` so existing JSX doesn't
 * crash, and notes the restyle path once per session — restyle the backdrop
 * through the CSS variable/class instead.
 */
export declare function Overlay(_props: DialogOverlayProps): null;
/**
 * Maps scrollsheet's own phase machine onto Radix's binary `data-state`
 * contract: "opening"/"open" -> "open", "closing"/"pre" (and anything else,
 * including "no phase machine at all" — the no-`<dialog>` fallback path) ->
 * "closed". Pulled out as its own pure function so the mapping is
 * unit-testable without a live DOM.
 */
export declare function phaseToDataState(phase: string | null): "open" | "closed";
export interface DialogContentProps extends SheetContentProps {
	onPointerDownOutside?: (event: CustomEvent) => void;
	onInteractOutside?: (event: CustomEvent) => void;
	onEscapeKeyDown?: (event: KeyboardEvent) => void;
	onOpenAutoFocus?: (event: Event) => void;
	onCloseAutoFocus?: (event: Event) => void;
	onFocusOutside?: (event: CustomEvent) => void;
	forceMount?: boolean;
}
/**
 * Renders scrollsheet's centered panel (`Sheet.Content` under a
 * `side="center"` Root) and stamps Radix's `data-state` ("open"/"closed")
 * contract onto the same element it renders, so a migrated consumer's
 * existing `[data-state=open]`/`[data-state=closed]` keyframe CSS keeps
 * matching. `phase` (scrollsheet's own pre/opening/open/closing lifecycle)
 * isn't exposed through context — it's local render state inside
 * content.tsx — so this reads it the same place any external observer
 * would: the `data-scrollsheet-state` attribute the dialog host element
 * (an ancestor of the rendered panel) already carries, watched with a
 * `MutationObserver` for flips.
 *
 * The no-`<dialog>` fallback path (internal/fallback-sheet.tsx, ~3%
 * global) DOES forward the ref to its panel, but that DOM tree carries no
 * `data-scrollsheet-state` ancestor to observe — the `ctx.open` branch
 * below is the live mechanism there, stamping open/closed straight from
 * context (the fallback has no exit animation, so open state IS the whole
 * lifecycle).
 *
 * Deliberate divergence from Radix, not a bug: outside-dismissal here fires
 * on a backdrop CLICK, matching scrollsheet's own `Sheet.Root` everywhere
 * else, not Radix's POINTERDOWN. iOS Safari can deliver a backdrop tap as a
 * bare `click` with no preceding `pointerdown` for a non-focusable target,
 * and a pointerdown-gated dismiss silently drops those taps. Radix
 * dismisses on pointerdown so the outside interaction resolves before any
 * click-triggered side effect underneath it fires; scrollsheet accepts the
 * later, slightly more permissive timing in exchange for actually closing
 * on iOS. This isn't configurable per event type —
 * `backdropDismissible={false}` on `<Dialog.Root>` turns the whole path
 * off rather than switching which event triggers it.
 */
export declare const Content: React$1.ForwardRefExoticComponent<Omit<DialogContentProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
/**
 * Sheet.Close's self-closing form renders a styled ✕ default; real Radix
 * `<Dialog.Close />` renders an empty, unstyled button (no default children
 * at all). A migrating consumer must not get a surprise icon button from a
 * version swap, so the compat Close pins children to null (defined, so the
 * styled-default branch never arms) unless the caller passed some — the
 * same fix vaul's own compat Close needed (src/drawer/index.tsx).
 */
declare const DialogClose: React$1.ForwardRefExoticComponent<Omit<SheetCloseProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
/** Namespace-style access matching Radix's `<Dialog.Root>…</Dialog.Root>` shape. */
export declare const Dialog: {
	Root: typeof Root;
	Trigger: React$1.ForwardRefExoticComponent<Omit<SheetTriggerProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Portal: typeof Portal;
	Overlay: typeof Overlay;
	Content: React$1.ForwardRefExoticComponent<Omit<DialogContentProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
	Close: React$1.ForwardRefExoticComponent<Omit<SheetCloseProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
	Title: React$1.ForwardRefExoticComponent<Omit<SheetTitleProps, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
	Description: React$1.ForwardRefExoticComponent<Omit<SheetDescriptionProps, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
};

export {
	DialogClose as Close,
	SheetCloseProps as DialogCloseProps,
	SheetDescriptionProps as DialogDescriptionProps,
	SheetTitleProps as DialogTitleProps,
	SheetTriggerProps as DialogTriggerProps,
};

export {};
