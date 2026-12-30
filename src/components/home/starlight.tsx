"use client";

// Ported from my Orrery project.
// The Starlight field (Design Bible v2 §1.4): a fixed full-viewport canvas of
// tiny seeded pinpoints. BOTH themes twinkle (opacity only) and both get the
// occasional shooting star — light mode just draws the same sky in black ink,
// so a "twinkle" reads as a darken. Only prefers-reduced-motion is static.
// Budget: <2ms/frame — the star list is precomputed and each frame only
// touches globalAlpha + one arc per point.
import { useEffect, useRef } from "react";

// Deterministic PRNG so the sky never reshuffles between routes.
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Star = { x: number; y: number; r: number; max: number; period: number;
              phase: number; warm: boolean };

// A shooting star: one at a time, born on a random schedule, gone in under a
// second. Never under prefers-reduced-motion.
type Shot = { x: number; y: number; vx: number; vy: number; len: number;
              life: number; age: number };

const SHOT_MIN_GAP_MS = 6000;
const SHOT_MAX_GAP_MS = 17000;
const POINTER_REACH = 240; // px around the cursor where stars deepen

function currentTheme(): "dark" | "light" {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** One sky, two inks. Only colour, density and alpha range change with theme —
 *  the twinkle, the shooting star and the seed are identical in both. */
const SKY = {
  dark: { density: 9000, ink: "255,255,255", warmInk: "255,244,214",
          floor: 0.28, min: 0.68, span: 0.25, streak: 0.85 },
  // Light ink needs more alpha than dark for the same presence: a dark point on
  // a bright ground reads far weaker than a bright point on black (measured —
  // matched alphas gave a third of the contrast).
  light: { density: 14000, ink: "0,0,0", warmInk: "60,42,12",
           floor: 0.14, min: 0.32, span: 0.16, streak: 0.6 },
} as const;

function buildStars(width: number, height: number, theme: "dark" | "light"): Star[] {
  const rand = mulberry32(1729);
  const sky = SKY[theme];
  const count = Math.round((width * height) / sky.density);
  // Jittered grid = Poisson-ish spacing, never clumps into shapes.
  const cols = Math.max(1, Math.round(Math.sqrt((count * width) / height)));
  const rows = Math.max(1, Math.ceil(count / cols));
  const stars: Star[] = [];
  for (let i = 0; i < rows * cols && stars.length < count; i++) {
    const col = i % cols, row = Math.floor(i / cols);
    const x = ((col + 0.15 + rand() * 0.7) / cols) * width;
    const y = ((row + 0.15 + rand() * 0.7) / rows) * height;
    const sizeRoll = rand();
    stars.push({
      x, y,
      // v1.5: 50% larger than the original spec — the field read as dust on
      // real displays.
      r: sizeRoll < 0.7 ? 0.75 : sizeRoll < 0.95 ? 1.15 : 1.5,
      max: sky.min + rand() * sky.span,
      period: 4000 + rand() * 5000,
      phase: rand() * Math.PI * 2,
      warm: rand() < 0.1,
    });
  }
  return stars;
}

export default function StarlightCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let stars: Star[] = [];
    let theme = currentTheme();
    let raf = 0;
    let running = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const paintStatic = () => {
      // Reduced motion only: the same sky, painted once and left alone.
      const sky = SKY[theme];
      context.clearRect(0, 0, canvas.width, canvas.height);
      const dpr = window.devicePixelRatio || 1;
      for (const star of stars) {
        context.globalAlpha = star.max * 0.8;
        context.fillStyle = `rgb(${star.warm ? sky.warmInk : sky.ink})`;
        context.beginPath();
        context.arc(star.x * dpr, star.y * dpr, star.r * dpr, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };

    let pointerX = -9999;
    let pointerY = -9999;
    const onPointer = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    };
    const onPointerGone = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    let shot: Shot | null = null;
    let nextShotAt = 0;
    let lastFrame = 0;

    const spawnShot = (width: number, height: number) => {
      // Enters from the upper band, travels down-right across a third of the
      // viewport. Direction is fixed so it reads as one sky, not fireworks.
      const angle = (18 + Math.random() * 16) * (Math.PI / 180);
      const speed = 0.55 + Math.random() * 0.5; // px per ms
      shot = {
        x: -80 + Math.random() * width * 0.6,
        y: Math.random() * height * 0.45,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 90 + Math.random() * 110,
        life: 900 + Math.random() * 500,
        age: 0,
      };
    };

    const drawShot = (dpr: number, dt: number) => {
      if (!shot) return;
      shot.age += dt;
      shot.x += shot.vx * dt;
      shot.y += shot.vy * dt;
      if (shot.age >= shot.life) { shot = null; return; }
      // fade in over the first fifth, out over the last third
      const t = shot.age / shot.life;
      const alpha = Math.min(1, t / 0.2) * Math.min(1, (1 - t) / 0.33);
      const hx = shot.x * dpr, hy = shot.y * dpr;
      const norm = Math.hypot(shot.vx, shot.vy) || 1;
      const tx = hx - (shot.vx / norm) * shot.len * dpr;
      const ty = hy - (shot.vy / norm) * shot.len * dpr;
      const sky = SKY[theme];
      const gradient = context.createLinearGradient(hx, hy, tx, ty);
      gradient.addColorStop(0, `rgba(${sky.ink},${sky.streak * alpha})`);
      gradient.addColorStop(1, `rgba(${sky.ink},0)`);
      context.strokeStyle = gradient;
      context.lineWidth = 1.4 * dpr;
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(tx, ty);
      context.lineTo(hx, hy);
      context.stroke();
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = lastFrame ? Math.min(now - lastFrame, 50) : 16;
      lastFrame = now;
      context.clearRect(0, 0, canvas.width, canvas.height);
      const sky = SKY[theme];
      const dpr = window.devicePixelRatio || 1;
      for (const star of stars) {
        // ease-in-out sine between a floor and max; each star has its own clock.
        // In light mode the ink is black, so "twinkle" reads as darken/lighten.
        const wave = (Math.sin((now / star.period) * Math.PI * 2 + star.phase) + 1) / 2;
        const base = sky.floor + (star.max - sky.floor) * wave * wave * (3 - 2 * wave);
        // Stars under the cursor deepen: blacker ink by day, brighter light by night.
        const dx = star.x - pointerX, dy = star.y - pointerY;
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / POINTER_REACH);
        const lift = near * near;
        context.globalAlpha = base + (1 - base) * lift;
        context.fillStyle = `rgb(${star.warm && lift < 0.2 ? sky.warmInk : sky.ink})`;
        context.beginPath();
        context.arc(star.x * dpr, star.y * dpr, star.r * (1 + lift * 1.5) * dpr, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
      if (!shot && now >= nextShotAt) {
        spawnShot(window.innerWidth, window.innerHeight);
        nextShotAt = now + SHOT_MIN_GAP_MS + Math.random() * (SHOT_MAX_GAP_MS - SHOT_MIN_GAP_MS);
      }
      drawShot(dpr, dt);
      raf = requestAnimationFrame(tick);
    };

    const rebuild = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      theme = currentTheme();
      stars = buildStars(window.innerWidth, window.innerHeight, theme);
      cancelAnimationFrame(raf);
      shot = null;
      lastFrame = 0;
      if (!reduced) {
        // Both themes twinkle and both get shooting stars — light just draws in
        // black ink. Never on the first frame: the sky settles first.
        nextShotAt = performance.now() + 2500 + Math.random() * 6000;
        raf = requestAnimationFrame(tick);
      } else {
        paintStatic(); // reduced motion = still sky, either ink
      }
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(rebuild, 200);
    };
    const onVisibility = () => {
      running = !document.hidden;
      lastFrame = 0; // a backgrounded tab must not resume with a giant delta
      if (running && !reduced) raf = requestAnimationFrame(tick);
      else cancelAnimationFrame(raf);
    };

    // Decoration must never compete with first paint: build the field once the
    // main thread is idle (Lighthouse TBT is a UI gate).
    type IdleWindow = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const idleWindow = window as IdleWindow;
    let idleHandle = 0;
    let startTimer: ReturnType<typeof setTimeout> | undefined;
    if (idleWindow.requestIdleCallback) {
      idleHandle = idleWindow.requestIdleCallback(rebuild, { timeout: 1200 });
    } else {
      startTimer = setTimeout(rebuild, 200);
    }
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pf-theme", rebuild);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerGone);
    return () => {
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onPointerGone);
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      if (idleHandle) idleWindow.cancelIdleCallback?.(idleHandle);
      if (startTimer) clearTimeout(startTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pf-theme", rebuild);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
 className="pf-sky"
      data-testid="starlight"
    />
  );
}
