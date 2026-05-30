"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const LINE = "rgba(202, 138, 4, ";
const NODE_FILL = "rgba(234, 179, 8, 0.75)";
const NODE_RING = "rgba(184, 134, 11, 0.45)";

const DATA_LABELS = [
  "SELECT",
  "μ",
  "σ²",
  "λ",
  "df.shape",
  "0.94",
  "R²",
  "ETL",
  "θ",
  "p-value",
  "Σ",
  "numpy",
  "Spark",
  "JOIN",
  "loss",
  "epoch",
  "AUC",
  "df.groupby",
];

function inTextSafeZone(
  x: number,
  y: number,
  cx: number,
  cy: number,
  radius: number
) {
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy < radius * radius;
}

export function DataNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let nodes: Node[] = [];
    const nodeCount = 55;
    const connectionDist = 150;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initNodes = () => {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const safeR = Math.min(canvas.width, canvas.height) * 0.22;

      nodes = [];
      let attempts = 0;
      while (nodes.length < nodeCount && attempts < nodeCount * 25) {
        attempts++;
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        if (inTextSafeZone(x, y, cx, cy, safeR)) continue;
        nodes.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: 1.5 + Math.random() * 2,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const safeR = Math.min(canvas.width, canvas.height) * 0.22;

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        if (inTextSafeZone(node.x, node.y, cx, cy, safeR)) {
          const angle = Math.atan2(node.y - cy, node.x - cx);
          node.x = cx + Math.cos(angle) * (safeR + 15);
          node.y = cy + Math.sin(angle) * (safeR + 15);
        }
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.32;
            ctx.beginPath();
            ctx.strokeStyle = `${LINE}${alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = NODE_FILL;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + 3, 0, Math.PI * 2);
        ctx.strokeStyle = NODE_RING;
        ctx.stroke();
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    initNodes();
    draw();

    const onResize = () => {
      resize();
      initNodes();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full opacity-[0.65]"
    />
  );
}

/** Labels float on left/right edges only — not over hero text */
export function FloatingDataLabels() {
  const edgePositions = [
    { left: "4%", top: "12%" },
    { left: "7%", top: "28%" },
    { left: "3%", top: "45%" },
    { left: "8%", top: "62%" },
    { left: "5%", top: "78%" },
    { left: "92%", top: "15%" },
    { left: "88%", top: "32%" },
    { left: "93%", top: "48%" },
    { left: "90%", top: "65%" },
    { left: "91%", top: "82%" },
    { left: "4%", top: "88%" },
    { left: "94%", top: "8%" },
    { left: "6%", top: "52%" },
    { left: "89%", top: "38%" },
    { left: "3%", top: "35%" },
    { left: "92%", top: "55%" },
    { left: "7%", top: "70%" },
    { left: "91%", top: "72%" },
  ];

  return (
    <div className="data-labels-layer" aria-hidden="true">
      {DATA_LABELS.map((label, i) => {
        const pos = edgePositions[i % edgePositions.length];
        return (
          <span
            key={label}
            className="data-label"
            style={{
              left: pos.left,
              top: pos.top,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${12 + (i % 4) * 2}s`,
            }}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}

export function MiniChartBars() {
  const bars = [40, 65, 45, 80, 55, 70, 50, 90, 60, 75, 48, 85];

  return (
    <div className="chart-bars-layer" aria-hidden="true">
      {bars.map((h, i) => (
        <div
          key={i}
          className="chart-bar"
          style={{
            height: `${h}%`,
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
}
