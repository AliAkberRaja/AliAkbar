import React, { useEffect, useRef } from "react";

// Hero visual: a rotating orb of data points that periodically reorganises
// itself into a column chart and back — raw data becoming a dashboard.

const BARS = [0.34, 0.5, 0.42, 0.64, 0.56, 0.8, 1];
// Three tones per theme. On the dark canvas the points are light and blend
// additively so overlaps glow; on a light canvas they are dark ink instead.
const PALETTES = {
  dark: { colors: ["rgb(0,130,124)", "rgb(203,255,252)", "rgb(253,233,255)"], blend: "lighter", gain: 1 },
  light: { colors: ["rgb(0,130,124)", "rgb(1,77,73)", "rgb(134,48,143)"], blend: "source-over", gain: 1.15 },
};
const TAU = Math.PI * 2;
const CAMERA = 2.6;

const T_SPHERE = 7000;
const T_MORPH = 1800;
const T_CHART = 4200;
const T_TOTAL = T_SPHERE + T_MORPH + T_CHART + T_MORPH;

function morphAt(clock) {
  const phase = clock % T_TOTAL;
  if (phase < T_SPHERE) return 0;
  if (phase < T_SPHERE + T_MORPH) return (phase - T_SPHERE) / T_MORPH;
  if (phase < T_SPHERE + T_MORPH + T_CHART) return 1;
  return 1 - (phase - T_SPHERE - T_MORPH - T_CHART) / T_MORPH;
}

function buildParticles(count) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const total = BARS.reduce((a, b) => a + b, 0);
  const slot = 1.9 / BARS.length;
  const barWidth = slot * 0.6;
  const list = [];

  for (let i = 0; i < count; i++) {
    // Evenly spread point on a unit sphere (Fibonacci lattice).
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const theta = golden * i;

    // Matching spot inside one of the chart columns; taller columns get more points.
    let pick = Math.random() * total;
    let bar = 0;
    while (bar < BARS.length - 1 && pick > BARS[bar]) {
      pick -= BARS[bar];
      bar += 1;
    }

    const roll = Math.random();
    list.push({
      sx: Math.cos(theta) * ring,
      sy: y,
      sz: Math.sin(theta) * ring,
      cx: -0.95 + slot * (bar + 0.5) + (Math.random() - 0.5) * barWidth,
      cy: 0.7 - Math.random() * BARS[bar] * 1.4,
      cz: (Math.random() - 0.5) * 0.14,
      size: 0.6 + Math.random() * 1.1,
      delay: Math.random(),
      color: roll < 0.12 ? 2 : roll < 0.55 ? 0 : 1,
    });
  }

  // Group by colour so the canvas fill style only changes three times a frame.
  list.sort((a, b) => a.color - b.color);
  return list;
}

export default function ParticleSphere({ className = "", onModeChange }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const modeCallback = useRef(onModeChange);
  modeCallback.current = onModeChange;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles = buildParticles(window.innerWidth < 640 ? 800 : 1500);

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;
    let clock = 0;
    let rotation = 0;
    let tilt = 0.32;
    let tiltTarget = 0.32;
    let yaw = 0;
    let yawTarget = 0;
    let mode = "sphere";

    function render() {
      ctx.clearRect(0, 0, width, height);
      if (width < 2 || height < 2) return;

      const morph = morphAt(clock);
      const nextMode = morph > 0.5 ? "chart" : "sphere";
      if (nextMode !== mode) {
        mode = nextMode;
        if (modeCallback.current) modeCallback.current(mode);
      }

      const intro = reduceMotion ? 1 : Math.min(1, clock / 1600);
      const introEased = 1 - Math.pow(1 - intro, 3);
      const radius = Math.min(width, height) * 0.4 * (0.72 + 0.28 * introEased);
      const centerX = width / 2;
      const centerY = height / 2;

      const angle = rotation + yaw;
      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);
      const sway = Math.sin(clock * 0.0006) * 0.22 + yaw * 0.6;
      const cosS = Math.cos(sway);
      const sinS = Math.sin(sway);

      const palette = PALETTES[document.documentElement.getAttribute("data-theme")] || PALETTES.dark;
      ctx.globalCompositeOperation = palette.blend;
      let color = -1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Sphere position: spin around Y, then tilt around X.
        const x1 = p.sx * cosY + p.sz * sinY;
        const z1 = -p.sx * sinY + p.sz * cosY;
        const y2 = p.sy * cosX - z1 * sinX;
        const z2 = p.sy * sinX + z1 * cosX;

        // Chart position: only a gentle sway so the columns stay readable.
        const x3 = p.cx * cosS + p.cz * sinS;
        const z3 = -p.cx * sinS + p.cz * cosS;

        // Each point leaves on its own schedule so the change reads as a swarm.
        let local = morph * 1.5 - p.delay * 0.5;
        local = local < 0 ? 0 : local > 1 ? 1 : local;
        const e = local * local * (3 - 2 * local);

        const x = x1 + (x3 - x1) * e;
        const y = y2 + (p.cy - y2) * e;
        const z = z2 + (z3 - z2) * e;

        const scale = CAMERA / (CAMERA - z);
        const depth = z < -1 ? 0 : z > 1 ? 1 : (z + 1) / 2;
        const twinkle = 0.85 + 0.15 * Math.sin(clock * 0.002 + p.delay * 40);

        if (p.color !== color) {
          color = p.color;
          ctx.fillStyle = palette.colors[color];
        }
        ctx.globalAlpha = Math.min(1, (0.16 + depth * 0.74) * twinkle * introEased * palette.gain);
        ctx.beginPath();
        ctx.arc(centerX + x * radius * scale, centerY + y * radius * scale, p.size * (0.55 + depth * 0.9), 0, TAU);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    function frame(now) {
      const dt = Math.min(50, now - last);
      last = now;
      clock += dt;
      rotation += dt * 0.00016;
      tilt += (tiltTarget - tilt) * 0.04;
      yaw += (yawTarget - yaw) * 0.04;
      render();
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function resize() {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) render();
    }

    function onPointerMove(e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      yawTarget = nx * 0.45;
      tiltTarget = 0.32 + ny * 0.22;
    }

    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    resize();

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(wrap);
    } else {
      window.addEventListener("resize", resize);
    }

    // Stop drawing while the hero is scrolled out of view.
    let viewObserver = null;
    if (typeof IntersectionObserver !== "undefined") {
      viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      });
      viewObserver.observe(wrap);
    }

    // Repaint on theme change when the loop is not running (reduced motion or off screen).
    function onThemeChange() {
      if (!running) render();
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("themechange", onThemeChange);
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener("resize", resize);
      if (viewObserver) viewObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("themechange", onThemeChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
}
