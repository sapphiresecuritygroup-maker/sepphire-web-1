import { cadence } from "@/lib/maintenance-content";

/**
 * Service Cadence — the §5 (Maintenance Plans) signature visual.
 *
 * ONE component, TWO viewport-optimized layouts off the SAME 4-quarter
 * `cadence` data (wireframe recommendation: responsive swap).
 *
 *  - Mobile (<md): a VERTICAL CHECKPOINT LIST. Four quarter stations down an
 *    amber rail. Built in flowing HTML, not SVG, so the focus + the longer
 *    `detail` line wrap and stay fully readable at 375px — the hardest case.
 *    The rail + numbered node sit in a fixed 28px gutter; the text occupies
 *    the remaining flexible column.
 *
 *  - Desktop (md+): a QUARTERLY RING. Four quarter nodes on a dashed amber
 *    ring carrying the "ongoing, continuous cycle" meaning. An "ANNUAL CYCLE"
 *    label sits at the hub. Each quarter's focus label sits outside the ring.
 *
 * Accent: muted amber (#C0964A), the /maintenance technical accent shared
 * with the other two service vizzes. Opacity is never animated.
 */
const MONO = "JetBrains Mono, monospace";
const AMBER = "#C0964A";
const AMBER_BRIGHT = "#D8AE63";
const AMBER_DIM = "rgba(192,150,74,0.55)";

/* --- Mobile: vertical checkpoint list ------------------------------------ */
function MobileCheckpointList() {
  return (
    <ol className="md:hidden">
      {cadence.map((c, i) => {
        const last = i === cadence.length - 1;
        return (
          <li key={c.q} className="relative flex gap-3.5 pb-6 last:pb-0">
            {/* rail gutter — fixed width so text never gets squeezed */}
            <div className="relative flex w-7 shrink-0 justify-center">
              {/* dashed amber rail segment, hidden on last */}
              {!last ? (
                <span
                  aria-hidden
                  className="absolute left-1/2 top-7 h-[calc(100%-1.75rem)] w-px -translate-x-1/2"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, rgba(192,150,74,0.5) 0 4px, transparent 4px 8px)",
                  }}
                />
              ) : null}
              {/* numbered quarter node */}
              <span
                className="relative z-[2] grid h-7 w-7 place-items-center rounded-full border font-mono text-[10px] font-semibold tabular-nums"
                style={{
                  borderColor: "rgba(192,150,74,0.6)",
                  backgroundColor: "#15110a",
                  color: AMBER_BRIGHT,
                }}
              >
                {c.q}
              </span>
            </div>
            {/* flexible text column */}
            <div className="min-w-0 flex-1 pt-0.5">
              <h4 className="text-[14.5px] font-bold leading-snug tracking-[-0.01em] text-white">
                {c.focus}
              </h4>
              <p className="mt-1 text-[12px] leading-[1.55] text-white/[0.6]">
                {c.detail}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* --- Desktop: quarterly ring --------------------------------------------- */
function DesktopRing() {
  // Ring geometry. Quarters at the four compass points; focus labels outside.
  const cx = 170;
  const cy = 158;
  const r = 86;
  const nodes = [
    { ...cadence[0], x: cx, y: cy - r, lx: cx, ly: cy - r - 22, anchor: "middle" },
    { ...cadence[1], x: cx + r, y: cy, lx: cx + r + 16, ly: cy + 3, anchor: "start" },
    { ...cadence[2], x: cx, y: cy + r, lx: cx, ly: cy + r + 26, anchor: "middle" },
    { ...cadence[3], x: cx - r, y: cy, lx: cx - r - 16, ly: cy + 3, anchor: "end" },
  ] as const;

  return (
    <svg
      viewBox="0 0 340 316"
      xmlns="http://www.w3.org/2000/svg"
      className="hidden h-auto w-full overflow-visible md:block"
      role="img"
      aria-label="Service cadence ring: four quarterly maintenance checkpoints on a continuous annual cycle"
    >
      {/* dashed ring */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="rgba(192,150,74,0.34)"
        strokeWidth="1.4"
        strokeDasharray="3 5"
      />
      {/* directional arrowheads on the ring showing the cycle flows clockwise */}
      <g fill={AMBER_DIM}>
        <path d={`M ${cx + r - 4} ${cy - 7} L ${cx + r + 4} ${cy - 7} L ${cx + r} ${cy + 1} Z`} />
        <path d={`M ${cx - r - 4} ${cy + 7} L ${cx - r + 4} ${cy + 7} L ${cx - r} ${cy - 1} Z`} />
      </g>

      {/* hub label */}
      <text
        x={cx}
        y={cy - 5}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8.5"
        letterSpacing="2"
        fill="rgba(255,255,255,0.5)"
      >
        ANNUAL
      </text>
      <text
        x={cx}
        y={cy + 9}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8.5"
        letterSpacing="2"
        fill="rgba(255,255,255,0.5)"
      >
        CYCLE
      </text>
      <circle
        cx={cx}
        cy={cy + 24}
        r="2"
        fill={AMBER_DIM}
      />

      {/* quarter nodes + focus labels */}
      {nodes.map((n) => (
        <g key={n.q}>
          <circle
            cx={n.x}
            cy={n.y}
            r="15"
            fill="#15110a"
            stroke={AMBER}
            strokeWidth="1.5"
          />
          <text
            x={n.x}
            y={n.y + 3.6}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="9.5"
            fontWeight="600"
            fill={AMBER_BRIGHT}
          >
            {n.q}
          </text>
          <text
            x={n.lx}
            y={n.ly}
            textAnchor={n.anchor}
            fontFamily={MONO}
            fontSize="7.5"
            letterSpacing="0.9"
            fill="rgba(255,255,255,0.62)"
          >
            {n.focus.toUpperCase()}
          </text>
        </g>
      ))}

      {/* caption */}
      <text
        x={cx}
        y="306"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="7"
        letterSpacing="1.4"
        fill="rgba(255,255,255,0.36)"
      >
        FOUR CHECKPOINTS · ONE CONTINUOUS YEAR
      </text>

      {/* pulse traveling the ring, sampling the cycle */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="3"
        fill={AMBER_BRIGHT}
        style={{
          filter: "drop-shadow(0 0 5px rgba(216,174,99,0.9))",
          offsetPath: `path("M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}")`,
          animation:
            "pulse-travel 9s cubic-bezier(0.32,0.72,0,1) infinite",
        }}
      />
    </svg>
  );
}

export function ServiceCadence() {
  return (
    <div>
      <MobileCheckpointList />
      <DesktopRing />
    </div>
  );
}
