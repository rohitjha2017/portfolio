import { useEffect, useRef } from "react";

/**
 * AnimatedBackground
 * A quiet neuron/circuit-trace network that drifts behind the hero.
 * Nodes sit on a loosely-jittered grid (reads as "engineered", not random),
 * thin traces connect nearby nodes, and every so often a bright pulse
 * travels along one trace — a signal firing across the board.
 *
 * Usage:
 *   <div className="relative">
 *     <AnimatedBackground />
 *     <div className="relative z-10"> ...your existing hero content... </div>
 *   </div>
 *
 * The canvas is `position: fixed`, sits behind everything (z-index -1),
 * and is fully transparent so your existing dark navy page background
 * shows through underneath it.
 */
export default function AnimatedBackground({
  nodeColor = "96, 165, 250", // blue-400, as "r, g, b"
  lineColor = "59, 130, 246", // blue-500
  pulseColor = "165, 214, 255", // brighter signal color
  density = 46, // approx number of nodes on a 1920x1080 canvas
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width, height, dpr;
    let nodes = [];
    let edges = [];
    let pulses = [];
    let rafId;
    let lastPulseAt = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNetwork();
    }

    function buildNetwork() {
      const area = width * height;
      const targetCount = Math.max(
        18,
        Math.round((density * area) / (1920 * 1080))
      );
      const cols = Math.ceil(Math.sqrt((targetCount * width) / height));
      const rows = Math.ceil(targetCount / cols);
      const cellW = width / cols;
      const cellH = height / rows;

      nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = (Math.random() - 0.5) * cellW * 0.6;
          const jitterY = (Math.random() - 0.5) * cellH * 0.6;
          nodes.push({
            x: c * cellW + cellW / 2 + jitterX,
            y: r * cellH + cellH / 2 + jitterY,
            baseX: c * cellW + cellW / 2 + jitterX,
            baseY: r * cellH + cellH / 2 + jitterY,
            phase: Math.random() * Math.PI * 2,
            speed: 0.15 + Math.random() * 0.25,
            radius: 1.1 + Math.random() * 1.4,
          });
        }
      }

      // connect each node to its 2-3 nearest neighbors
      edges = [];
      const maxDist = Math.max(cellW, cellH) * 1.6;
      for (let i = 0; i < nodes.length; i++) {
        const distances = [];
        for (let j = 0; j < nodes.length; j++) {
          if (i === j) continue;
          const dx = nodes[i].baseX - nodes[j].baseX;
          const dy = nodes[i].baseY - nodes[j].baseY;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) distances.push([j, d]);
        }
        distances.sort((a, b) => a[1] - b[1]);
        distances.slice(0, 3).forEach(([j, d]) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (!edges.some((e) => e.key === key)) {
            edges.push({ key, a: i, b: j, dist: d });
          }
        });
      }
    }

    function spawnPulse(now) {
      if (!edges.length) return;
      const edge = edges[Math.floor(Math.random() * edges.length)];
      const forward = Math.random() > 0.5;
      pulses.push({
        edge,
        t: 0,
        forward,
        startedAt: now,
        duration: 900 + Math.random() * 700,
      });
    }

    function draw(now) {
      ctx.clearRect(0, 0, width, height);

      // drift nodes gently
      for (const n of nodes) {
        if (!prefersReducedMotion) {
          n.x = n.baseX + Math.sin(now / 1800 + n.phase) * 6 * n.speed;
          n.y = n.baseY + Math.cos(now / 2200 + n.phase) * 6 * n.speed;
        }
      }

      // traces
      ctx.lineWidth = 1;
      for (const e of edges) {
        const a = nodes[e.a];
        const b = nodes[e.b];
        const opacity = Math.max(0.03, 0.14 - e.dist / 4000);
        ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // nodes
      for (const n of nodes) {
        const pulseGlow = 0.9 + Math.sin(now / 900 + n.phase) * 0.1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * pulseGlow, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nodeColor}, 0.55)`;
        ctx.fill();
      }

      // traveling signal pulses
      if (!prefersReducedMotion) {
        pulses = pulses.filter((p) => now - p.startedAt < p.duration);
        for (const p of pulses) {
          const t = (now - p.startedAt) / p.duration;
          const a = nodes[p.forward ? p.edge.a : p.edge.b];
          const b = nodes[p.forward ? p.edge.b : p.edge.a];
          const x = a.x + (b.x - a.x) * t;
          const y = a.y + (b.y - a.y) * t;
          const fade = Math.sin(Math.PI * t); // fade in and out along the trip

          const grad = ctx.createRadialGradient(x, y, 0, x, y, 8);
          grad.addColorStop(0, `rgba(${pulseColor}, ${0.9 * fade})`);
          grad.addColorStop(1, `rgba(${pulseColor}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x, y, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${pulseColor}, ${fade})`;
          ctx.fill();
        }

        if (now - lastPulseAt > 450) {
          if (Math.random() > 0.4) spawnPulse(now);
          lastPulseAt = now;
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, [nodeColor, lineColor, pulseColor, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        background: "transparent",
      }}
    />
  );
}
