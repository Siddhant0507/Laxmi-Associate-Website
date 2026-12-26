import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Architectural placeholder visuals.
 *
 * Deterministic SVG line drawings (elevations, plans, sections, site layouts)
 * used until the firm's own project photographs are available. Pass `image`
 * (a path inside /public) to show a real photograph instead.
 */

export type ArchVariant =
  | "facade"
  | "plan"
  | "site"
  | "section"
  | "skyline"
  | "detail";

type Tone = "light" | "dark";

type ArchVisualProps = {
  variant: ArchVariant;
  tone?: Tone;
  className?: string;
  /** Optional real image; replaces the drawing when provided. */
  image?: string;
  alt?: string;
  /** Show a small "placeholder" caption on the visual. */
  label?: string;
  priority?: boolean;
};

const W = 400;
const H = 300;

export function ArchVisual({
  variant,
  tone = "light",
  className = "",
  image,
  alt = "",
  label,
  priority = false,
}: ArchVisualProps) {
  const dark = tone === "dark";

  if (image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={image}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${
        dark ? "bg-graphite text-sand" : "bg-beige text-charcoal"
      } ${className}`}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeLinecap="square"
      >
        <Grid dark={dark} />
        <g strokeWidth={1.1} opacity={dark ? 0.9 : 0.85}>
          {drawings[variant]()}
        </g>
      </svg>
      {label ? (
        <span
          className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] ${
            dark ? "bg-charcoal/70 text-sand/80" : "bg-white/70 text-stone"
          }`}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}

function Grid({ dark }: { dark: boolean }) {
  const lines = [];
  for (let x = 20; x < W; x += 20) {
    lines.push(<line key={`x${x}`} x1={x} y1={0} x2={x} y2={H} />);
  }
  for (let y = 20; y < H; y += 20) {
    lines.push(<line key={`y${y}`} x1={0} y1={y} x2={W} y2={y} />);
  }
  return (
    <g strokeWidth={0.5} opacity={dark ? 0.08 : 0.1}>
      {lines}
    </g>
  );
}

/** Small accent stroke in gold. */
const GOLD = "#B08D57";

function hatch(x: number, y: number, w: number, h: number, gap = 6) {
  const out = [];
  for (let i = y + gap; i < y + h; i += gap) {
    out.push(<line key={`h${x}-${i}`} x1={x} y1={i} x2={x + w} y2={i} />);
  }
  return <g strokeWidth={0.5} opacity={0.5}>{out}</g>;
}

function dimension(x1: number, x2: number, y: number) {
  return (
    <g strokeWidth={0.6} opacity={0.7}>
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} />
      <line x1={x2} y1={y - 4} x2={x2} y2={y + 4} />
      <line x1={x1 - 3} y1={y + 3} x2={x1 + 3} y2={y - 3} stroke={GOLD} />
      <line x1={x2 - 3} y1={y + 3} x2={x2 + 3} y2={y - 3} stroke={GOLD} />
    </g>
  );
}

function windows(x: number, y: number, cols: number, rows: number, w: number, h: number, gx: number, gy: number) {
  const out = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out.push(
        <rect
          key={`${x}-${y}-${r}-${c}`}
          x={x + c * (w + gx)}
          y={y + r * (h + gy)}
          width={w}
          height={h}
        />,
      );
    }
  }
  return <g strokeWidth={0.8}>{out}</g>;
}

function northArrow(cx: number, cy: number) {
  return (
    <g strokeWidth={0.8}>
      <circle cx={cx} cy={cy} r={12} />
      <path d={`M${cx} ${cy - 10} L${cx + 4} ${cy + 6} L${cx} ${cy + 3} L${cx - 4} ${cy + 6} Z`} stroke={GOLD} />
    </g>
  );
}

const drawings: Record<ArchVariant, () => ReactNode> = {
  facade: () => (
    <>
      <line x1={20} y1={250} x2={380} y2={250} strokeWidth={1.6} />
      {/* main tower */}
      <rect x={150} y={60} width={110} height={190} />
      {windows(162, 74, 4, 7, 17, 16, 9, 9)}
      {/* lower wing */}
      <rect x={60} y={170} width={90} height={80} />
      {windows(70, 182, 3, 2, 20, 18, 8, 12)}
      {/* cantilever */}
      <rect x={260} y={130} width={70} height={36} />
      <rect x={260} y={166} width={8} height={84} />
      <line x1={268} y1={210} x2={330} y2={210} strokeWidth={0.6} />
      {/* roof parapet */}
      <line x1={146} y1={60} x2={264} y2={60} stroke={GOLD} strokeWidth={1.4} />
      {/* tree */}
      <circle cx={350} cy={222} r={18} strokeWidth={0.8} />
      <line x1={350} y1={240} x2={350} y2={250} strokeWidth={0.8} />
      {dimension(150, 260, 270)}
    </>
  ),
  plan: () => (
    <>
      <rect x={70} y={45} width={260} height={200} strokeWidth={2.4} />
      <line x1={190} y1={45} x2={190} y2={150} strokeWidth={1.6} />
      <line x1={70} y1={150} x2={160} y2={150} strokeWidth={1.6} />
      <line x1={200} y1={150} x2={330} y2={150} strokeWidth={1.6} />
      <line x1={260} y1={150} x2={260} y2={245} strokeWidth={1.6} />
      {/* door swings */}
      <path d="M160 150 A30 30 0 0 1 190 120" strokeWidth={0.7} />
      <line x1={190} y1={150} x2={190} y2={120} strokeWidth={0.7} />
      <path d="M260 185 A25 25 0 0 0 235 210" strokeWidth={0.7} />
      {/* furniture hints */}
      <rect x={90} y={65} width={70} height={45} strokeWidth={0.7} />
      <rect x={215} y={70} width={90} height={55} rx={4} strokeWidth={0.7} />
      <rect x={95} y={175} width={130} height={8} strokeWidth={0.7} />
      {/* stair */}
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1={275} y1={165 + i * 10} x2={318} y2={165 + i * 10} strokeWidth={0.6} />
      ))}
      <line x1={70} y1={45} x2={330} y2={45} stroke={GOLD} strokeWidth={0.8} opacity={0.6} />
      {dimension(70, 330, 268)}
      {northArrow(360, 60)}
    </>
  ),
  site: () => (
    <>
      {/* road */}
      <rect x={0} y={240} width={400} height={42} strokeWidth={0.9} />
      <line x1={0} y1={261} x2={400} y2={261} strokeDasharray="14 10" strokeWidth={0.8} />
      {/* plot boundary */}
      <rect x={60} y={40} width={280} height={190} strokeDasharray="8 5" strokeWidth={1.2} />
      {/* setback line */}
      <rect x={90} y={65} width={220} height={135} strokeDasharray="2 4" stroke={GOLD} strokeWidth={1} />
      {/* footprint */}
      <rect x={120} y={85} width={160} height={95} strokeWidth={1.8} />
      {hatch(120, 85, 160, 95, 7)}
      {/* trees */}
      {[75, 325].map((cx) => (
        <circle key={cx} cx={cx} cy={58} r={9} strokeWidth={0.7} />
      ))}
      {dimension(60, 340, 22)}
      {northArrow(370, 60)}
    </>
  ),
  section: () => (
    <>
      {/* ground */}
      <line x1={20} y1={240} x2={380} y2={240} strokeWidth={1.6} />
      {hatch(20, 240, 360, 40, 8)}
      {/* slabs */}
      {[70, 110, 150, 190, 230].map((y) => (
        <rect key={y} x={90} y={y} width={220} height={6} strokeWidth={1.2} />
      ))}
      {/* columns */}
      {[90, 200, 304].map((x) => (
        <line key={x} x1={x + 3} y1={70} x2={x + 3} y2={240} strokeWidth={1} />
      ))}
      {/* stair zig */}
      <path d="M210 230 L240 196 L210 196 L240 156 L210 156 L240 116 L210 116 L240 76" strokeWidth={0.8} />
      {/* foundation */}
      <rect x={82} y={246} width={22} height={12} strokeWidth={0.9} />
      <rect x={192} y={246} width={22} height={12} strokeWidth={0.9} />
      <rect x={296} y={246} width={22} height={12} strokeWidth={0.9} />
      <line x1={86} y1={64} x2={314} y2={64} stroke={GOLD} strokeWidth={1.2} />
      {/* level markers */}
      {[70, 150, 230].map((y) => (
        <path key={y} d={`M330 ${y} l8 -6 l8 6 Z`} strokeWidth={0.7} />
      ))}
    </>
  ),
  skyline: () => (
    <>
      <line x1={10} y1={250} x2={390} y2={250} strokeWidth={1.6} />
      <rect x={30} y={170} width={55} height={80} />
      {windows(38, 180, 3, 4, 10, 10, 6, 7)}
      <rect x={95} y={100} width={60} height={150} />
      {windows(104, 112, 3, 8, 11, 10, 7, 6)}
      <rect x={165} y={50} width={70} height={200} />
      <line x1={200} y1={50} x2={200} y2={30} stroke={GOLD} strokeWidth={1.2} />
      {windows(175, 62, 4, 11, 10, 10, 6, 6)}
      <rect x={245} y={130} width={55} height={120} />
      {windows(253, 142, 3, 6, 10, 10, 6, 8)}
      <rect x={310} y={185} width={60} height={65} />
      {windows(320, 196, 3, 3, 10, 10, 7, 7)}
    </>
  ),
  detail: () => (
    <>
      <rect x={60} y={40} width={280} height={220} strokeWidth={1.4} />
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={72 + i * 20.5} y={52} width={6} height={196} strokeWidth={0.9} />
      ))}
      <line x1={60} y1={150} x2={340} y2={150} stroke={GOLD} strokeWidth={1} />
      <line x1={60} y1={40} x2={340} y2={40} strokeWidth={2.2} />
      {dimension(60, 340, 278)}
    </>
  ),
};
