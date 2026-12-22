import * as React$1 from 'react';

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
/** Pure, exported for tests. @default 3, matching real Sonner's own default. */
export declare function resolveVisibleToasts(count: number | undefined): number;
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

export {
	ToasterShell as Toaster,
};

export {};
