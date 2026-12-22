"use client";

// packages/scrollsheet/src/motion/geometry.ts
var GEOMETRY = {
  bottom: {
    side: "bottom",
    axis: "y",
    scrollProp: "scrollTop",
    clientSizeProp: "clientHeight",
    offsetSizeProp: "offsetHeight",
    sign: 1,
    recedeOrigin: "50% 0%"
  },
  top: {
    side: "top",
    axis: "y",
    scrollProp: "scrollTop",
    clientSizeProp: "clientHeight",
    offsetSizeProp: "offsetHeight",
    sign: -1,
    recedeOrigin: "50% 100%"
  },
  right: {
    side: "right",
    axis: "x",
    scrollProp: "scrollLeft",
    clientSizeProp: "clientWidth",
    offsetSizeProp: "offsetWidth",
    sign: 1,
    recedeOrigin: "0% 50%"
  },
  left: {
    side: "left",
    axis: "x",
    scrollProp: "scrollLeft",
    clientSizeProp: "clientWidth",
    offsetSizeProp: "offsetWidth",
    sign: -1,
    recedeOrigin: "100% 50%"
  }
};
function geometryFor2(side) {
  return GEOMETRY[side];
}
function mapScroll2(value, maxDetent, sign) {
  return sign === 1 ? value : maxDetent - value;
}
var RECEDE_SHIFT_PX = 8;
function recedeTransform2(geometry, progress, scale) {
  let shift = geometry.sign * RECEDE_SHIFT_PX * progress, x = geometry.axis === "x" ? shift : 0, y = geometry.axis === "y" ? shift : 0;
  return `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
}

// packages/scrollsheet/src/motion/scroll-animator.ts
var EASE = (t) => 1 - Math.pow(1 - t, 3.2);
function jumpScroll(el, axis, raw) {
  let opts = { behavior: "instant" };
  if (axis === "y")
    opts.top = raw;
  else
    opts.left = raw;
  el.scrollTo(opts);
}
function animateScrollTo2(el, target, durationMs, axis = "y", suspendSnap = !1) {
  let scrollProp = axis === "y" ? "scrollTop" : "scrollLeft", onHold = typeof suspendSnap === "function" ? suspendSnap : null, previousSnapType = el.style.scrollSnapType;
  if (suspendSnap)
    el.style.scrollSnapType = "none";
  let from = el[scrollProp], delta = target - from, raf = 0, done = !1, resolveFinished, finished = new Promise((resolve) => {
    resolveFinished = resolve;
  }), stop = (completed, hold) => {
    if (done)
      return;
    if (done = !0, cancelAnimationFrame(raf), el.removeEventListener("pointerdown", onInput), el.removeEventListener("wheel", onInput), el.removeEventListener("touchstart", onInput), suspendSnap && !hold)
      el.style.scrollSnapType = previousSnapType;
    resolveFinished(completed);
  }, onInput = () => {
    if (done)
      return;
    stop(!1, !!onHold), onHold?.();
  }, setRaw = (value) => jumpScroll(el, axis, value);
  if (Math.abs(delta) < 1)
    return setRaw(target), queueMicrotask(() => stop(!0)), { cancel: () => stop(!1), finished };
  if (el.addEventListener("pointerdown", onInput, { passive: !0 }), !onHold)
    el.addEventListener("wheel", onInput, { passive: !0 });
  el.addEventListener("touchstart", onInput, { passive: !0 });
  let start = performance.now(), tick = (now) => {
    let t = Math.min(1, (now - start) / durationMs);
    if (setRaw(from + delta * EASE(t)), t >= 1)
      stop(!0);
    else
      raf = requestAnimationFrame(tick);
  };
  return raf = requestAnimationFrame(tick), { cancel: () => stop(!1), finished };
}

// packages/scrollsheet/src/motion/spring.ts
function createSpringSolver(stiffness, damping, mass, velocity) {
  let undampedAngularFreq = Math.sqrt(stiffness / mass), dampingRatio = damping / (2 * Math.sqrt(stiffness * mass)), v0 = -velocity;
  if (dampingRatio < 1) {
    let angularFreq = undampedAngularFreq * Math.sqrt(1 - dampingRatio * dampingRatio), A = (v0 + dampingRatio * undampedAngularFreq) / angularFreq, sinCoeff = dampingRatio * undampedAngularFreq * A + angularFreq, cosCoeff = dampingRatio * undampedAngularFreq - A * angularFreq;
    return (t) => {
      let envelope = Math.exp(-dampingRatio * undampedAngularFreq * t), sin = Math.sin(angularFreq * t), cos = Math.cos(angularFreq * t);
      return {
        value: 1 - envelope * (A * sin + cos),
        velocity: envelope * (sinCoeff * sin + cosCoeff * cos)
      };
    };
  }
  if (dampingRatio === 1) {
    let C = v0 + undampedAngularFreq;
    return (t) => {
      let envelope = Math.exp(-undampedAngularFreq * t);
      return {
        value: 1 - envelope * (1 + C * t),
        velocity: envelope * (undampedAngularFreq * C * t - v0)
      };
    };
  }
  let dampedAngularFreq = undampedAngularFreq * Math.sqrt(dampingRatio * dampingRatio - 1), P = (v0 + dampingRatio * undampedAngularFreq) / dampedAngularFreq, sinhCoeff = dampingRatio * undampedAngularFreq * P - dampedAngularFreq, coshCoeff = dampingRatio * undampedAngularFreq - P * dampedAngularFreq;
  return (t) => {
    let envelope = Math.exp(-dampingRatio * undampedAngularFreq * t), freqForT = Math.min(dampedAngularFreq * t, 300), sinh = Math.sinh(freqForT), cosh = Math.cosh(freqForT);
    return {
      value: 1 - envelope * (P * sinh + cosh),
      velocity: envelope * (sinhCoeff * sinh + coshCoeff * cosh)
    };
  };
}
function spring2(config = {}) {
  let { stiffness = 260, damping = 30, mass = 1, velocity = 0, restDelta = 0.001 } = config, resolveAt = createSpringSolver(stiffness, damping, mass, velocity), t = 0, settled = !1;
  while (t < 2) {
    let sample = resolveAt(t);
    if (Math.abs(1 - sample.value) < restDelta && Math.abs(sample.velocity) < restDelta * 10) {
      settled = !0;
      break;
    }
    t += 0.004166666666666667;
  }
  if (!settled)
    throw Error(`spring() did not settle within 2000ms (stiffness=${stiffness}, damping=${damping}, mass=${mass}, restDelta=${restDelta}) — check for near-zero damping/stiffness or an ` + "unreachable restDelta.");
  let durationMs = Math.round(t * 1000), samples = Math.max(2, Math.round(durationMs / 1000 * 60)), candidates = [];
  for (let i = 0;i <= samples; i++) {
    let p = i / samples;
    candidates.push({ p, y: resolveAt(p * t).value });
  }
  let keep = Array(candidates.length).fill(!1);
  keep[0] = keep[candidates.length - 1] = !0;
  let stack = [[0, candidates.length - 1]];
  while (stack.length) {
    let [lo, hi] = stack.pop();
    if (hi - lo < 2)
      continue;
    let a = candidates[lo], b = candidates[hi], worst = -1, worstError = 0.0015;
    for (let i = lo + 1;i < hi; i++) {
      let c = candidates[i], predicted = a.y + (b.y - a.y) * (c.p - a.p) / (b.p - a.p), error = Math.abs(c.y - predicted);
      if (error > worstError)
        worstError = error, worst = i;
    }
    if (worst >= 0)
      keep[worst] = !0, stack.push([lo, worst], [worst, hi]);
  }
  let kept = candidates.filter((_, i) => keep[i]);
  return { easing: `linear(${kept.map((c, i) => {
    let rounded = Math.round(c.y * 1000) / 1000;
    return i === 0 || i === kept.length - 1 ? String(rounded) : `${rounded} ${Math.round(c.p * 1000) / 10}%`;
  }).join(", ")})`, durationMs };
}
function sampleSpringAt2(config, atMs) {
  let { stiffness = 260, damping = 30, mass = 1, velocity = 0 } = config, resolveAt = createSpringSolver(stiffness, damping, mass, velocity);
  if (atMs === Number.POSITIVE_INFINITY)
    return { value: 1, velocity: 0 };
  let t = Number.isNaN(atMs) ? 0 : Math.max(0, atMs) / 1000;
  return resolveAt(t);
}
var SHEET_SPRING_CONFIG = {
  stiffness: 380,
  damping: 38,
  mass: 1
}, SHEET_SPRING = /* @__PURE__ */ spring2(SHEET_SPRING_CONFIG);

// packages/scrollsheet/src/motion/animate.ts
function animate2(el, prop, from, to, toCss, curve, config, extraChannels) {
  let settled = !1, animation = null, resolveFinished, finished = new Promise((resolve) => {
    resolveFinished = resolve;
  }), startedAt = typeof performance < "u" ? performance.now() : 0, safeCancel = () => {
    try {
      animation?.cancel();
    } catch {}
    animation = null;
  };
  if (curve.durationMs > 0 && typeof el.animate === "function")
    try {
      let keyframes = { [prop]: [toCss(from), toCss(to)] };
      if (extraChannels)
        for (let [extraProp, format] of Object.entries(extraChannels))
          keyframes[extraProp] = [format(from), format(to)];
      animation = el.animate(keyframes, {
        duration: curve.durationMs,
        easing: curve.easing,
        fill: "both"
      }), animation.finished.then(() => {
        if (settled)
          return;
        settled = !0, safeCancel(), resolveFinished();
      }, () => {});
    } catch {
      animation = null;
    }
  if (!animation && !settled)
    settled = !0, queueMicrotask(() => resolveFinished());
  return {
    get settled() {
      return settled;
    },
    to,
    durationMs: curve.durationMs,
    finished,
    stop() {
      if (settled || !animation)
        return { value: to, velocity: 0 };
      settled = !0;
      let elapsed = performance.now() - startedAt, distance = to - from, result = { value: to, velocity: 0 };
      if (elapsed < curve.durationMs) {
        let sample = sampleSpringAt2(config, elapsed);
        result = {
          value: from + sample.value * distance,
          velocity: sample.velocity * distance
        };
      }
      try {
        animation.commitStyles();
      } catch {
        el.style.setProperty(prop, toCss(result.value));
      }
      return safeCancel(), result;
    },
    cancel() {
      if (settled)
        return;
      settled = !0, safeCancel();
    }
  };
}

export { geometryFor2, mapScroll2, recedeTransform2, jumpScroll, animateScrollTo2, spring2, sampleSpringAt2, SHEET_SPRING_CONFIG, SHEET_SPRING, animate2 };
