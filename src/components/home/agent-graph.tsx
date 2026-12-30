"use client";

import { useEffect, useRef, useState } from "react";
import type { Run } from "@/components/home/agent-run";

type Api = { sync: (count: number, animateLast: boolean) => void };

const PALETTE = {
  dark: { HOT: 0xff8a5b, OK: 0x7ddc9a, TEXT: 0xf5f5f7, DIM: 0x4a4a52, EDGE: 0x2e2e33, DUST: 0x8a8a94, glow: 0.85, additive: true },
  light: { HOT: 0xc2470f, OK: 0x1a7f4b, TEXT: 0x1d1d1f, DIM: 0xb9b3a6, EDGE: 0xd3cdc0, DUST: 0x6e6a60, glow: 0.4, additive: false },
} as const;

export default function AgentGraph({
  run,
  shown,
  turn,
}: {
  run: Run;
  shown: number;
  turn: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const shownRef = useRef(shown);
  shownRef.current = shown;
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const read = () => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    read();
    window.addEventListener("pf-theme", read);
    return () => window.removeEventListener("pf-theme", read);
  }, []);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const el = wrap.current;
      if (disposed || !el) return;
      const { HOT, OK, TEXT, DIM, EDGE, DUST, glow: glowAlpha, additive } = PALETTE[theme];

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // WebGL when the browser has it; otherwise the same graph drawn on a 2D canvas
      let renderer: InstanceType<typeof THREE.WebGLRenderer> | null = null;
      let ctx: CanvasRenderingContext2D | null = null;
      let canvas: HTMLCanvasElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const probe = document.createElement("canvas");
      const hasGl = !!(probe.getContext("webgl2") || probe.getContext("webgl"));
      try {
        if (!hasGl) throw new Error("no webgl");
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(dpr);
        canvas = renderer.domElement;
      } catch {
        renderer = null;
        canvas = document.createElement("canvas");
        ctx = canvas.getContext("2d");
        if (!ctx) return;
      }
      el.prepend(canvas);
      const labelLayer = el.querySelector<HTMLDivElement>(".pf-graph-labels")!;
      labelLayer.innerHTML = "";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
      const group = new THREE.Group();
      scene.add(group);

      // soft round glow texture
      const glowCanvas = document.createElement("canvas");
      glowCanvas.width = glowCanvas.height = 64;
      const g = glowCanvas.getContext("2d")!;
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(255,255,255,0.35)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      const glowTex = new THREE.CanvasTexture(glowCanvas);

      const sphere = new THREE.SphereGeometry(0.1, 24, 24);
      const disposables: { dispose: () => void }[] = [sphere, glowTex];

      type Node = {
        pos: InstanceType<typeof THREE.Vector3>;
        mesh: InstanceType<typeof THREE.Mesh>;
        mat: InstanceType<typeof THREE.MeshBasicMaterial>;
        glow: InstanceType<typeof THREE.Sprite>;
        glowMat: InstanceType<typeof THREE.SpriteMaterial>;
        label: HTMLDivElement | null;
        role: string;
        lit: boolean;
        flare: number;
        source: number;
        hex: number;
        edgeHex: number;
        sx: number;
        sy: number;
        px: number;
        edgeMat: InstanceType<typeof THREE.LineBasicMaterial> | null;
      };
      const nodes: Node[] = [];

      const addNode = (
        pos: InstanceType<typeof THREE.Vector3>,
        role: string,
        text: string,
        source: number,
        size = 1
      ) => {
        const mat = new THREE.MeshBasicMaterial({ color: DIM });
        const mesh = new THREE.Mesh(sphere, mat);
        mesh.position.copy(pos);
        mesh.scale.setScalar(size);
        const glowMat = new THREE.SpriteMaterial({
          map: glowTex,
          color: HOT,
          transparent: true,
          opacity: 0,
          blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
          depthWrite: false,
        });
        const glow = new THREE.Sprite(glowMat);
        glow.position.copy(pos);
        glow.scale.setScalar(1.5 * size);
        group.add(mesh, glow);
        disposables.push(mat, glowMat);

        let edgeMat: Node["edgeMat"] = null;
        if (source >= 0) {
          const geo = new THREE.BufferGeometry().setFromPoints([nodes[source].pos, pos]);
          edgeMat = new THREE.LineBasicMaterial({ color: EDGE, transparent: true, opacity: 0.9 });
          group.add(new THREE.Line(geo, edgeMat));
          disposables.push(geo, edgeMat);
        }

        let label: HTMLDivElement | null = null;
        if (text) {
          label = document.createElement("div");
          label.className = `pf-node-label ${role}`;
          label.textContent = text;
          labelLayer.appendChild(label);
        }
        nodes.push({ pos, mesh, mat, glow, glowMat, label, role, lit: false, flare: 0, source, edgeMat, hex: DIM, edgeHex: EDGE, sx: 0, sy: 0, px: 40 });
        return nodes.length - 1;
      };

      // layout: hub in the middle, tools fan out to the left, evals chain to the right, then the outcome
      const hub = addNode(new THREE.Vector3(0, 0, 0), "hub", run.hub, -1, 1.5);
      const lineToNode: number[] = [];
      const tools = run.graph.filter(([, role]) => role === "tool").length;
      let toolIdx = 0;
      let evalIdx = 0;
      let lastChain = hub;
      run.graph.forEach(([text, role], k) => {
        if (role === "hub") {
          lineToNode[k] = hub;
        } else if (role === "tool") {
          const span = tools > 1 ? toolIdx / (tools - 1) : 0.5;
          const a = THREE.MathUtils.degToRad(118 + span * 124);
          const pos = new THREE.Vector3(Math.cos(a) * 2.5, Math.sin(a) * 1.55, Math.sin(k * 2.1) * 0.9);
          lineToNode[k] = addNode(pos, role, text, hub);
          toolIdx += 1;
        } else if (role === "eval") {
          const pos = new THREE.Vector3(1.75 + 1.3 * evalIdx, evalIdx % 2 ? -0.5 : 0.5, evalIdx % 2 ? 0.55 : -0.45);
          lastChain = addNode(pos, role, text, lastChain);
          lineToNode[k] = lastChain;
          evalIdx += 1;
        } else {
          const x = evalIdx ? 1.75 + 1.3 * evalIdx + 0.1 : 2.3;
          lastChain = addNode(new THREE.Vector3(x, 0, 0.1), role, text, lastChain, 1.35);
          lineToNode[k] = lastChain;
        }
      });
      for (let i = 0; i < run.idle; i += 1) {
        const a = (i / run.idle) * Math.PI * 2 + 0.4;
        addNode(new THREE.Vector3(Math.cos(a) * 0.95, Math.sin(a) * 0.55 + 0.05, Math.sin(a * 2) * 0.9 + 0.2), "idle", "", hub, 0.7);
      }
      const xs = nodes.map((n) => n.pos.x);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
      group.position.x = -cx;

      // depth dust
      const dustGeo = new THREE.BufferGeometry();
      const dust = new Float32Array(260 * 3);
      for (let i = 0; i < dust.length; i += 3) {
        dust[i] = (Math.random() - 0.5) * 13;
        dust[i + 1] = (Math.random() - 0.5) * 6;
        dust[i + 2] = (Math.random() - 0.5) * 7 - 1;
      }
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
      const dustMat = new THREE.PointsMaterial({ color: DUST, size: 0.035, transparent: true, opacity: 0.55 });
      group.add(new THREE.Points(dustGeo, dustMat));
      disposables.push(dustGeo, dustMat);

      // travelling pulses
      const pulseGeo = new THREE.SphereGeometry(0.06, 12, 12);
      disposables.push(pulseGeo);
      type Pulse = { mesh: InstanceType<typeof THREE.Mesh>; from: Node; to: number; start: number };
      let pulses: Pulse[] = [];

      const light = (i: number, flare: boolean) => {
        const n = nodes[i];
        const color = n.role === "pass" ? OK : n.role === "hub" ? TEXT : HOT;
        n.lit = true;
        n.hex = color;
        n.edgeHex = n.role === "pass" ? OK : HOT;
        n.mat.color.setHex(color);
        n.glowMat.color.setHex(n.role === "hub" ? HOT : color);
        n.glowMat.opacity = glowAlpha;
        if (n.edgeMat) n.edgeMat.color.setHex(n.role === "pass" ? OK : HOT);
        if (n.label) n.label.classList.add("on");
        if (flare) n.flare = 1;
      };
      const dimAll = () => {
        pulses.forEach((p) => group.remove(p.mesh));
        pulses = [];
        nodes.forEach((n) => {
          n.lit = false;
          n.flare = 0;
          n.hex = DIM;
          n.edgeHex = EDGE;
          n.mat.color.setHex(DIM);
          n.glowMat.opacity = 0;
          if (n.edgeMat) n.edgeMat.color.setHex(EDGE);
          if (n.label) n.label.classList.remove("on");
        });
        light(hub, false);
      };

      let now = 0;
      api.current = {
        sync(count, animateLast) {
          dimAll();
          for (let k = 0; k < count; k += 1) {
            const target = lineToNode[k];
            if (target === undefined) continue;
            const isLast = k === count - 1;
            if (isLast && animateLast && !reduce && target !== hub) {
              const mat = new THREE.MeshBasicMaterial({ color: nodes[target].role === "pass" ? OK : HOT });
              const mesh = new THREE.Mesh(pulseGeo, mat);
              disposables.push(mat);
              group.add(mesh);
              pulses.push({ mesh, from: nodes[nodes[target].source], to: target, start: now });
            } else {
              light(target, isLast && animateLast);
            }
          }
        },
      };
      api.current.sync(shownRef.current, false);

      // size and camera
      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        if (!w || !h) return;
        if (renderer) renderer.setSize(w, h, false);
        else {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
        camera.aspect = w / h;
        camera.position.set(0, 0, 8.4 * Math.max(1, 1.9 / camera.aspect));
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      resize();

      // drag to turn
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let dragY = 0;
      let dragX = 0;
      const down = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        dragY += (e.clientX - lastX) * 0.008;
        dragX = THREE.MathUtils.clamp(dragX + (e.clientY - lastY) * 0.006, -0.7, 0.7);
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const up = () => {
        dragging = false;
      };
      el.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);

      let visible = true;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(el);

      const v = new THREE.Vector3();
      const v2 = new THREE.Vector3();
      let raf = 0;
      let prev = performance.now();
      const frame = (t: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        const dt = Math.min(0.05, (t - prev) / 1000);
        prev = t;
        now = t;

        if (!dragging) {
          dragY *= 1 - dt * 0.9;
          dragX *= 1 - dt * 0.9;
        }
        const sway = reduce ? 0 : Math.sin(t * 0.00035) * 0.38;
        group.rotation.y = -0.18 + sway + dragY;
        group.rotation.x = 0.16 + dragX;

        pulses = pulses.filter((p) => {
          const k = Math.min(1, (t - p.start) / 460);
          const eased = k * k * (3 - 2 * k);
          p.mesh.position.lerpVectors(p.from.pos, nodes[p.to].pos, eased);
          if (k < 1) return true;
          group.remove(p.mesh);
          light(p.to, true);
          return false;
        });

        const w = el.clientWidth;
        const h = el.clientHeight;
        scene.updateMatrixWorld();
        camera.updateMatrixWorld();
        const focal = h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
        const place = (local: InstanceType<typeof THREE.Vector3>) => {
          v.copy(local);
          group.localToWorld(v);
          const depth = Math.max(0.5, camera.position.z - v.z);
          v.project(camera);
          return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h, focal / depth] as const;
        };
        nodes.forEach((n, i) => {
          n.flare = Math.max(0, n.flare - dt * 1.8);
          const base = i === hub ? 1.5 : n.role === "pass" ? 1.35 : n.role === "idle" ? 0.7 : 1;
          n.mesh.scale.setScalar(base * (1 + n.flare * 0.9));
          n.glow.scale.setScalar(1.5 * base * (1 + n.flare * 1.6));
          [n.sx, n.sy, n.px] = place(n.pos);
          if (n.label) {
            const above = n.pos.y >= 0;
            n.label.style.transform = `translate(${n.sx}px, ${n.sy}px) translate(-50%, ${above ? "-190%" : "110%"})`;
          }
        });

        if (renderer) {
          renderer.render(scene, camera);
          return;
        }
        if (!ctx) return;
        const css = (hex: number, a = 1) =>
          `rgba(${(hex >> 16) & 255},${(hex >> 8) & 255},${hex & 255},${a})`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = css(DUST, 0.45);
        for (let i = 0; i < dust.length; i += 3) {
          const [x, y] = place(v2.set(dust[i], dust[i + 1], dust[i + 2]));
          ctx.fillRect(x, y, 1.2, 1.2);
        }
        ctx.lineWidth = 1;
        nodes.forEach((n) => {
          if (n.source < 0) return;
          const from = nodes[n.source];
          ctx!.strokeStyle = css(n.edgeHex, n.edgeHex === EDGE ? 0.9 : 0.75);
          ctx!.beginPath();
          ctx!.moveTo(from.sx, from.sy);
          ctx!.lineTo(n.sx, n.sy);
          ctx!.stroke();
        });
        ctx.globalCompositeOperation = additive ? "lighter" : "source-over";
        nodes.forEach((n, i) => {
          if (!n.lit) return;
          const base = i === hub ? 1.5 : n.role === "pass" ? 1.35 : 1;
          const r = 0.75 * base * (1 + n.flare * 1.6) * n.px;
          const glowHex = n.role === "hub" ? HOT : n.hex;
          const halo = ctx!.createRadialGradient(n.sx, n.sy, 0, n.sx, n.sy, r);
          halo.addColorStop(0, css(glowHex, additive ? 0.55 : 0.3));
          halo.addColorStop(0.35, css(glowHex, additive ? 0.18 : 0.1));
          halo.addColorStop(1, css(glowHex, 0));
          ctx!.fillStyle = halo;
          ctx!.fillRect(n.sx - r, n.sy - r, r * 2, r * 2);
        });
        ctx.globalCompositeOperation = "source-over";
        nodes.forEach((n, i) => {
          const base = i === hub ? 1.5 : n.role === "pass" ? 1.35 : n.role === "idle" ? 0.7 : 1;
          ctx!.fillStyle = css(n.hex);
          ctx!.beginPath();
          ctx!.arc(n.sx, n.sy, 0.1 * base * (1 + n.flare * 0.9) * n.px, 0, Math.PI * 2);
          ctx!.fill();
        });
        pulses.forEach((p) => {
          const [x, y, px] = place(p.mesh.position);
          ctx!.fillStyle = css(nodes[p.to].role === "pass" ? OK : HOT);
          ctx!.beginPath();
          ctx!.arc(x, y, 0.07 * px, 0, Math.PI * 2);
          ctx!.fill();
        });
      };
      raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        el.removeEventListener("pointerdown", down);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        disposables.forEach((d) => d.dispose());
        renderer?.dispose();
        canvas.remove();
        labelLayer.innerHTML = "";
        api.current = null;
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [run, theme]);

  useEffect(() => {
    api.current?.sync(shown, true);
  }, [shown, turn]);

  return (
    <div className="pf-graph" ref={wrap} aria-hidden>
      <div className="pf-graph-labels" />
    </div>
  );
}
