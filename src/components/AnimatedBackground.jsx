// import { useEffect, useRef } from "react";

// /**
//  * AnimatedBackground
//  * A quiet neuron/circuit-trace network that drifts behind the hero.
//  * Nodes sit on a loosely-jittered grid (reads as "engineered", not random),
//  * thin traces connect nearby nodes, and every so often a bright pulse
//  * travels along one trace — a signal firing across the board.
//  *
//  * Usage:
//  *   <div className="relative">
//  *     <AnimatedBackground />
//  *     <div className="relative z-10"> ...your existing hero content... </div>
//  *   </div>
//  *
//  * The canvas is `position: fixed`, sits behind everything (z-index -1),
//  * and is fully transparent so your existing dark navy page background
//  * shows through underneath it.
//  */
// export default function AnimatedBackground({
//   nodeColor = "96, 165, 250", // blue-400, as "r, g, b"
//   lineColor = "59, 130, 246", // blue-500
//   pulseColor = "165, 214, 255", // brighter signal color
//   density = 46, // approx number of nodes on a 1920x1080 canvas
// }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     let width, height, dpr;
//     let nodes = [];
//     let edges = [];
//     let pulses = [];
//     let rafId;
//     let lastPulseAt = 0;

//     function resize() {
//       dpr = Math.min(window.devicePixelRatio || 1, 2);
//       width = canvas.clientWidth;
//       height = canvas.clientHeight;
//       canvas.width = width * dpr;
//       canvas.height = height * dpr;
//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       buildNetwork();
//     }

//     function buildNetwork() {
//       const area = width * height;
//       const targetCount = Math.max(
//         18,
//         Math.round((density * area) / (1920 * 1080))
//       );
//       const cols = Math.ceil(Math.sqrt((targetCount * width) / height));
//       const rows = Math.ceil(targetCount / cols);
//       const cellW = width / cols;
//       const cellH = height / rows;

//       nodes = [];
//       for (let r = 0; r < rows; r++) {
//         for (let c = 0; c < cols; c++) {
//           const jitterX = (Math.random() - 0.5) * cellW * 0.6;
//           const jitterY = (Math.random() - 0.5) * cellH * 0.6;
//           nodes.push({
//             x: c * cellW + cellW / 2 + jitterX,
//             y: r * cellH + cellH / 2 + jitterY,
//             baseX: c * cellW + cellW / 2 + jitterX,
//             baseY: r * cellH + cellH / 2 + jitterY,
//             phase: Math.random() * Math.PI * 2,
//             speed: 0.15 + Math.random() * 0.25,
//             radius: 1.1 + Math.random() * 1.4,
//           });
//         }
//       }

//       // connect each node to its 2-3 nearest neighbors
//       edges = [];
//       const maxDist = Math.max(cellW, cellH) * 1.6;
//       for (let i = 0; i < nodes.length; i++) {
//         const distances = [];
//         for (let j = 0; j < nodes.length; j++) {
//           if (i === j) continue;
//           const dx = nodes[i].baseX - nodes[j].baseX;
//           const dy = nodes[i].baseY - nodes[j].baseY;
//           const d = Math.hypot(dx, dy);
//           if (d < maxDist) distances.push([j, d]);
//         }
//         distances.sort((a, b) => a[1] - b[1]);
//         distances.slice(0, 3).forEach(([j, d]) => {
//           const key = i < j ? `${i}-${j}` : `${j}-${i}`;
//           if (!edges.some((e) => e.key === key)) {
//             edges.push({ key, a: i, b: j, dist: d });
//           }
//         });
//       }
//     }

//     function spawnPulse(now) {
//       if (!edges.length) return;
//       const edge = edges[Math.floor(Math.random() * edges.length)];
//       const forward = Math.random() > 0.5;
//       pulses.push({
//         edge,
//         t: 0,
//         forward,
//         startedAt: now,
//         duration: 900 + Math.random() * 700,
//       });
//     }

//     function draw(now) {
//       ctx.clearRect(0, 0, width, height);

//       // drift nodes gently
//       for (const n of nodes) {
//         if (!prefersReducedMotion) {
//           n.x = n.baseX + Math.sin(now / 1800 + n.phase) * 6 * n.speed;
//           n.y = n.baseY + Math.cos(now / 2200 + n.phase) * 6 * n.speed;
//         }
//       }

//       // traces
//       ctx.lineWidth = 1;
//       for (const e of edges) {
//         const a = nodes[e.a];
//         const b = nodes[e.b];
//         const opacity = Math.max(0.03, 0.14 - e.dist / 4000);
//         ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`;
//         ctx.beginPath();
//         ctx.moveTo(a.x, a.y);
//         ctx.lineTo(b.x, b.y);
//         ctx.stroke();
//       }

//       // nodes
//       for (const n of nodes) {
//         const pulseGlow = 0.9 + Math.sin(now / 900 + n.phase) * 0.1;
//         ctx.beginPath();
//         ctx.arc(n.x, n.y, n.radius * pulseGlow, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(${nodeColor}, 0.55)`;
//         ctx.fill();
//       }

//       // traveling signal pulses
//       if (!prefersReducedMotion) {
//         pulses = pulses.filter((p) => now - p.startedAt < p.duration);
//         for (const p of pulses) {
//           const t = (now - p.startedAt) / p.duration;
//           const a = nodes[p.forward ? p.edge.a : p.edge.b];
//           const b = nodes[p.forward ? p.edge.b : p.edge.a];
//           const x = a.x + (b.x - a.x) * t;
//           const y = a.y + (b.y - a.y) * t;
//           const fade = Math.sin(Math.PI * t); // fade in and out along the trip

//           const grad = ctx.createRadialGradient(x, y, 0, x, y, 8);
//           grad.addColorStop(0, `rgba(${pulseColor}, ${0.9 * fade})`);
//           grad.addColorStop(1, `rgba(${pulseColor}, 0)`);
//           ctx.fillStyle = grad;
//           ctx.beginPath();
//           ctx.arc(x, y, 8, 0, Math.PI * 2);
//           ctx.fill();

//           ctx.beginPath();
//           ctx.arc(x, y, 1.6, 0, Math.PI * 2);
//           ctx.fillStyle = `rgba(${pulseColor}, ${fade})`;
//           ctx.fill();
//         }

//         if (now - lastPulseAt > 450) {
//           if (Math.random() > 0.4) spawnPulse(now);
//           lastPulseAt = now;
//         }
//       }

//       rafId = requestAnimationFrame(draw);
//     }

//     resize();
//     window.addEventListener("resize", resize);
//     rafId = requestAnimationFrame(draw);

//     return () => {
//       window.removeEventListener("resize", resize);
//       cancelAnimationFrame(rafId);
//     };
//   }, [nodeColor, lineColor, pulseColor, density]);

//   return (
//     <canvas
//       ref={canvasRef}
//       aria-hidden="true"
//       style={{
//         position: "fixed",
//         inset: 0,
//         width: "100vw",
//         height: "100vh",
//         zIndex: 0,
//         pointerEvents: "none",
//         background: "transparent",
//       }}
//     />
//   );
// }





// new design









import { useEffect, useRef } from "react";

export default function AnimatedBackground({
  nodeColor = "255, 170, 100",   // warm amber nodes
  lineColor = "255, 115, 40",    // ember orange traces
  pulseColor = "255, 232, 200",  // hot cream signal
  glowColor = "255, 110, 30",    // orange bloom
  density = 40,                  // approx nodes on a 1920x1080 canvas
  horizonGlow = true,            // breathing ember glow along the bottom edge
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width, height, dpr, rafId;
    let nodes = [];
    let edges = [];
    let pulses = [];
    let lastPulseAt = 0;
    let nodeSprite, pulseSprite;

    // Pre-rendered soft radial glow, reused for every node and pulse.
    // Much cheaper than creating a new gradient every frame.
    function makeSprite(color, size) {
      const c = document.createElement("canvas");
      c.width = c.height = size * 2;
      const g = c.getContext("2d");
      const grad = g.createRadialGradient(size, size, 0, size, size, size);
      grad.addColorStop(0, `rgba(${color}, 1)`);
      grad.addColorStop(0.2, `rgba(${color}, 0.5)`);
      grad.addColorStop(0.55, `rgba(${color}, 0.12)`);
      grad.addColorStop(1, `rgba(${color}, 0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, size * 2, size * 2);
      return c;
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodeSprite = makeSprite(glowColor, 14);
      pulseSprite = makeSprite(pulseColor, 18);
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
          const hub = Math.random() < 0.12; // a few brighter "hub" nodes
          const bx = c * cellW + cellW / 2 + jitterX;
          const by = r * cellH + cellH / 2 + jitterY;
          nodes.push({
            x: bx,
            y: by,
            baseX: bx,
            baseY: by,
            phase: Math.random() * Math.PI * 2,
            speed: 0.15 + Math.random() * 0.25,
            radius: hub ? 1.8 + Math.random() * 0.6 : 0.9 + Math.random() * 0.9,
            hub,
          });
        }
      }

      // connect each node to its nearest neighbors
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
      // bias pulses toward hub nodes so light seems to flow through the core
      const edge = edges[Math.floor(Math.random() * edges.length)];
      pulses.push({
        edge,
        forward: Math.random() > 0.5,
        startedAt: now,
        duration: 1100 + Math.random() * 800,
      });
    }

    function pointOnEdge(p, t) {
      const a = nodes[p.forward ? p.edge.a : p.edge.b];
      const b = nodes[p.forward ? p.edge.b : p.edge.a];
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }

    function drawHorizonGlow(now) {
      // a wide ember bloom rising from the bottom edge, like the
      // orange light band under each section of the reference design
      const breathe = 0.28 + Math.sin(now / 2600) * 0.04;
      const r = width * 0.6;
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      grad.addColorStop(0, `rgba(${glowColor}, ${breathe})`);
      grad.addColorStop(0.45, `rgba(${glowColor}, ${breathe * 0.35})`);
      grad.addColorStop(1, `rgba(${glowColor}, 0)`);
      ctx.save();
      ctx.translate(width / 2, height);
      ctx.scale(1, 0.4);
      ctx.fillStyle = grad;
      ctx.fillRect(-r, -r, r * 2, r);
      ctx.restore();
    }

    function draw(now) {
      ctx.clearRect(0, 0, width, height);

      if (horizonGlow) drawHorizonGlow(now);

      // drift nodes gently
      if (!reduceMotion) {
        for (const n of nodes) {
          n.x = n.baseX + Math.sin(now / 1800 + n.phase) * 6 * n.speed;
          n.y = n.baseY + Math.cos(now / 2200 + n.phase) * 6 * n.speed;
        }
      }

      // traces: fade with distance, slightly brighter near the bottom
      ctx.lineWidth = 1;
      for (const e of edges) {
        const a = nodes[e.a];
        const b = nodes[e.b];
        const midY = (a.y + b.y) / 2;
        const warmth = 0.7 + 0.3 * (midY / height);
        const opacity = Math.max(0.04, (0.2 - e.dist / 3500)) * warmth;
        ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // nodes with additive glow
      ctx.globalCompositeOperation = "lighter";
      for (const n of nodes) {
        const twinkle = 0.85 + Math.sin(now / 900 + n.phase) * 0.15;
        const s = (n.hub ? 9 : 5) * twinkle;
        ctx.globalAlpha = n.hub ? 0.9 : 0.5;
        ctx.drawImage(nodeSprite, n.x - s, n.y - s, s * 2, s * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      // solid cores on top
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * (0.9 + Math.sin(now / 900 + n.phase) * 0.1), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nodeColor}, ${n.hub ? 0.95 : 0.6})`;
        ctx.fill();
      }

      // traveling signal pulses with a short fading tail
      if (!reduceMotion) {
        pulses = pulses.filter((p) => now - p.startedAt < p.duration);

        ctx.globalCompositeOperation = "lighter";
        for (const p of pulses) {
          const t = (now - p.startedAt) / p.duration;
          const fade = Math.sin(Math.PI * t);

          // tail: a few ghost points behind the head
          for (let i = 4; i >= 1; i--) {
            const tt = Math.max(0, t - i * 0.025);
            const tp = pointOnEdge(p, tt);
            const s = 7 - i;
            ctx.globalAlpha = fade * (0.35 - i * 0.06);
            ctx.drawImage(pulseSprite, tp.x - s, tp.y - s, s * 2, s * 2);
          }

          // head: bright glow plus hot core
          const head = pointOnEdge(p, t);
          ctx.globalAlpha = 0.95 * fade;
          ctx.drawImage(pulseSprite, head.x - 11, head.y - 11, 22, 22);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";

        for (const p of pulses) {
          const t = (now - p.startedAt) / p.duration;
          const head = pointOnEdge(p, t);
          ctx.beginPath();
          ctx.arc(head.x, head.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${pulseColor}, ${Math.sin(Math.PI * t)})`;
          ctx.fill();
        }

        if (now - lastPulseAt > 380) {
          if (Math.random() > 0.35) spawnPulse(now);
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
  }, [nodeColor, lineColor, pulseColor, glowColor, density, horizonGlow]);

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




// new design






