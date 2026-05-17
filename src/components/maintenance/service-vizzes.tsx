/**
 * /maintenance signature visuals. Three NEW E3 production SVG diagrams, one
 * per service. Each is composed for a ~340px-wide double-bezel stage with no
 * horizontal scroll on a 375px viewport, and scales up cleanly on desktop.
 *
 * These are built fresh for /maintenance — they are NOT reused /security or
 * /low-voltage vizzes. The technical accent here is MUTED AMBER (#C0964A
 * family), warmer/oranger than /security's gold. House conventions hold:
 *   - dot-grid texture comes from the stage core (.e3-dotgrid), not here
 *   - JetBrains Mono on every technical label
 *   - `data-pulse` circles travel an offset-path via the pulse-travel keyframe
 *   - `suppressHydrationWarning` on every pulse (inline offset-path normalizes
 *     differently SSR vs client)
 *   - opacity is never animated (reveal-safety rule)
 *
 * Service Cadence (03) is intentionally NOT in SERVICE_VIZZES — it is a
 * responsive ring/list component (ServiceCadence) rendered directly by the
 * service section, because its mobile layout is flowing HTML, not SVG.
 */
const PULSE_EASE = "cubic-bezier(0.32,0.72,0,1)";
const MONO = "JetBrains Mono, monospace";
const AMBER = "#C0964A";
const AMBER_BRIGHT = "#D8AE63";
const AMBER_DIM = "rgba(192,150,74,0.55)";

/* ===========================================================================
 * 01 — Repair · "Fault Isolation"
 * A system signal chain: two cameras feed a PoE switch, the switch feeds the
 * NVR. The PoE switch is the fault: it is ringed and flagged. The amber
 * signal trace is SOLID up to the fault and BROKEN (dashed, dim) after it.
 * Composed portrait-ish so it fills the narrow column cleanly.
 * ========================================================================= */
export function FaultIsolationViz() {
  return (
    <svg
      viewBox="0 0 340 268"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="Fault isolation: a camera-to-NVR signal chain with the PoE switch flagged as the traced fault, signal solid into the fault and broken after"
    >
      <defs>
        <linearGradient id="fi-node" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c2230" />
          <stop offset="100%" stopColor="#11151f" />
        </linearGradient>
        <linearGradient id="fi-fault" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a210f" />
          <stop offset="100%" stopColor="#1a1408" />
        </linearGradient>
      </defs>

      {/* --- healthy signal traces: cameras INTO the fault, solid amber --- */}
      <g fill="none" stroke={AMBER} strokeWidth="1.8" strokeLinecap="round">
        <path d="M 92 70 L 150 124" />
        <path d="M 92 198 L 150 144" />
      </g>
      {/* --- broken trace: fault OUT to the NVR, dashed + dim --- */}
      <path
        d="M 218 134 L 274 134"
        fill="none"
        stroke="rgba(192,150,74,0.32)"
        strokeWidth="1.6"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />

      {/* --- camera nodes, left --- */}
      {[
        { y: 52, label: "CAM-01" },
        { y: 180, label: "CAM-02" },
      ].map((cam) => (
        <g key={cam.label}>
          <rect
            x="22"
            y={cam.y}
            width="70"
            height="36"
            rx="4"
            fill="url(#fi-node)"
            stroke="rgba(255,255,255,0.32)"
          />
          <circle cx="38" cy={cam.y + 18} r="6" fill="none" stroke={AMBER_DIM} strokeWidth="1.2" />
          <circle cx="38" cy={cam.y + 18} r="2" fill={AMBER_DIM} />
          <text
            x="62"
            y={cam.y + 22}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8"
            letterSpacing="0.6"
            fill="rgba(255,255,255,0.7)"
          >
            {cam.label}
          </text>
        </g>
      ))}

      {/* --- the fault: PoE switch, ringed + flagged, center --- */}
      <circle
        cx="184"
        cy="134"
        r="38"
        fill="none"
        stroke={AMBER}
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <rect
        x="150"
        y="112"
        width="68"
        height="44"
        rx="4"
        fill="url(#fi-fault)"
        stroke={AMBER}
        strokeWidth="1.6"
      />
      <text
        x="184"
        y="131"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.6"
        fill={AMBER_BRIGHT}
      >
        PoE SW
      </text>
      <text
        x="184"
        y="145"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="6.5"
        letterSpacing="0.4"
        fill={AMBER_DIM}
      >
        PORT 3
      </text>
      {/* fault marker badge, top-right of the ring */}
      <g transform="translate(206 102)">
        <circle r="10" fill="#1a1408" stroke={AMBER} strokeWidth="1.4" />
        <text
          x="0"
          y="3.6"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="11"
          fontWeight="600"
          fill={AMBER_BRIGHT}
        >
          !
        </text>
      </g>

      {/* --- NVR node, right (downstream, dark / no signal) --- */}
      <rect
        x="274"
        y="112"
        width="44"
        height="44"
        rx="4"
        fill="#13161e"
        stroke="rgba(255,255,255,0.18)"
      />
      <text
        x="296"
        y="137"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.6"
        fill="rgba(255,255,255,0.4)"
      >
        NVR
      </text>
      <text
        x="246"
        y="120"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="6.5"
        letterSpacing="0.5"
        fill="rgba(255,255,255,0.4)"
      >
        NO SIGNAL
      </text>

      {/* --- traced-fault flag --- */}
      <g transform="translate(86 232)">
        <path
          d="M 0 -8 L 0 8 M 0 -7 L 13 -3.5 L 0 0"
          fill={AMBER}
          stroke={AMBER}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <text
          x="22"
          y="3.4"
          fontFamily={MONO}
          fontSize="8"
          letterSpacing="1"
          fill={AMBER_BRIGHT}
        >
          FAULT TRACED · PoE PORT 3
        </text>
      </g>

      {/* trace caption */}
      <text
        x="22"
        y="258"
        fontFamily={MONO}
        fontSize="7"
        letterSpacing="1.2"
        fill="rgba(255,255,255,0.36)"
      >
        SIGNAL TRACE · WHERE THE CHAIN BREAKS
      </text>

      {/* pulse riding a healthy trace INTO the fault */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill={AMBER_BRIGHT}
        style={{
          filter: "drop-shadow(0 0 5px rgba(216,174,99,0.9))",
          offsetPath: 'path("M 92 70 L 150 124")',
          animation: `pulse-travel 4.4s ${PULSE_EASE} infinite`,
        }}
      />
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill={AMBER_BRIGHT}
        style={{
          filter: "drop-shadow(0 0 5px rgba(216,174,99,0.9))",
          offsetPath: 'path("M 92 198 L 150 144")',
          animation: `pulse-travel 4.4s ${PULSE_EASE} 2.1s infinite`,
        }}
      />
    </svg>
  );
}

/* ===========================================================================
 * 02 — Retrofit · "Before / After Retrofit"  (wireframe Approach A)
 * Vertical stack on EVERY viewport: a BEFORE panel (analog CRT / coax) above
 * an upgrade arrow, above an AFTER panel (IP / 4K). Vertical is already the
 * mobile-safe composition, so it is used on desktop too.
 * ========================================================================= */
export function RetrofitViz() {
  return (
    <svg
      viewBox="0 0 340 304"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="Before and after retrofit: an analog CRT and coax system upgraded to an IP 4K system"
    >
      <defs>
        <linearGradient id="rf-before" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#17150f" />
          <stop offset="100%" stopColor="#100f0b" />
        </linearGradient>
        <linearGradient id="rf-after" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d1a10" />
          <stop offset="100%" stopColor="#15110a" />
        </linearGradient>
      </defs>

      {/* ===================== BEFORE ===================== */}
      <rect
        x="14"
        y="12"
        width="312"
        height="116"
        rx="6"
        fill="url(#rf-before)"
        stroke="rgba(255,255,255,0.16)"
      />
      <text
        x="30"
        y="34"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.4"
        fill="rgba(255,255,255,0.44)"
      >
        BEFORE · ANALOG
      </text>
      {/* CRT monitor — bulky, dim picture */}
      <g transform="translate(118 46)">
        <rect x="0" y="0" width="80" height="58" rx="4" fill="#0a0a0a" stroke="rgba(255,255,255,0.22)" />
        <rect x="9" y="8" width="62" height="36" fill="rgba(255,255,255,0.05)" />
        {/* scan-line haze on the analog picture */}
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <line x1="9" y1="16" x2="71" y2="16" />
          <line x1="9" y1="24" x2="71" y2="24" />
          <line x1="9" y1="32" x2="71" y2="32" />
        </g>
        <rect x="24" y="50" width="32" height="4" rx="1.5" fill="rgba(255,255,255,0.14)" />
      </g>
      <text
        x="170"
        y="120"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="7"
        letterSpacing="1"
        fill="rgba(255,255,255,0.4)"
      >
        CRT · COAX · 960H · CANNOT IDENTIFY
      </text>

      {/* ===================== UPGRADE ARROW ===================== */}
      <text
        x="206"
        y="153"
        fontFamily={MONO}
        fontSize="7.5"
        letterSpacing="1.4"
        fill={AMBER}
      >
        RETROFIT
      </text>
      <path
        d="M 170 138 L 170 168 M 161 159 L 170 168 L 179 159"
        fill="none"
        stroke={AMBER}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* reused-cable note beside the arrow */}
      <text
        x="134"
        y="159"
        textAnchor="end"
        fontFamily={MONO}
        fontSize="6.5"
        letterSpacing="0.6"
        fill="rgba(255,255,255,0.4)"
      >
        CABLE REUSED
      </text>

      {/* ===================== AFTER ===================== */}
      <rect
        x="14"
        y="178"
        width="312"
        height="116"
        rx="6"
        fill="url(#rf-after)"
        stroke={AMBER_DIM}
      />
      <text
        x="30"
        y="200"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.4"
        fill={AMBER_BRIGHT}
      >
        AFTER · IP / 4K
      </text>
      {/* flat-panel display — sharp 4K picture */}
      <g transform="translate(112 212)">
        <rect x="0" y="0" width="92" height="56" rx="3" fill="#0a0d10" stroke={AMBER_DIM} />
        <rect x="6" y="6" width="80" height="38" fill="rgba(192,150,74,0.12)" />
        {/* crisp framing reticle on the 4K picture */}
        <g stroke={AMBER} strokeWidth="1" fill="none">
          <path d="M 14 12 L 14 18 M 14 12 L 20 12" />
          <path d="M 78 12 L 72 12 M 78 12 L 78 18" />
          <path d="M 14 38 L 14 32 M 14 38 L 20 38" />
          <path d="M 78 38 L 78 32 M 78 38 L 72 38" />
        </g>
        <rect x="30" y="50" width="32" height="4" rx="1.5" fill={AMBER_DIM} />
      </g>
      <text
        x="170"
        y="286"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="7"
        letterSpacing="1"
        fill={AMBER_DIM}
      >
        IP · CAT6A · 4K COLORVIEW · IDENTIFIES
      </text>

      {/* pulse running the upgrade arrow */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.6"
        fill={AMBER_BRIGHT}
        style={{
          filter: "drop-shadow(0 0 5px rgba(216,174,99,0.9))",
          offsetPath: 'path("M 170 138 L 170 168")',
          animation: `pulse-travel 3.6s ${PULSE_EASE} infinite`,
        }}
      />
    </svg>
  );
}

/* --- Stage-renderable vizzes (01 + 02). 03 is the responsive ServiceCadence,
 * rendered separately because its mobile layout is flowing HTML. ----------- */
export const SERVICE_VIZZES = {
  repair: FaultIsolationViz,
  retrofit: RetrofitViz,
} as const;

/** Per-section stage caption and corner part tag. */
export const VIZ_META: Record<
  string,
  { tag: string; caption: string; part: string }
> = {
  repair: {
    tag: "Fault isolation",
    caption: "We trace it to the break, not guess",
    part: "FIG · TRACE",
  },
  retrofit: {
    tag: "Before / after retrofit",
    caption: "Same wiring, current coverage",
    part: "FIG · RETRO",
  },
  plans: {
    tag: "Service cadence",
    caption: "Four checkpoints, one continuous year",
    part: "FIG · CYCLE",
  },
};
