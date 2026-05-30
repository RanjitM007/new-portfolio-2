"use client";

import { motion } from "framer-motion";

export interface BainAnimProps {
  active: boolean;
  side: "left" | "right";
  technologies: readonly string[];
}

const SKY = "#38bdf8";
const GOLD = "#d4a853";
const EMERALD = "#34d399";

const PLATFORM_NODES = [
  { id: "adls", label: "ADLS", angle: -120 },
  { id: "dbx", label: "DBX", angle: -40 },
  { id: "api", label: "API", angle: 35 },
  { id: "sql", label: "SQL", angle: 115 },
  { id: "cicd", label: "CI/CD", angle: 195 },
] as const;

const METRICS = ["Lakehouse", "CI/CD", "Scale", "Impact"] as const;

function SectionFade({
  active,
  children,
  className = "",
}: {
  active: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`relative w-full overflow-hidden ${className}`}
      animate={{ opacity: active ? 1 : 0.07 }}
      transition={{ duration: 0.45 }}
    >
      {children}
    </motion.div>
  );
}

/** Loss bowl minimum — inspired by Imperial gradient descent viz */
const LOSS_MIN = { x: 158, y: 138 };
const CONTOUR_LEVELS = 10;
const DESCENT_STEPS: readonly [number, number][] = [
  [22, 28],
  [38, 42],
  [54, 56],
  [72, 70],
  [90, 86],
  [108, 102],
  [124, 116],
  [140, 128],
  [152, 135],
];

function contourEllipse(level: number) {
  const t = level / CONTOUR_LEVELS;
  const rx = 18 + t * 72;
  const ry = 14 + t * 52;
  return { rx, ry };
}

/**
 * Animation 1 (top) — ML gradient descent: contour loss + descent path + wireframe bowl
 * @see https://aero-learn.imperial.ac.uk/vis/Machine%20Learning/gradient_descent_3d.html
 */
export function BainGradientDecentAnimation({ active }: BainAnimProps) {
  const pathD = DESCENT_STEPS.map(([x, y], i) =>
    `${i === 0 ? "M" : "L"}${x},${y}`
  ).join(" ");

  const scatterX = [28, 45, 62, 78, 95, 112, 128];
  const scatterY = [42, 38, 52, 48, 62, 58, 72];

  return (
    <SectionFade
      active={active}
      className="flex min-h-[200px] w-full items-center justify-center py-1"
    >
      <svg
        className="mx-auto h-[195px] w-full max-w-full sm:max-w-[280px]"
        viewBox="0 0 280 200"
        aria-label="Gradient descent loss landscape animation"
      >
        {/* Mini 3D wireframe bowl (background) */}
        <g opacity="0.35">
          {Array.from({ length: 7 }, (_, row) => {
            const depth = row / 6;
            const cx = 210 - depth * 8;
            const cy = 55 + depth * 14;
            const rx = 28 + depth * 22;
            const ry = 8 + depth * 4;
            return (
              <ellipse
                key={`wf-${row}`}
                cx={cx}
                cy={cy}
                rx={rx}
                ry={ry}
                fill="none"
                stroke={SKY}
                strokeWidth="0.6"
              />
            );
          })}
          {Array.from({ length: 6 }, (_, i) => {
            const t = i / 5;
            return (
              <line
                key={`wg-${i}`}
                x1={180 + t * 35}
                y1={48 + t * 70}
                x2={230 - t * 15}
                y2={42 + t * 75}
                stroke={SKY}
                strokeWidth="0.5"
                opacity="0.5"
              />
            );
          })}
        </g>

        {/* Contour plot — loss levels */}
        <g>
          {Array.from({ length: CONTOUR_LEVELS }, (_, level) => {
            const { rx, ry } = contourEllipse(level + 1);
            return (
              <ellipse
                key={level}
                cx={LOSS_MIN.x}
                cy={LOSS_MIN.y}
                rx={rx}
                ry={ry}
                fill="none"
                stroke={SKY}
                strokeWidth="0.7"
                opacity={0.15 + (level / CONTOUR_LEVELS) * 0.45}
              />
            );
          })}
          <text x={LOSS_MIN.x + 4} y={LOSS_MIN.y + 52} fill="var(--muted)" fontSize="8">
            loss
          </text>
          <text x={18} y={188} fill="var(--muted)" fontSize="9" fontStyle="italic">
            θ₀
          </text>
          <text x={168} y={12} fill="var(--muted)" fontSize="9" fontStyle="italic">
            θ₁
          </text>
        </g>

        {/* Descent path */}
        <motion.path
          d={pathD}
          fill="none"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={
            active
              ? { pathLength: [0, 1, 1], opacity: [0.5, 1, 0.85] }
              : { pathLength: 0, opacity: 0.15 }
          }
          transition={{
            pathLength: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 7, repeat: Infinity },
          }}
        />

        {/* Descent dot */}
        <motion.circle
          r="5"
          fill={GOLD}
          stroke="#fff"
          strokeWidth="1"
          animate={
            active
              ? {
                  cx: DESCENT_STEPS.map(([x]) => x),
                  cy: DESCENT_STEPS.map(([, y]) => y),
                }
              : { cx: DESCENT_STEPS[0][0], cy: DESCENT_STEPS[0][1] }
          }
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            times: DESCENT_STEPS.map((_, i) => i / (DESCENT_STEPS.length - 1)),
          }}
        />

        {/* Mini linear fit panel (left) — like Imperial data + fitted line */}
        <g transform="translate(8, 24)">
          <text x="0" y="-4" fill="var(--muted)" fontSize="7">
            fit
          </text>
          {scatterX.map((x, i) => (
            <circle
              key={i}
              cx={x * 0.35}
              cy={scatterY[i] * 0.35}
              r="2.5"
              fill={SKY}
              opacity="0.7"
            />
          ))}
          <motion.line
            x1="4"
            y1="32"
            x2="52"
            y2="8"
            stroke={EMERALD}
            strokeWidth="1.5"
            animate={
              active
                ? {
                    x2: [48, 54, 50],
                    y2: [10, 6, 9],
                  }
                : {}
            }
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
        </g>
      </svg>

      <motion.p
        className="absolute bottom-0 text-[10px] font-medium text-accent"
        animate={active ? { opacity: [0.4, 1, 0.4] } : { opacity: 0.12 }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        Gradient Descent · Loss Landscape
      </motion.p>
    </SectionFade>
  );
}

/** Animation 2 (bottom) — lattice / nodes — no borders */
export function BainConsultingLatticeAnimation({
  active,
  technologies,
}: BainAnimProps) {
  const orbitR = 68;
  const cx = 110;
  const cy = 100;
  const floatLabels = technologies.slice(0, 4);

  return (
    <SectionFade
      active={active}
      className="flex min-h-[170px] items-center justify-center py-2"
    >
      <svg
        className="h-[165px] w-full max-w-[240px]"
        viewBox="0 0 220 200"
        aria-hidden
      >
        <defs>
          <linearGradient id="bainBeamStack" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={SKY} stopOpacity="0" />
            <stop offset="50%" stopColor={SKY} stopOpacity="1" />
            <stop offset="100%" stopColor={GOLD} stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {[0, 1, 2].map((ring) => (
          <motion.g
            key={ring}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
            animate={
              active
                ? { rotate: ring % 2 === 0 ? [0, 10, 0] : [0, -10, 0] }
                : { rotate: 0 }
            }
            transition={{ duration: 5 + ring, repeat: Infinity, ease: "easeInOut" }}
          >
            <polygon
              points={hexPoints(cx, cy, 30 + ring * 22)}
              fill="none"
              stroke={SKY}
              strokeWidth="1"
              opacity={active ? 0.45 : 0.1}
            />
          </motion.g>
        ))}

        <motion.circle
          cx={cx}
          cy={cy}
          r="11"
          fill={`color-mix(in srgb, ${SKY} 18%, transparent)`}
          stroke={SKY}
          strokeWidth="1.5"
          animate={
            active
              ? { r: [9, 13, 9], opacity: [0.55, 1, 0.55] }
              : { opacity: 0.12 }
          }
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.circle
          cx={cx}
          cy={cy}
          r="4"
          fill={GOLD}
          animate={active ? { scale: [1, 1.4, 1] } : {}}
          transition={{ duration: 1.6, repeat: Infinity }}
        />

        {PLATFORM_NODES.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const nx = cx + Math.cos(rad) * orbitR;
          const ny = cy + Math.sin(rad) * orbitR;
          return (
            <g key={node.id}>
              <motion.line
                x1={cx}
                y1={cy}
                x2={nx}
                y2={ny}
                stroke="url(#bainBeamStack)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                animate={
                  active
                    ? { strokeDashoffset: [0, -16], opacity: [0.25, 1, 0.25] }
                    : { opacity: 0.08 }
                }
                transition={{
                  strokeDashoffset: {
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.1,
                  },
                  opacity: { duration: 2, repeat: Infinity, delay: i * 0.16 },
                }}
              />
              <circle
                cx={nx}
                cy={ny}
                r="14"
                fill="color-mix(in srgb, var(--card) 75%, transparent)"
                stroke={i % 2 === 0 ? SKY : GOLD}
                strokeWidth="1"
              />
              <text
                x={nx}
                y={ny + 3}
                textAnchor="middle"
                fill={SKY}
                fontSize="7"
                fontWeight="700"
                fontFamily="monospace"
              >
                {node.label}
              </text>
              <motion.circle
                r="2.5"
                fill={EMERALD}
                animate={
                  active
                    ? {
                        cx: [cx, nx, cx],
                        cy: [cy, ny, cy],
                        opacity: [0, 1, 0],
                      }
                    : { cx, cy, opacity: 0 }
                }
                transition={{
                  duration: 1.9,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
              />
            </g>
          );
        })}

        {[0, 1].map((p) => (
          <motion.circle
            key={p}
            cx={cx}
            cy={cy}
            r="15"
            fill="none"
            stroke={SKY}
            strokeWidth="1"
            animate={
              active ? { r: [18, 95], opacity: [0.45, 0] } : { opacity: 0 }
            }
            transition={{
              duration: 2.6,
              repeat: Infinity,
              delay: p * 0.85,
              ease: "easeOut",
            }}
          />
        ))}
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center gap-2">
        {METRICS.map((m, i) => (
          <motion.span
            key={m}
            className="text-[8px] font-bold uppercase tracking-wider text-gold-light"
            animate={active ? { opacity: [0.12, 1, 0.12] } : { opacity: 0.06 }}
            transition={{ duration: 2.3, repeat: Infinity, delay: i * 0.28 }}
          >
            {m}
          </motion.span>
        ))}
      </div>

      {floatLabels.map((label, i) => (
        <motion.span
          key={label}
          className="pointer-events-none absolute bg-card/60 px-1.5 py-0.5 font-mono text-[8px] text-sky-200/90 backdrop-blur-sm"
          style={{
            left: `${14 + i * 20}%`,
            top: `${8 + (i % 2) * 6}%`,
          }}
          animate={
            active
              ? { opacity: [0.15, 0.9, 0.15], y: [0, -3, 0] }
              : { opacity: 0.06 }
          }
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.33 }}
        >
          {label}
        </motion.span>
      ))}
    </SectionFade>
  );
}

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(" ");
}

/** Top = gradient descent viz · Bottom = data lattice — vertical, no borders */
export function BainSplitAnimations(props: BainAnimProps) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-10 py-2">
      <BainGradientDecentAnimation {...props} />
      <BainConsultingLatticeAnimation {...props} />
    </div>
  );
}
