"use client";

import { motion } from "framer-motion";

interface AnimProps {
  active: boolean;
  side: "left" | "right";
  technologies: readonly string[];
}

function FadeWrap({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className="relative flex h-full min-h-[260px] w-full items-center justify-center overflow-hidden"
      animate={{ opacity: active ? 1 : 0.08 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}

/* ─── AI Research (unchanged style — user liked this) ─── */
export function FreelanceAiAnimation({ active }: AnimProps) {
  return (
    <FadeWrap active={active}>
      <motion.div
        className="absolute h-32 w-32 rounded-full border-2 border-dashed border-gold/40"
        animate={active ? { rotate: 360, scale: [1, 1.08, 1] } : {}}
        transition={{
          rotate: { duration: 14, repeat: Infinity, ease: "linear" },
          scale: { duration: 3.5, repeat: Infinity },
        }}
      />
      <motion.div
        className="absolute h-20 w-20 rounded-full bg-gradient-to-br from-gold/35 to-accent/25 blur-xl"
        animate={
          active
            ? { scale: [1, 1.4, 1], opacity: [0.3, 0.65, 0.3] }
            : { opacity: 0.06 }
        }
        transition={{ duration: 2.8, repeat: Infinity }}
      />
      {["AI", "NLP", "Gen", "DL", "LLM"].map((label, i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <motion.span
            key={label}
            className="absolute font-mono text-xs font-bold text-gold-light"
            style={{
              left: `calc(50% + ${Math.cos(angle) * 78}px)`,
              top: `calc(50% + ${Math.sin(angle) * 78}px)`,
            }}
            animate={
              active
                ? { opacity: [0.15, 1, 0.15], scale: [0.75, 1.2, 0.75] }
                : { opacity: 0.1 }
            }
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.35 }}
          >
            {label}
          </motion.span>
        );
      })}
      <motion.p
        className="relative z-10 text-sm font-semibold text-gold-light"
        animate={active ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.2 }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        AI Research
      </motion.p>
    </FadeWrap>
  );
}

/* ─── TCS — vertical data rain + horizontal pipeline ─── */
export function TcsCloudAnimation({ active, side }: AnimProps) {
  const streams = ["01", "10", "ADLS", "ETL", "01", "Py", "10"];
  const dir = side === "left" ? 1 : -1;

  return (
    <FadeWrap active={active}>
      <div className="absolute inset-0 flex justify-center gap-3 opacity-40">
        {streams.map((bit, col) => (
          <div key={col} className="relative h-48 w-3 overflow-hidden font-mono text-[8px] text-sky-400/80">
            {[0, 1, 2, 3].map((row) => (
              <motion.span
                key={row}
                className="absolute left-0 block"
                initial={{ y: -20 }}
                animate={
                  active
                    ? { y: [ -20, 200 ], opacity: [0, 1, 0] }
                    : { y: -20, opacity: 0 }
                }
                transition={{
                  duration: 2 + col * 0.2,
                  repeat: Infinity,
                  delay: row * 0.4 + col * 0.15,
                  ease: "linear",
                }}
              >
                {bit}
              </motion.span>
            ))}
          </div>
        ))}
      </div>

      <div className="relative z-10 w-56">
        <motion.div
          className="h-3 rounded-full bg-gradient-to-r from-transparent via-sky-400 to-transparent"
          animate={active ? { opacity: [0.4, 1, 0.4] } : { opacity: 0.15 }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <div className="relative my-2 h-2 overflow-hidden rounded-full bg-sky-950/80">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute top-0 h-full w-8 rounded-full bg-gradient-to-r from-sky-300 to-cyan-400 shadow-[0_0_12px_#38bdf8]"
              animate={
                active
                  ? { x: [-40 * dir, 220 * dir], opacity: [0, 1, 0] }
                  : { opacity: 0 }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
        <p className="text-center text-[10px] font-bold uppercase tracking-widest text-sky-400">
          Live Data Pipeline
        </p>
      </div>
    </FadeWrap>
  );
}

/* ─── Indium — chaos → order transformation ─── */
export function IndiumMigrationAnimation({ active }: AnimProps) {
  return (
    <FadeWrap active={active}>
      <div className="flex h-44 w-64 items-stretch gap-0">
        <motion.div
          className="relative flex-1 overflow-hidden rounded-l-xl border border-amber-500/30 bg-amber-500/5 p-2"
          animate={active ? { x: [0, -4, 0] } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <p className="text-[9px] font-bold text-amber-400">Alteryx</p>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div
                key={i}
                className="h-3 w-full rounded-sm bg-amber-500/40"
                animate={
                  active
                    ? {
                        opacity: [0.2, 0.9, 0.2],
                        scale: [0.8, 1.1, 0.8],
                      }
                    : { opacity: 0.1 }
                }
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: (i % 5) * 0.1,
                }}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative z-10 flex w-10 flex-col items-center justify-center"
          animate={active ? { scale: [1, 1.15, 1] } : {}}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <motion.div
            className="text-lg text-gold"
            animate={active ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.2 }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            ⚡
          </motion.div>
        </motion.div>

        <motion.div
          className="relative flex-1 overflow-hidden rounded-r-xl border border-emerald-500/30 bg-emerald-500/5 p-2"
          animate={active ? { x: [0, 4, 0] } : {}}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        >
          <p className="text-right text-[9px] font-bold text-emerald-400">
            Databricks
          </p>
          <div className="mt-2 space-y-1">
            {[85, 60, 95, 70].map((w, i) => (
              <motion.div
                key={i}
                className="h-2 rounded-sm bg-emerald-500/50"
                initial={{ width: 0 }}
                animate={
                  active ? { width: `${w}%`, opacity: 1 } : { width: 0 }
                }
                transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity, repeatDelay: 2 }}
              />
            ))}
          </div>
        </motion.div>
      </div>
      <p className="absolute bottom-4 text-[10px] uppercase tracking-wider text-gold-light">
        ETL → Lakehouse Migration
      </p>
    </FadeWrap>
  );
}

/* ─── iNeuron — learning carousel cards ─── */
export function INeuronNeuralAnimation({ active }: AnimProps) {
  const cards = ["EDA", "ML Models", "Deployment", "Metrics"];

  return (
    <FadeWrap active={active}>
      <div className="relative h-44 w-48">
        {cards.map((title, i) => (
          <motion.div
            key={title}
            className="absolute left-1/2 w-40 -translate-x-1/2 rounded-lg border border-emerald-500/40 bg-card/90 px-3 py-2 shadow-lg"
            style={{ zIndex: cards.length - i }}
            animate={
              active
                ? {
                    y: [i * 8, i * 8 - 120],
                    opacity: i === 0 ? [0, 1, 1, 0] : [0, 0, 1, 0],
                    scale: [0.92, 1, 0.92],
                  }
                : { y: i * 10, opacity: 0.15 }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.9,
              ease: "easeInOut",
            }}
          >
            <p className="text-xs font-semibold text-emerald-400">{title}</p>
            <motion.div
              className="mt-1 h-1 rounded-full bg-emerald-500/30"
              animate={active ? { scaleX: [0, 1] } : { scaleX: 0 }}
              transition={{ duration: 0.6, delay: i * 0.9 }}
              style={{ transformOrigin: "left" }}
            />
          </motion.div>
        ))}
      </div>
      <svg className="absolute -right-2 top-1/2 h-16 w-16 -translate-y-1/2" viewBox="0 0 40 40">
        <motion.circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="#34d399"
          strokeWidth="2"
          strokeDasharray="80"
          animate={active ? { strokeDashoffset: [80, 0] } : { strokeDashoffset: 80 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </svg>
      <p className="absolute bottom-4 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
        ML Learning Path
      </p>
    </FadeWrap>
  );
}

/* ─── Flip Robo — mini robot character ─── */
export function FlipRoboCircuitAnimation({ active }: AnimProps) {
  return (
    <FadeWrap active={active}>
      <motion.div
        className="relative"
        animate={active ? { y: [0, -6, 0] } : {}}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="120" height="140" viewBox="0 0 120 140" className="overflow-visible">
          <motion.rect
            x="35"
            y="20"
            width="50"
            height="40"
            rx="8"
            fill="color-mix(in srgb, var(--accent) 20%, transparent)"
            stroke="#38bdf8"
            strokeWidth="1.5"
            animate={active ? { strokeOpacity: [0.4, 1, 0.4] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.circle cx="48" cy="38" r="4" fill="#38bdf8"
            animate={active ? { opacity: [1, 0.2, 1] } : {}} transition={{ duration: 2.5, repeat: Infinity }} />
          <motion.circle cx="72" cy="38" r="4" fill="#38bdf8"
            animate={active ? { opacity: [1, 0.2, 1] } : {}} transition={{ duration: 2.5, repeat: Infinity, delay: 0.1 }} />
          <rect x="42" y="65" width="36" height="45" rx="6" fill="color-mix(in srgb, var(--card) 90%, transparent)" stroke="#22d3ee" strokeWidth="1.2" />
          <motion.line x1="42" y1="75" x2="20" y2="95" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round"
            animate={active ? { rotate: [0, -15, 0] } : {}} style={{ transformOrigin: "42px 75px" }}
            transition={{ duration: 1.5, repeat: Infinity }} />
          <motion.line x1="78" y1="75" x2="100" y2="95" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round"
            animate={active ? { rotate: [0, 15, 0] } : {}} style={{ transformOrigin: "78px 75px" }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }} />
          <motion.circle cx="60" cy="115" r="14" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 3"
            animate={active ? { rotate: 360 } : {}} style={{ transformOrigin: "60px 115px" }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
        </svg>
      </motion.div>
      <motion.p
        className="absolute bottom-4 text-[10px] uppercase tracking-wider text-cyan-400"
        animate={active ? { opacity: [0.4, 1, 0.4] } : { opacity: 0.2 }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Robotics · DS Intern
      </motion.p>
    </FadeWrap>
  );
}

const ANIMATION_MAP = {
  tcs: TcsCloudAnimation,
  indium: IndiumMigrationAnimation,
  ineuron: INeuronNeuralAnimation,
  fliprobo: FlipRoboCircuitAnimation,
  "freelance-ai": FreelanceAiAnimation,
} as const;

export function RoleSideAnimation(props: AnimProps & { roleId: string }) {
  const Component =
    ANIMATION_MAP[props.roleId as keyof typeof ANIMATION_MAP] ??
    TcsCloudAnimation;
  return <Component {...props} />;
}
