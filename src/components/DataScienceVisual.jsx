import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';

const MODES = [
  { id: 'graph', label: 'Feature Graph' },
  { id: 'clusters', label: 'Cluster Space' },
  { id: 'regression', label: 'Regression Fit' },
];

// Deterministic pseudo-random generator for stable visual geometry
function seededValue(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function DataScienceVisual() {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const [mode, setMode] = useState('graph');
  const [paused, setPaused] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;

    // Generate 34 computational nodes with cluster assignments
    const nodes = Array.from({ length: 34 }, (_, i) => {
      const cluster = i % 3;
      const centers = [
        { cx: 0.28, cy: 0.36 },
        { cx: 0.68, cy: 0.34 },
        { cx: 0.52, cy: 0.72 },
      ];
      const baseAngle = seededValue(i * 3 + 1) * Math.PI * 2;
      const spread = 0.08 + seededValue(i * 5 + 2) * 0.14;

      return {
        id: i,
        cluster,
        gx: 0.12 + seededValue(i * 7 + 3) * 0.76,
        gy: 0.14 + seededValue(i * 11 + 4) * 0.72,
        cx: centers[cluster].cx + Math.cos(baseAngle) * spread,
        cy: centers[cluster].cy + Math.sin(baseAngle) * spread * 0.85,
        rx: 0.1 + (i / 33) * 0.8,
        ryOffset: (seededValue(i * 13 + 5) - 0.5) * 0.18,
        radius: 2.2 + seededValue(i * 17 + 6) * 2.2,
        phase: seededValue(i * 19 + 7) * Math.PI * 2,
        speed: 0.4 + seededValue(i * 23 + 8) * 0.55,
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;

    const renderFrame = () => {
      if (!paused) {
        time += 0.012;
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle coordinate axes & grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      const cols = 6;
      const rows = 4;
      for (let c = 1; c < cols; c++) {
        const x = (width / cols) * c;
        ctx.beginPath();
        ctx.moveTo(x, 12);
        ctx.lineTo(x, height - 12);
        ctx.stroke();
      }
      for (let r = 1; r < rows; r++) {
        const y = (height / rows) * r;
        ctx.beginPath();
        ctx.moveTo(12, y);
        ctx.lineTo(width - 12, y);
        ctx.stroke();
      }

      // Compute node coordinates for the active mode
      const coords = nodes.map((node) => {
        const driftX = Math.sin(time * node.speed + node.phase) * 6;
        const driftY = Math.cos(time * node.speed * 0.85 + node.phase) * 5;

        let tx;
        let ty;
        if (mode === 'clusters') {
          tx = node.cx * width + driftX * 0.7;
          ty = node.cy * height + driftY * 0.7;
        } else if (mode === 'regression') {
          const curveY = 0.78 - 0.56 * node.rx - Math.sin(node.rx * Math.PI) * 0.08;
          tx = node.rx * width + driftX * 0.35;
          ty = (curveY + node.ryOffset) * height + driftY * 0.45;
        } else {
          tx = node.gx * width + driftX;
          ty = node.gy * height + driftY;
        }

        // Gentle pointer repulsion/attraction highlight
        if (pointerRef.current.active) {
          const dx = tx - pointerRef.current.x;
          const dy = ty - pointerRef.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 95 && dist > 1) {
            const push = ((95 - dist) / 95) * 10;
            tx += (dx / dist) * push;
            ty += (dy / dist) * push;
          }
        }

        return { ...node, x: tx, y: ty };
      });

      // Mode-specific overlays
      if (mode === 'clusters') {
        const clusterCenters = [
          { x: 0.28 * width, y: 0.36 * height, color: 'rgba(59, 130, 246, 0.14)' },
          { x: 0.68 * width, y: 0.34 * height, color: 'rgba(139, 92, 246, 0.14)' },
          { x: 0.52 * width, y: 0.72 * height, color: 'rgba(56, 189, 248, 0.12)' },
        ];
        clusterCenters.forEach((center) => {
          ctx.beginPath();
          ctx.arc(center.x, center.y, Math.min(width, height) * 0.17, 0, Math.PI * 2);
          ctx.fillStyle = center.color;
          ctx.fill();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
          ctx.stroke();
          ctx.setLineDash([]);
        });
      }

      if (mode === 'regression') {
        // Draw confidence band and smooth regression curve
        ctx.beginPath();
        for (let step = 0; step <= 40; step++) {
          const t = step / 40;
          const px = (0.08 + t * 0.84) * width;
          const py = (0.78 - 0.56 * (0.08 + t * 0.84) - Math.sin((0.08 + t * 0.84) * Math.PI) * 0.08) * height;
          if (step === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const grad = ctx.createLinearGradient(0, height, width, 0);
        grad.addColorStop(0, 'rgba(59, 130, 246, 0.75)');
        grad.addColorStop(1, 'rgba(139, 92, 246, 0.85)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Residual stems from points to fitted curve
        coords.forEach((pt) => {
          const curveY = (0.78 - 0.56 * pt.rx - Math.sin(pt.rx * Math.PI) * 0.08) * height;
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(pt.x, curveY);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      } else {
        // Draw weighted edges between neighboring nodes
        const maxDist = mode === 'clusters' ? 88 : 112;
        for (let i = 0; i < coords.length; i++) {
          for (let j = i + 1; j < coords.length; j++) {
            if (mode === 'clusters' && coords[i].cluster !== coords[j].cluster) continue;
            const dx = coords[i].x - coords[j].x;
            const dy = coords[i].y - coords[j].y;
            const dist = Math.hypot(dx, dy);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.28;
              ctx.beginPath();
              ctx.moveTo(coords[i].x, coords[i].y);
              ctx.lineTo(coords[j].x, coords[j].y);
              ctx.strokeStyle =
                coords[i].cluster === 1
                  ? `rgba(139, 92, 246, ${alpha})`
                  : `rgba(96, 165, 250, ${alpha})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
      }

      // Draw data nodes
      coords.forEach((pt) => {
        const colors = ['#60A5FA', '#A78BFA', '#38BDF8'];
        const fill = colors[pt.cluster];

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();

        if (pointerRef.current.active) {
          const dist = Math.hypot(pt.x - pointerRef.current.x, pt.y - pointerRef.current.y);
          if (dist < 60) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.radius + 4, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(renderFrame);
    };

    animationId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [mode, paused]);

  return (
    <div className="relative rounded-2xl border border-white/[0.09] bg-[#0B0E15]/90 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.45)] overflow-hidden">
      {/* Top Computational Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300">
            Interactive Data Space
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            role="tablist"
            aria-label="Visualization mode"
            className="flex items-center rounded-lg border border-white/[0.08] bg-[#07090E] p-0.5"
          >
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                onClick={() => setMode(m.id)}
                className={`px-2 py-1 rounded-md font-mono text-[10px] transition-colors ${
                  mode === m.id
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume visualization' : 'Pause visualization'}
            className="p-1.5 rounded-lg border border-white/[0.08] bg-[#07090E] text-zinc-400 hover:text-white transition-colors"
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* Interactive Canvas */}
      <div
        className="relative h-56 sm:h-64 w-full mt-2 rounded-xl bg-[#07090F] border border-white/[0.05] overflow-hidden cursor-crosshair"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onMouseLeave={() => {
          pointerRef.current.active = false;
        }}
      >
        <canvas
          ref={canvasRef}
          className="block w-full h-full"
          aria-label="Interactive computational visualization showing data nodes, clusters, and regression curve"
        />

        {/* Subtle Coordinate Watermark */}
        <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-zinc-500">
          <span>
            {mode === 'graph' && 'mode: feature_topology(n=34)'}
            {mode === 'clusters' && 'mode: k_clusters(k=3)'}
            {mode === 'regression' && 'mode: smooth_fit(residuals)'}
          </span>
          <span className="hidden sm:inline">Hover to interact</span>
        </div>
      </div>
    </div>
  );
}
