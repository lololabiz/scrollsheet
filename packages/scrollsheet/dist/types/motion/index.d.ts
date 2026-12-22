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
export interface SideGeometry {
	side: Side;
	axis: "x" | "y";
	/** DOM scroll property driving reveal for this side. */
	scrollProp: "scrollTop" | "scrollLeft";
	/** Track (viewport) size property along the scroll axis. */
	clientSizeProp: "clientHeight" | "clientWidth";
	/** Content natural-size property along the scroll axis (for 'content' detents). */
	offsetSizeProp: "offsetHeight" | "offsetWidth";
	/** +1: raw scroll equals revealed px. -1: raw scroll is mirrored (maxDetent - revealed). */
	sign: 1 | -1;
	/** transform-origin for the "receded" stacked-parent scale — the panel's free/growing edge. */
	recedeOrigin: string;
}
export declare function geometryFor(side: Side): SideGeometry;
/**
 * Convert between raw scroll position and "revealed px" — self-inverse for a
 * given `maxDetent`, so the same call does either direction:
 * `mapScroll(rawScrollValue, maxDetent, sign)` → revealed, and
 * `mapScroll(revealedValue, maxDetent, sign)` → raw scroll target.
 */
export declare function mapScroll(value: number, maxDetent: number, sign: 1 | -1): number;
/**
 * translate3d(...) for the receded-parent transform, scale plus a slight
 * shift along the panel's free axis (toward wherever "deeper" is for this
 * side) — deliberately no filter/brightness (composites badly on iOS); see
 * the ::before dim overlay in styles.ts for the darkening instead.
 */
export declare function recedeTransform(geometry: SideGeometry, progress: number, scale: number): string;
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
 * Sample the same closed-form solution at a single elapsed time — progress and
 * velocity (progress-units per second) at `atMs`. This is what lets an
 * in-flight WAAPI enter/exit leg be interrupted mid-travel: the browser is
 * playing a `linear()` curve sampled from this exact solution, so
 * re-evaluating it at the elapsed wall-clock time recovers the current
 * position and velocity without parsing any computed style (see
 * internal/animate.ts). O(1): a direct analytic evaluation, never a
 * re-simulation from t=0.
 */
export declare function sampleSpringAt(config: SpringConfig, atMs: number): {
	value: number;
	velocity: number;
};
export interface AnimateHandle {
	/** Resolves on natural completion only — never on stop()/cancel(), never rejects. */
	readonly finished: Promise<void>;
	/** True once the leg is no longer driving the element (finished, stopped, or canceled). */
	readonly settled: boolean;
	/** The value the leg is heading toward. */
	readonly to: number;
	/** Paired duration of the generated curve, for backstop timers. */
	readonly durationMs: number;
	/**
	 * Freeze the element at its current position (commitStyles + cancel) and
	 * return the JS-computed value + velocity (value-units per second) there —
	 * the handoff for a retargeted or gesture-grabbed leg.
	 */
	stop(): {
		value: number;
		velocity: number;
	};
	/** Drop the animation without committing anything. */
	cancel(): void;
}
/**
 * Animate `el`'s `prop` from `from` to `to` (numeric, in whatever unit space
 * `toCss` maps out of) along a spring's `linear()` curve. `config` must be
 * the same spring the curve was generated from — `stop()` re-simulates it.
 *
 * A zero/absent duration, a missing `el.animate` (no WAAPI), or a throwing
 * `animate()` call (e.g. an easing the engine can't parse) all degrade to an
 * immediately-finished no-op handle: the caller's CSS resting state for the
 * leg's end is what shows, an instant jump instead of a crash.
 */
export declare function animate(el: HTMLElement, prop: string, from: number, to: number, toCss: (value: number) => string, curve: SpringCurve, config: SpringConfig,
/**
 * Additional properties driven by the same leg, each with its own
 * formatter over the same numeric value — one WAAPI animation, several
 * keyframe channels (the center presentation's zoom+fade pairs transform
 * with opacity). stop()/cancel() cover every channel; the recovered
 * value/velocity stay in the shared numeric space.
 */
extraChannels?: Record<string, (value: number) => string>): AnimateHandle;
/**
 * Programmatic detent travel.
 *
 * Native smooth `scrollTo` fights concurrent touch input on iOS Safari
 * (WebKit #238497), so programmatic moves run a small rAF tween instead —
 * and any real user input (pointerdown / wheel / touchstart) cancels it
 * immediately so the finger always wins.
 */
export interface ScrollAnimation {
	cancel(): void;
	finished: Promise<boolean>;
}
export declare function animateScrollTo(el: HTMLElement, target: number, durationMs: number, axis?: "x" | "y",
/**
 * Opt-in only — see the doc comment below. Every caller except
 * content-morph omits this, since their scroll targets are already
 * registered snap stops; content-morph's target can be a position the
 * container's current snap-stop set doesn't know about yet.
 *
 * A function also suspends, and a press then stops the tween with snap left
 * off and calls it: a position between stale stops can't be handed back to
 * snap, which would land it on the nearest one, possibly the closed stop.
 * The caller owns restoring snap from there. Wheel input doesn't stop this
 * form, since no release would ever follow it.
 */
suspendSnap?: boolean | (() => void)): ScrollAnimation;

export {};
