import { takeover } from "@/lib/maintenance-content";

/**
 * "System Takeover" visual — lives INSIDE the §6 Service Record frame.
 *
 * Vertical, mobile-native composition (no horizontal layout to break at
 * 375px): an undocumented multi-brand tangle (drawn as crossing unlabeled
 * cable arcs with "?" nodes) → an AUDIT arrow → a clean owner's record (the
 * four `takeover.checklist` items as a checked list).
 *
 * Accent: muted amber (#C0964A), the §6 Service Record accent. The "before"
 * tangle is intentionally desaturated and chaotic; the "after" record is
 * crisp and amber-lined. The SVG carries only the tangle + arrow + record
 * frame; the checklist text is flowing HTML beneath it so the four lines
 * wrap and stay readable on a phone.
 */
const MONO = "JetBrains Mono, monospace";
const AMBER = "#C0964A";
const AMBER_BRIGHT = "#D8AE63";
const AMBER_DIM = "rgba(192,150,74,0.55)";

function TangleToAudit() {
  return (
    <svg
      viewBox="0 0 308 196"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="An undocumented multi-brand system, three brands with no labels and no as-built, being put through an audit"
    >
      {/* --- BEFORE: undocumented tangle --- */}
      <text
        x="14"
        y="16"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.4"
        fill="rgba(255,255,255,0.44)"
      >
        INHERITED · UNDOCUMENTED
      </text>
      <rect
        x="10"
        y="24"
        width="288"
        height="98"
        rx="5"
        fill="#15140f"
        stroke="rgba(255,255,255,0.16)"
      />

      {/* crossing unlabeled cable arcs — the mess */}
      <g fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.1">
        <path d="M 38 62 Q 96 36 150 78 T 262 58" />
        <path d="M 48 96 Q 116 64 188 96 T 270 74" />
        <path d="M 58 48 Q 130 110 214 54" />
        <path d="M 90 104 Q 150 50 250 100" />
      </g>

      {/* unknown-device nodes with "?" marks */}
      {[
        { x: 52, y: 60 },
        { x: 134, y: 80 },
        { x: 214, y: 56 },
        { x: 188, y: 100 },
      ].map((n, i) => (
        <g key={i}>
          <circle
            cx={n.x}
            cy={n.y}
            r="9"
            fill="#1c1a13"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1"
          />
          <text
            x={n.x}
            y={n.y + 3.4}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10"
            fontWeight="600"
            fill="rgba(255,255,255,0.55)"
          >
            ?
          </text>
        </g>
      ))}
      <text
        x="154"
        y="114"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="7"
        letterSpacing="1"
        fill="rgba(255,255,255,0.4)"
      >
        3 BRANDS · NO LABELS · NO AS-BUILT
      </text>

      {/* --- AUDIT arrow --- */}
      <text
        x="170"
        y="152"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.6"
        fill={AMBER_BRIGHT}
      >
        AUDIT
      </text>
      <path
        d="M 154 132 L 154 168 M 145 159 L 154 168 L 163 159"
        fill="none"
        stroke={AMBER}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* leading reading ticks beside the arrow */}
      <g stroke={AMBER_DIM} strokeWidth="1.2">
        <line x1="118" y1="142" x2="130" y2="142" />
        <line x1="118" y1="150" x2="130" y2="150" />
        <line x1="118" y1="158" x2="130" y2="158" />
      </g>

      {/* --- AFTER header bar (the record list renders as HTML below) --- */}
      <text
        x="14"
        y="190"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.4"
        fill={AMBER_BRIGHT}
      >
        DOCUMENTED · OWNED
      </text>

      {/* pulse running the audit arrow */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.6"
        fill={AMBER_BRIGHT}
        style={{
          filter: "drop-shadow(0 0 5px rgba(216,174,99,0.9))",
          offsetPath: 'path("M 154 132 L 154 168")',
          animation: "pulse-travel 3.8s cubic-bezier(0.32,0.72,0,1) infinite",
        }}
      />
    </svg>
  );
}

export function SystemTakeoverViz() {
  return (
    <div>
      <TangleToAudit />

      {/* the clean owner's record — checklist as flowing HTML so the four
          lines wrap cleanly at 375px */}
      <div
        className="mt-2 rounded-[5px] p-3.5"
        style={{
          border: "1px solid rgba(192,150,74,0.4)",
          backgroundColor: "#15110a",
        }}
      >
        <ul className="space-y-2.5">
          {takeover.checklist.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span
                aria-hidden
                className="mt-px grid h-[15px] w-[15px] shrink-0 place-items-center rounded-[3px]"
                style={{
                  border: "1px solid rgba(192,150,74,0.5)",
                  backgroundColor: "rgba(192,150,74,0.12)",
                }}
              >
                <svg
                  viewBox="0 0 12 12"
                  className="h-2 w-2"
                  fill="none"
                  stroke={AMBER_BRIGHT}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M2 6.5 L5 9.5 L10 3" />
                </svg>
              </span>
              <span className="font-mono text-[11px] leading-[1.5] tracking-[0.01em] text-white/[0.74]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p
        className="mt-2.5 text-center font-mono text-[9px] uppercase tracking-[0.12em]"
        style={{ color: AMBER_DIM }}
      >
        {takeover.tagline}
      </p>
    </div>
  );
}
