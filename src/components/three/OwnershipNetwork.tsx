"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Interconnected businesses, held for the long term.
 * A bronze core (the holding company) sits at the centre of concentric rings
 * (generations). Each ring's businesses connect to their neighbours and to the
 * ring within — an ecosystem, not a portfolio to be traded.
 *
 * three.js is imported on demand, only once this component nears the viewport.
 * Rendering pauses off-screen; reduced motion renders a single still frame.
 */
export function OwnershipNetwork({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        setFailed(true);
        return;
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x080a0b, 9, 19);
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.set(0, 5.2, 11.5);
      camera.lookAt(0, 0, 0);

      const group = new THREE.Group();
      group.rotation.x = 0.12;
      scene.add(group);

      // Deterministic layout.
      let seed = 9;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      const rings = [
        { r: 1.6, n: 6, y: 0 },
        { r: 2.9, n: 11, y: 0 },
        { r: 4.3, n: 17, y: 0 },
        { r: 5.8, n: 24, y: 0 },
      ];
      type N = { v: import("three").Vector3; ring: number; a: number };
      const nodes: N[] = [];
      rings.forEach((ring, ri) => {
        for (let i = 0; i < ring.n; i++) {
          const a = (i / ring.n) * Math.PI * 2 + ri * 0.4 + (rand() - 0.5) * 0.12;
          const y = (rand() - 0.5) * 0.35 * (ri + 1) * 0.5;
          nodes.push({ v: new THREE.Vector3(Math.cos(a) * ring.r, y, Math.sin(a) * ring.r), ring: ri, a });
        }
      });

      // Nodes
      const nodePos = new Float32Array(nodes.length * 3);
      nodes.forEach((n, i) => n.v.toArray(nodePos, i * 3));
      const nodeGeo = new THREE.BufferGeometry();
      nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodePos, 3));
      const nodeMat = new THREE.PointsMaterial({ color: 0xf2f0e9, size: 0.09, sizeAttenuation: true, transparent: true, opacity: 0.9 });
      group.add(new THREE.Points(nodeGeo, nodeMat));

      // Core
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), new THREE.MeshBasicMaterial({ color: 0xa38b62 }));
      group.add(core);
      const coreFrame = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.8, 0.8, 0.8)),
        new THREE.LineBasicMaterial({ color: 0xa38b62, transparent: true, opacity: 0.45 }),
      );
      group.add(coreFrame);

      // Connections: inner ring → core, each node → nearest on inner ring, neighbours on ring.
      const seg: number[] = [];
      const push = (a: import("three").Vector3, b: import("three").Vector3) => seg.push(a.x, a.y, a.z, b.x, b.y, b.z);
      const origin = new THREE.Vector3();
      nodes.forEach((n) => {
        if (n.ring === 0) push(origin, n.v);
        else {
          const inner = nodes.filter((m) => m.ring === n.ring - 1);
          inner.sort((p, q) => p.v.distanceTo(n.v) - q.v.distanceTo(n.v));
          push(inner[0].v, n.v);
        }
      });
      rings.forEach((_, ri) => {
        const ring = nodes.filter((m) => m.ring === ri);
        ring.forEach((n, i) => push(n.v, ring[(i + 1) % ring.length].v));
      });
      const linkGeo = new THREE.BufferGeometry();
      linkGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
      const linkMat = new THREE.LineBasicMaterial({ color: 0xa38b62, transparent: true, opacity: 0.32 });
      const links = new THREE.LineSegments(linkGeo, linkMat);
      group.add(links);
      const totalVerts = seg.length / 3;
      linkGeo.setDrawRange(0, reduced ? totalVerts : 0);

      // Faint generation rings
      rings.forEach((ring) => {
        const pts = Array.from({ length: 129 }, (_, i) => {
          const a = (i / 128) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(a) * ring.r, 0, Math.sin(a) * ring.r);
        });
        const g = new THREE.BufferGeometry().setFromPoints(pts);
        group.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xf2f0e9, transparent: true, opacity: 0.07 })));
      });

      // Travelling signals along links (value flowing through the ecosystem)
      const SIGNALS = 14;
      const sigPos = new Float32Array(SIGNALS * 3);
      const sigGeo = new THREE.BufferGeometry();
      sigGeo.setAttribute("position", new THREE.BufferAttribute(sigPos, 3));
      const sigMat = new THREE.PointsMaterial({ color: 0xd9c49a, size: 0.07, transparent: true, opacity: 0.95 });
      if (!reduced) group.add(new THREE.Points(sigGeo, sigMat));
      const signals = Array.from({ length: SIGNALS }, () => ({ s: Math.floor(rand() * (totalVerts / 2)), t: rand(), sp: 0.15 + rand() * 0.25 }));

      // Sizing
      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        camera.position.z = w / h < 1 ? 15 : 11.5;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // Pointer parallax (desktop)
      const target = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        target.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
        target.y = (e.clientY / window.innerHeight - 0.5) * 0.3;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !reduced) loop();
      });
      io.observe(el);

      const timer = new THREE.Timer();
      let raf = 0;
      let drawn = 0;
      const tmpA = new THREE.Vector3();
      const tmpB = new THREE.Vector3();
      const render = () => renderer.render(scene, camera);
      const loop = () => {
        cancelAnimationFrame(raf);
        const step = (ts: number) => {
          if (!visible) return;
          timer.update(ts);
          const dt = Math.min(timer.getDelta(), 0.05);
          const t = timer.getElapsed();
          group.rotation.y += dt * 0.045;
          core.rotation.y = t * 0.3;
          coreFrame.rotation.y = -t * 0.18;
          camera.position.x += (target.x * 3 - camera.position.x) * 0.03;
          camera.position.y += (5.2 - target.y * 2 - camera.position.y) * 0.03;
          camera.lookAt(0, 0, 0);
          if (drawn < totalVerts) {
            drawn = Math.min(totalVerts, drawn + dt * 90);
            linkGeo.setDrawRange(0, Math.floor(drawn / 2) * 2);
          }
          const arr = linkGeo.attributes.position.array as Float32Array;
          signals.forEach((s, i) => {
            s.t += dt * s.sp;
            if (s.t > 1) {
              s.t = 0;
              s.s = Math.floor(Math.random() * (totalVerts / 2));
            }
            tmpA.fromArray(arr, s.s * 6);
            tmpB.fromArray(arr, s.s * 6 + 3);
            tmpA.lerp(tmpB, s.t).toArray(sigPos, i * 3);
          });
          sigGeo.attributes.position.needsUpdate = true;
          render();
          raf = requestAnimationFrame(step);
        };
        timer.update(performance.now());
        raf = requestAnimationFrame(step);
      };
      if (reduced) render();
      else loop();

      cleanup = () => {
        cancelAnimationFrame(raf);
        timer.dispose();
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onPointer);
        scene.traverse((o) => {
          const m = o as import("three").Mesh;
          m.geometry?.dispose();
          const mat = m.material as import("three").Material | import("three").Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Defer until near the viewport.
    const gate = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          gate.disconnect();
          start().catch(() => setFailed(true));
        }
      },
      { rootMargin: "300px" },
    );
    gate.observe(el);

    return () => {
      disposed = true;
      gate.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    <div ref={host} className={className || "relative"} aria-hidden>
      {failed ? <StaticNetwork /> : null}
    </div>
  );
}

/** SVG fallback when WebGL is unavailable. */
function StaticNetwork() {
  const rings = [60, 110, 165, 220];
  return (
    <svg viewBox="-260 -160 520 320" className="h-full w-full" fill="none">
      {rings.map((r) => (
        <ellipse key={r} rx={r} ry={r * 0.42} stroke="rgba(242,240,233,0.1)" />
      ))}
      {rings.map((r, ri) =>
        Array.from({ length: 6 + ri * 5 }, (_, i) => {
          const t = (i / (6 + ri * 5)) * Math.PI * 2;
          return <rect key={`${r}${i}`} x={Math.cos(t) * r - 2} y={Math.sin(t) * r * 0.42 - 2} width="4" height="4" fill="#F2F0E9" opacity="0.8" />;
        }),
      )}
      <rect x="-8" y="-8" width="16" height="16" fill="#A38B62" />
    </svg>
  );
}
