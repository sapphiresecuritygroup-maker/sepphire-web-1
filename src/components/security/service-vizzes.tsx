/**
 * /security signature visuals. Four E3 production SVG diagrams, one per
 * service. Each is composed for a ~340px-wide double-bezel stage with no
 * horizontal scroll on a 375px viewport, and scales up cleanly on desktop.
 *
 * House conventions mirrored from home/system-section.tsx:
 *   - dot-grid texture is supplied by the stage core (.e3-dotgrid), not here
 *   - JetBrains Mono for every technical label
 *   - gold #C9A961 / gold-bright #E2C988 accents, ink/graphite surfaces
 *   - `data-pulse` circles travel an offset-path via the pulse-travel keyframe
 *   - opacity is never animated (reveal-safety rule)
 */
const PULSE_EASE = "cubic-bezier(0.32,0.72,0,1)";
const MONO = "JetBrains Mono, monospace";

/* ===========================================================================
 * 01 — Surveillance · "Coverage Field"
 * Top-down property plan, 4 camera nodes with staggered translucent FOV cones,
 * zone labels IDENTIFY / DETER / COVER.
 * ========================================================================= */
export function CoverageFieldViz() {
  return (
    <svg
      viewBox="0 0 340 264"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="Top-down property plan showing four cameras with overlapping fields of view"
    >
      <defs>
        {/* one cone gradient, rotated per node so the fan reads from the lens */}
        <radialGradient id="cf-cone" cx="50%" cy="6%" r="120%">
          <stop offset="0%" stopColor="rgba(226,201,136,0.34)" />
          <stop offset="55%" stopColor="rgba(201,169,97,0.12)" />
          <stop offset="100%" stopColor="rgba(201,169,97,0)" />
        </radialGradient>
        <linearGradient id="cf-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#222a3b" />
          <stop offset="100%" stopColor="#171d2b" />
        </linearGradient>
      </defs>

      {/* property line */}
      <rect
        x="12"
        y="12"
        width="316"
        height="240"
        rx="10"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeDasharray="3 6"
      />
      <text
        x="20"
        y="246"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.4"
        fill="rgba(255,255,255,0.32)"
      >
        PROPERTY LINE
      </text>

      {/* FOV cones — staggered angles so they fan, not overlap into mud */}
      <g>
        {/* CAM-01 front-left, aimed down-right toward entry */}
        <path
          d="M 56 56 L 188 196 L 70 210 Z"
          fill="url(#cf-cone)"
          transform="rotate(8 56 56)"
        />
        {/* CAM-02 front-right, aimed down-left toward entry */}
        <path
          d="M 284 56 L 152 196 L 270 210 Z"
          fill="url(#cf-cone)"
          transform="rotate(-8 284 56)"
        />
        {/* CAM-03 rear-left, aimed up-right across the yard */}
        <path
          d="M 56 212 L 196 96 L 210 214 Z"
          fill="url(#cf-cone)"
          opacity="0.85"
          transform="rotate(-4 56 212)"
        />
        {/* CAM-04 rear-right, aimed up-left toward the drive */}
        <path
          d="M 284 212 L 150 110 L 144 214 Z"
          fill="url(#cf-cone)"
          opacity="0.7"
          transform="rotate(4 284 212)"
        />
      </g>

      {/* house footprint */}
      <rect
        x="120"
        y="104"
        width="100"
        height="76"
        rx="5"
        fill="url(#cf-roof)"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1"
      />
      <line
        x1="120"
        y1="142"
        x2="220"
        y2="142"
        stroke="rgba(255,255,255,0.14)"
      />
      <line
        x1="170"
        y1="104"
        x2="170"
        y2="180"
        stroke="rgba(255,255,255,0.14)"
      />
      {/* door notch */}
      <rect
        x="158"
        y="176"
        width="24"
        height="6"
        rx="1"
        fill="#0a0e1a"
        stroke="rgba(201,169,97,0.5)"
      />
      <text
        x="170"
        y="146"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9"
        letterSpacing="1.6"
        fill="rgba(255,255,255,0.5)"
      >
        HOME
      </text>

      {/* camera nodes */}
      {[
        { cx: 56, cy: 56, id: "01" },
        { cx: 284, cy: 56, id: "02" },
        { cx: 56, cy: 212, id: "03" },
        { cx: 284, cy: 212, id: "04" },
      ].map((n) => (
        <g key={n.id}>
          <circle
            cx={n.cx}
            cy={n.cy}
            r="9"
            fill="none"
            stroke="rgba(201,169,97,0.3)"
          />
          <circle
            cx={n.cx}
            cy={n.cy}
            r="5"
            fill="#E2C988"
            style={{ filter: "drop-shadow(0 0 4px rgba(226,201,136,0.8))" }}
          />
          <circle cx={n.cx} cy={n.cy} r="1.8" fill="#0a0e1a" />
          <text
            x={n.cx}
            y={n.cy > 130 ? n.cy + 20 : n.cy - 14}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8"
            letterSpacing="1.2"
            fill="rgba(255,255,255,0.6)"
          >
            CAM-{n.id}
          </text>
        </g>
      ))}

      {/* zone labels */}
      <text
        x="170"
        y="94"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9"
        letterSpacing="1.4"
        fill="#C9A961"
      >
        IDENTIFY · entry
      </text>
      <text
        x="170"
        y="34"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8.5"
        letterSpacing="1.2"
        fill="rgba(255,255,255,0.52)"
      >
        DETER · perimeter
      </text>
      <text
        x="170"
        y="230"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8.5"
        letterSpacing="1.2"
        fill="rgba(255,255,255,0.52)"
      >
        COVER · yard + drive
      </text>

      {/* a slow pulse riding a perimeter sweep */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="3"
        fill="#E2C988"
        style={{
          filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
          offsetPath: 'path("M 56 56 L 284 56 L 284 212 L 56 212 Z")',
          animation: `pulse-travel 9s ${PULSE_EASE} infinite`,
        }}
      />
    </svg>
  );
}

/* ===========================================================================
 * 02 — Intercoms · "Intercom Topology"
 * Door station branching to phone / lobby panel / smart lock / cloud, with the
 * Akuvox cert chip embedded inside the diagram.
 * ========================================================================= */
export function IntercomTopologyViz() {
  const dests = [
    { x: 30, label: ["YOUR", "PHONE"] },
    { x: 103, label: ["LOBBY", "PANEL"] },
    { x: 177, label: ["SMART", "LOCK"] },
    { x: 250, label: ["CLOUD", "RELAY"] },
  ];
  return (
    <svg
      viewBox="0 0 340 292"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="Intercom topology: one door station branching to phone, lobby panel, smart lock and cloud"
    >
      <defs>
        <linearGradient id="it-station" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#252d3f" />
          <stop offset="100%" stopColor="#161c2a" />
        </linearGradient>
      </defs>

      {/* door station */}
      <rect
        x="118"
        y="14"
        width="104"
        height="64"
        rx="8"
        fill="url(#it-station)"
        stroke="#C9A961"
        strokeWidth="1.4"
      />
      <circle
        cx="170"
        cy="36"
        r="8"
        fill="#0a0e1a"
        stroke="#C9A961"
        strokeWidth="1.2"
      />
      <circle cx="170" cy="36" r="2.6" fill="#E2C988" />
      <rect
        x="150"
        y="54"
        width="40"
        height="7"
        rx="2"
        fill="rgba(201,169,97,0.45)"
      />
      <rect
        x="150"
        y="64"
        width="26"
        height="4"
        rx="1.5"
        fill="rgba(255,255,255,0.16)"
      />
      <text
        x="170"
        y="95"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9"
        letterSpacing="1.6"
        fill="#C9A961"
      >
        DOOR STATION
      </text>

      {/* branch lines from station to destinations */}
      <g fill="none">
        {dests.map((d) => (
          <path
            key={d.label.join()}
            d={`M 170 104 C 170 122, ${d.x + 31} 122, ${d.x + 31} 144`}
            stroke="rgba(201,169,97,0.4)"
            strokeWidth="1.3"
            strokeDasharray="5 4"
          />
        ))}
      </g>

      {/* destination tiles */}
      <g>
        {dests.map((d) => (
          <g key={d.label.join()}>
            <rect
              x={d.x}
              y="144"
              width="62"
              height="42"
              rx="6"
              fill="#11151f"
              stroke="rgba(255,255,255,0.12)"
            />
            <text
              x={d.x + 31}
              y="167"
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="8"
              letterSpacing="1"
              fill="rgba(255,255,255,0.62)"
            >
              {d.label[0]}
            </text>
            <text
              x={d.x + 31}
              y="178"
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="8"
              letterSpacing="1"
              fill="rgba(255,255,255,0.62)"
            >
              {d.label[1]}
            </text>
          </g>
        ))}
      </g>

      {/* embedded Akuvox cert chip — badge instance #2 */}
      <rect
        x="26"
        y="218"
        width="288"
        height="56"
        rx="10"
        fill="rgba(201,169,97,0.07)"
        stroke="#C9A961"
        strokeWidth="1.2"
      />
      <circle
        cx="58"
        cy="246"
        r="15"
        fill="none"
        stroke="#C9A961"
        strokeWidth="1.4"
      />
      <text
        x="58"
        y="251"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="13"
        fill="#E2C988"
      >
        ★
      </text>
      <text
        x="86"
        y="241"
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="1.2"
        fill="#C9A961"
      >
        AKUVOX CERTIFIED INSTALLER
      </text>
      <text
        x="86"
        y="256"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.6"
        fill="rgba(255,255,255,0.5)"
      >
        Cert #AKV-SC-98765 · October 2024
      </text>

      {/* pulses traveling two branches */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="3"
        fill="#E2C988"
        style={{
          filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
          offsetPath:
            'path("M 170 104 C 170 122, 61 122, 61 144")',
          animation: `pulse-travel 5.5s ${PULSE_EASE} infinite`,
        }}
      />
      <circle
        data-pulse
        suppressHydrationWarning
        r="3"
        fill="#E2C988"
        style={{
          filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
          offsetPath:
            'path("M 170 104 C 170 122, 281 122, 281 144")',
          animation: `pulse-travel 5.5s ${PULSE_EASE} 2.4s infinite`,
        }}
      />
    </svg>
  );
}

/* ===========================================================================
 * 03 — Intrusion · "Layered Detection"
 * Nested zones: glass-break → motion (pet-immune) → contacts → smart hub.
 * ========================================================================= */
export function LayeredDetectionViz() {
  return (
    <svg
      viewBox="0 0 340 264"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="Layered intrusion detection: nested zones around a central smart hub"
    >
      {/* layer 1 — glass-break perimeter */}
      <rect
        x="16"
        y="16"
        width="308"
        height="232"
        rx="12"
        fill="rgba(201,169,97,0.03)"
        stroke="rgba(201,169,97,0.4)"
        strokeDasharray="6 5"
      />
      <text
        x="28"
        y="34"
        fontFamily={MONO}
        fontSize="8.5"
        letterSpacing="1.2"
        fill="#C9A961"
      >
        GLASS-BREAK · windows
      </text>

      {/* layer 2 — motion */}
      <rect
        x="56"
        y="56"
        width="228"
        height="152"
        rx="10"
        fill="rgba(255,255,255,0.015)"
        stroke="rgba(255,255,255,0.3)"
        strokeDasharray="4 5"
      />
      <text
        x="68"
        y="74"
        fontFamily={MONO}
        fontSize="8.5"
        letterSpacing="1.2"
        fill="rgba(255,255,255,0.62)"
      >
        MOTION · pet-immune
      </text>

      {/* layer 3 — contacts */}
      <rect
        x="98"
        y="96"
        width="144"
        height="72"
        rx="8"
        fill="rgba(255,255,255,0.02)"
        stroke="rgba(255,255,255,0.4)"
      />
      <text
        x="110"
        y="113"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1"
        fill="rgba(255,255,255,0.6)"
      >
        CONTACTS · doors
      </text>

      {/* smart hub — center */}
      <circle
        cx="170"
        cy="140"
        r="20"
        fill="#11151f"
        stroke="#C9A961"
        strokeWidth="1.2"
      />
      <circle
        cx="170"
        cy="140"
        r="12"
        fill="none"
        stroke="rgba(201,169,97,0.4)"
      />
      <circle
        cx="170"
        cy="140"
        r="4.5"
        fill="#E2C988"
        style={{ filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))" }}
      />
      <text
        x="170"
        y="184"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8.5"
        letterSpacing="1.4"
        fill="rgba(255,255,255,0.55)"
      >
        SMART HUB
      </text>

      {/* sensor dots feeding the hub, one per layer edge */}
      {[
        { x: 16, y: 132 },
        { x: 324, y: 132 },
        { x: 56, y: 132 },
        { x: 284, y: 132 },
        { x: 170, y: 96 },
      ].map((s, i) => (
        <g key={i}>
          <line
            x1={s.x}
            y1={s.y}
            x2={170}
            y2={140}
            stroke="rgba(201,169,97,0.16)"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
          <circle cx={s.x} cy={s.y} r="3.4" fill="#E2C988" />
        </g>
      ))}

      {/* false-alarm filter caption */}
      <text
        x="170"
        y="234"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.2"
        fill="rgba(255,255,255,0.4)"
      >
        4 LAYERS → 1 HUB · tuned against false alarms
      </text>

      {/* pulse riding one sensor line into the hub */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill="#E2C988"
        style={{
          filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
          offsetPath: 'path("M 16 132 L 170 140")',
          animation: `pulse-travel 4.6s ${PULSE_EASE} infinite`,
        }}
      />
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill="#E2C988"
        style={{
          filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
          offsetPath: 'path("M 324 132 L 170 140")',
          animation: `pulse-travel 4.6s ${PULSE_EASE} 2.3s infinite`,
        }}
      />
    </svg>
  );
}

/* ===========================================================================
 * 04 — Access Control · "Credential & Schedule"
 * Door + 4 credential glyphs, a weekly schedule grid with M–S labels, and an
 * audit-trail ticker.
 * ========================================================================= */
export function CredentialScheduleViz() {
  const creds = [
    { y: 40, label: "PIN", featured: false },
    { y: 78, label: "CARD", featured: false },
    { y: 116, label: "PHONE", featured: false },
    { y: 154, label: "FACE", featured: true },
  ];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  // which days are "open" on the schedule
  const open = [true, true, false, true, true, false, false];

  return (
    <svg
      viewBox="0 0 340 264"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="Access control: four credential types feeding one door, a weekly schedule and an audit trail"
    >
      <defs>
        <linearGradient id="cs-door" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#222a3b" />
          <stop offset="100%" stopColor="#161c2a" />
        </linearGradient>
      </defs>

      {/* door + reader */}
      <rect
        x="20"
        y="40"
        width="64"
        height="168"
        rx="5"
        fill="url(#cs-door)"
        stroke="rgba(255,255,255,0.34)"
      />
      <line
        x1="20"
        y1="40"
        x2="20"
        y2="208"
        stroke="rgba(201,169,97,0.5)"
        strokeWidth="2"
      />
      {/* reader */}
      <rect
        x="74"
        y="110"
        width="10"
        height="26"
        rx="3"
        fill="#11151f"
        stroke="#C9A961"
      />
      <circle
        cx="79"
        cy="123"
        r="3"
        fill="#E2C988"
        style={{ filter: "drop-shadow(0 0 4px rgba(226,201,136,0.8))" }}
      />
      <text
        x="52"
        y="226"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.4"
        fill="rgba(255,255,255,0.5)"
      >
        DOOR
      </text>

      {/* credential glyphs */}
      <g>
        {creds.map((c) => (
          <g key={c.label}>
            <line
              x1="84"
              y1="123"
              x2="112"
              y2={c.y + 15}
              stroke="rgba(201,169,97,0.32)"
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
            <rect
              x="112"
              y={c.y}
              width="80"
              height="30"
              rx="6"
              fill="#11151f"
              stroke={c.featured ? "#C9A961" : "rgba(255,255,255,0.12)"}
            />
            <text
              x="152"
              y={c.y + 19}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="8.5"
              letterSpacing="1.4"
              fill={c.featured ? "#C9A961" : "rgba(255,255,255,0.62)"}
            >
              {c.label}
            </text>
          </g>
        ))}
      </g>
      <text
        x="152"
        y="32"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.4"
        fill="rgba(255,255,255,0.45)"
      >
        CREDENTIALS
      </text>

      {/* weekly schedule grid */}
      <text
        x="270"
        y="32"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="1.4"
        fill="#C9A961"
      >
        SCHEDULE
      </text>
      <g>
        {days.map((d, i) => {
          const rowY = 42 + i * 19;
          return (
            <g key={i}>
              <text
                x="218"
                y={rowY + 11}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="8"
                fill="rgba(255,255,255,0.45)"
              >
                {d}
              </text>
              <rect
                x="230"
                y={rowY}
                width="90"
                height="14"
                rx="3"
                fill={open[i] ? "rgba(201,169,97,0.32)" : "rgba(255,255,255,0.05)"}
                stroke={
                  open[i]
                    ? "rgba(201,169,97,0.5)"
                    : "rgba(255,255,255,0.08)"
                }
              />
            </g>
          );
        })}
      </g>

      {/* audit-trail ticker */}
      <text
        x="270"
        y="194"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="7.5"
        letterSpacing="1.2"
        fill="rgba(255,255,255,0.4)"
      >
        AUDIT TRAIL
      </text>
      <rect
        x="206"
        y="200"
        width="118"
        height="40"
        rx="6"
        fill="#11151f"
        stroke="rgba(255,255,255,0.12)"
      />
      <circle cx="218" cy="214" r="2.4" fill="#E2C988" />
      <text
        x="228"
        y="217"
        fontFamily={MONO}
        fontSize="7.5"
        fill="rgba(255,255,255,0.6)"
      >
        08:14 crew in
      </text>
      <circle cx="218" cy="228" r="2.4" fill="rgba(255,255,255,0.4)" />
      <text
        x="228"
        y="231"
        fontFamily={MONO}
        fontSize="7.5"
        fill="rgba(255,255,255,0.55)"
      >
        17:02 crew out
      </text>

      {/* pulse from a credential into the door reader */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill="#E2C988"
        style={{
          filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
          offsetPath: 'path("M 112 131 L 84 123")',
          animation: `pulse-travel 4.2s ${PULSE_EASE} infinite`,
        }}
      />
    </svg>
  );
}

export const SERVICE_VIZZES = {
  surveillance: CoverageFieldViz,
  intercoms: IntercomTopologyViz,
  intrusion: LayeredDetectionViz,
  access: CredentialScheduleViz,
} as const;

/** Per-section stage caption and corner part tag. */
export const VIZ_META: Record<
  string,
  { tag: string; caption: string; part: string }
> = {
  surveillance: {
    tag: "Coverage field",
    caption: "4 cameras · fields of view · sized to the property",
    part: "FIG · 4K-IP",
  },
  intercoms: {
    tag: "Intercom topology",
    caption: "One door station, every destination it reaches",
    part: "FIG · AKV",
  },
  intrusion: {
    tag: "Layered detection",
    caption: "Four layers, one hub, tuned against false alarms",
    part: "FIG · ZONE",
  },
  access: {
    tag: "Credential & schedule",
    caption: "Four ways in, on a schedule, with a log",
    part: "FIG · ACL",
  },
};
