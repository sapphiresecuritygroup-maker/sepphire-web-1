/**
 * /low-voltage signature visuals. Three E3 production SVG diagrams, one per
 * service. Each is composed for a ~340px-wide double-bezel stage with no
 * horizontal scroll on a 375px viewport, and scales up cleanly on desktop.
 *
 * E3 differentiation from /security's vizzes: the engineering accent here is
 * TEAL (#5EEAD4 family), not gold. Gold is reserved for /security (Akuvox /
 * certified). House conventions still hold:
 *   - dot-grid texture comes from the stage core (.e3-dotgrid), not here
 *   - JetBrains Mono on every technical label
 *   - `data-pulse` circles travel an offset-path via the pulse-travel keyframe
 *   - `suppressHydrationWarning` on every pulse (inline offset-path normalizes
 *     differently SSR vs client)
 *   - opacity is never animated (reveal-safety rule)
 */
const PULSE_EASE = "cubic-bezier(0.32,0.72,0,1)";
const MONO = "JetBrains Mono, monospace";
const TEAL = "#5EEAD4";
const TEAL_DIM = "rgba(94,234,212,0.55)";

/* ===========================================================================
 * 01 — Structured Cabling · "Cable Plant"
 * Three stacked floor bands. MDF on floor 1, IDF-A on floor 2, IDF-B on
 * floor 3. Homerun drops fan from each closet to labeled jacks; an OM4 fiber
 * backbone risers up the right edge between closets. Plenum-pathway marker.
 * ========================================================================= */
export function CablePlantViz() {
  const floors = [
    { y: 24, label: "FLOOR 3 · IDF-B", closet: "IDF-B" },
    { y: 110, label: "FLOOR 2 · IDF-A", closet: "IDF-A" },
    { y: 196, label: "FLOOR 1 · MDF", closet: "MDF" },
  ];
  return (
    <svg
      viewBox="0 0 340 300"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="Cable plant: three floors with MDF and IDF closets, homerun drops to labeled jacks, and a fiber backbone riser"
    >
      <defs>
        <linearGradient id="cp-rack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#15303a" />
          <stop offset="100%" stopColor="#0c1b22" />
        </linearGradient>
        <linearGradient id="cp-fiber" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="rgba(94,234,212,0)" />
          <stop offset="50%" stopColor="rgba(94,234,212,0.85)" />
          <stop offset="100%" stopColor="rgba(94,234,212,0)" />
        </linearGradient>
      </defs>

      {/* floor bands */}
      {floors.map((f) => (
        <g key={f.label}>
          <rect
            x="20"
            y={f.y}
            width="300"
            height="74"
            rx="4"
            fill="rgba(255,255,255,0.012)"
            stroke="rgba(255,255,255,0.14)"
          />
          <text
            x="28"
            y={f.y + 14}
            fontFamily={MONO}
            fontSize="7.5"
            letterSpacing="1.2"
            fill="rgba(255,255,255,0.42)"
          >
            {f.label}
          </text>
        </g>
      ))}

      {/* closet racks — one per floor, left side */}
      {floors.map((f) => (
        <g key={f.closet}>
          <rect
            x="40"
            y={f.y + 22}
            width="36"
            height="44"
            rx="3"
            fill="url(#cp-rack)"
            stroke={TEAL}
            strokeWidth="1.1"
          />
          {[8, 16, 24, 32].map((dy) => (
            <line
              key={dy}
              x1="45"
              y1={f.y + 22 + dy}
              x2="71"
              y2={f.y + 22 + dy}
              stroke={TEAL_DIM}
              strokeWidth="0.8"
            />
          ))}
          <text
            x="58"
            y={f.y + 80}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="7.5"
            letterSpacing="0.8"
            fill={TEAL}
          >
            {f.closet}
          </text>
        </g>
      ))}

      {/* homerun drops — fan from each closet to two labeled jacks */}
      <g fill="none" stroke="rgba(94,234,212,0.5)" strokeWidth="1">
        {/* floor 3 */}
        <path d="M 76 50 L 160 56 L 160 50" />
        <path d="M 76 54 L 250 56 L 250 50" />
        {/* floor 2 */}
        <path d="M 76 136 L 160 142 L 160 136" />
        <path d="M 76 140 L 250 142 L 250 136" />
        {/* floor 1 */}
        <path d="M 76 222 L 160 228 L 160 222" />
        <path d="M 76 226 L 250 228 L 250 222" />
      </g>
      {/* jacks */}
      <g fill={TEAL}>
        {[
          [155, 41],
          [245, 41],
          [155, 127],
          [245, 127],
          [155, 213],
          [245, 213],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="10" height="9" rx="1.5" />
        ))}
      </g>
      {/* jack labels */}
      <g
        fontFamily={MONO}
        fontSize="6.5"
        letterSpacing="0.6"
        fill="rgba(255,255,255,0.4)"
        textAnchor="middle"
      >
        <text x="160" y="38">DROP</text>
        <text x="250" y="38">DROP</text>
        <text x="160" y="124">DROP</text>
        <text x="250" y="124">DROP</text>
        <text x="160" y="210">DROP</text>
        <text x="250" y="210">DROP</text>
      </g>

      {/* fiber backbone riser — right edge, connecting all three closets */}
      <line
        x1="296"
        y1="44"
        x2="296"
        y2="262"
        stroke="rgba(94,234,212,0.3)"
        strokeWidth="3"
      />
      <line
        x1="296"
        y1="44"
        x2="296"
        y2="262"
        stroke="url(#cp-fiber)"
        strokeWidth="3"
      />
      {floors.map((f) => (
        <circle
          key={`fnode-${f.closet}`}
          cx="296"
          cy={f.y + 44}
          r="3.4"
          fill="#0c1b22"
          stroke={TEAL}
          strokeWidth="1"
        />
      ))}
      <text
        x="312"
        y="156"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="6.5"
        letterSpacing="1"
        fill="rgba(94,234,212,0.7)"
        transform="rotate(90 312 156)"
      >
        OM4 FIBER BACKBONE
      </text>

      {/* plenum-pathway marker */}
      <text
        x="20"
        y="292"
        fontFamily={MONO}
        fontSize="7"
        letterSpacing="1.2"
        fill="rgba(255,255,255,0.36)"
      >
        CAT6A HOMERUNS · PLENUM PATHWAY
      </text>

      {/* pulse riding the fiber backbone up */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="3"
        fill={TEAL}
        style={{
          filter: "drop-shadow(0 0 5px rgba(94,234,212,0.9))",
          offsetPath: 'path("M 296 262 L 296 44")',
          animation: `pulse-travel 6.5s ${PULSE_EASE} infinite`,
        }}
      />
      {/* pulse riding a floor-1 homerun out to the drop */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill={TEAL}
        style={{
          filter: "drop-shadow(0 0 5px rgba(94,234,212,0.9))",
          offsetPath: 'path("M 76 222 L 160 228")',
          animation: `pulse-travel 4.8s ${PULSE_EASE} 2.2s infinite`,
        }}
      />
    </svg>
  );
}

/* ===========================================================================
 * 02 — Network · "Rack Elevation"
 * Front-elevation network rack, labeled U-positions top to bottom, PoE ports
 * fanning out to three access points with VLAN tags. Portrait naturally.
 * ========================================================================= */
export function RackElevationViz() {
  // U-position rows: y, height, label, accent (a teal-bordered active unit)
  const units = [
    { y: 30, h: 24, label: "PATCH PANEL · 48", accent: false },
    { y: 56, h: 13, label: "CABLE MGMT", accent: false, muted: true },
    { y: 71, h: 26, label: "SWITCH 48 · PoE+", accent: true },
    { y: 99, h: 26, label: "SWITCH 24 · PoE+", accent: true },
    { y: 127, h: 13, label: "CABLE MGMT", accent: false, muted: true },
    { y: 142, h: 24, label: "FIREWALL", accent: false },
    { y: 168, h: 38, label: "SERVER / NVR", accent: false },
    { y: 208, h: 28, label: "UPS", accent: false },
  ];
  const aps = [
    { cy: 78, label: "AP · VLAN 10" },
    { cy: 132, label: "AP · VLAN 20" },
    { cy: 186, label: "AP · GUEST" },
  ];
  return (
    <svg
      viewBox="0 0 340 300"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="Network rack front elevation with labeled U-positions and PoE fan-out to three access points"
    >
      <defs>
        <linearGradient id="re-rail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1a212f" />
          <stop offset="100%" stopColor="#10141e" />
        </linearGradient>
      </defs>

      {/* rack frame */}
      <rect
        x="46"
        y="16"
        width="150"
        height="262"
        rx="4"
        fill="url(#re-rail)"
        stroke="rgba(255,255,255,0.36)"
      />
      <rect
        x="52"
        y="22"
        width="138"
        height="250"
        fill="none"
        stroke="rgba(255,255,255,0.1)"
      />

      {/* U-position units */}
      <g fontFamily={MONO} fontSize="7">
        {units.map((u) => (
          <g key={u.label + u.y}>
            <rect
              x="56"
              y={u.y}
              width="130"
              height={u.h}
              rx="2"
              fill={
                u.accent
                  ? "rgba(94,234,212,0.07)"
                  : u.muted
                    ? "#10141e"
                    : "#171d2b"
              }
              stroke={
                u.accent
                  ? TEAL
                  : u.muted
                    ? "rgba(255,255,255,0.1)"
                    : TEAL_DIM
              }
              strokeWidth={u.accent ? 1.1 : 0.8}
            />
            <text
              x="121"
              y={u.y + u.h / 2 + 2.6}
              textAnchor="middle"
              letterSpacing="0.6"
              fill={
                u.accent
                  ? TEAL
                  : u.muted
                    ? "rgba(255,255,255,0.36)"
                    : "rgba(255,255,255,0.68)"
              }
            >
              {u.label}
            </text>
          </g>
        ))}
      </g>

      {/* U-position index ticks down the left rail */}
      <g
        fontFamily={MONO}
        fontSize="6"
        fill="rgba(255,255,255,0.3)"
        textAnchor="end"
      >
        {["48U", "36U", "24U", "12U", "01U"].map((u, i) => (
          <text key={u} x="42" y={36 + i * 60}>
            {u}
          </text>
        ))}
      </g>

      {/* PoE fan-out from the two switches to the APs */}
      <g fill="none" stroke="rgba(94,234,212,0.45)" strokeWidth="1">
        <path d="M 186 84 C 224 84, 232 78, 256 78" />
        <path d="M 186 112 C 224 112, 232 132, 256 132" />
        <path d="M 186 90 C 230 90, 238 186, 256 186" />
      </g>

      {/* access point nodes + VLAN tags */}
      {aps.map((ap) => (
        <g key={ap.label}>
          <circle
            cx="262"
            cy={ap.cy}
            r="9"
            fill="#0c1b22"
            stroke={TEAL}
            strokeWidth="1.1"
          />
          <circle cx="262" cy={ap.cy} r="3" fill={TEAL} />
          <text
            x="276"
            y={ap.cy + 2.6}
            fontFamily={MONO}
            fontSize="7"
            letterSpacing="0.6"
            fill="rgba(255,255,255,0.6)"
          >
            {ap.label}
          </text>
        </g>
      ))}
      <text
        x="262"
        y="26"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="7"
        letterSpacing="1.2"
        fill={TEAL}
      >
        ACCESS POINTS
      </text>

      {/* caption */}
      <text
        x="46"
        y="294"
        fontFamily={MONO}
        fontSize="7"
        letterSpacing="1.2"
        fill="rgba(255,255,255,0.36)"
      >
        FRONT ELEVATION · SIZED TO REAL LOAD
      </text>

      {/* pulses traveling two PoE runs */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill={TEAL}
        style={{
          filter: "drop-shadow(0 0 5px rgba(94,234,212,0.9))",
          offsetPath: 'path("M 186 84 C 224 84, 232 78, 256 78")',
          animation: `pulse-travel 5s ${PULSE_EASE} infinite`,
        }}
      />
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill={TEAL}
        style={{
          filter: "drop-shadow(0 0 5px rgba(94,234,212,0.9))",
          offsetPath: 'path("M 186 90 C 230 90, 238 186, 256 186")',
          animation: `pulse-travel 5s ${PULSE_EASE} 2.4s infinite`,
        }}
      />
    </svg>
  );
}

/* ===========================================================================
 * 03 — AV Integration · "AV Zone Map"
 * Building floor plan quartered into rooms, a central AV rack distributing
 * audio + 4K video out to four labeled zones. HDMI-matrix caption.
 * ========================================================================= */
export function AvZoneMapViz() {
  const zones = [
    { cx: 74, cy: 74, labelY: 50, label: "ZONE A · AUDIO" },
    { cx: 266, cy: 74, labelY: 50, label: "CONFERENCE AV" },
    { cx: 74, cy: 196, labelY: 226, label: "ZONE B · AUDIO" },
    { cx: 266, cy: 196, labelY: 226, label: "4K SIGNAGE" },
  ];
  return (
    <svg
      viewBox="0 0 340 264"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="AV zone map: a building plan with a central AV rack distributing audio and video to four labeled zones"
    >
      <defs>
        <linearGradient id="av-rack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#15303a" />
          <stop offset="100%" stopColor="#0c1b22" />
        </linearGradient>
      </defs>

      {/* building footprint, quartered */}
      <rect
        x="18"
        y="22"
        width="304"
        height="220"
        rx="4"
        fill="rgba(255,255,255,0.012)"
        stroke="rgba(255,255,255,0.2)"
      />
      <line
        x1="170"
        y1="22"
        x2="170"
        y2="242"
        stroke="rgba(255,255,255,0.12)"
      />
      <line
        x1="18"
        y1="132"
        x2="322"
        y2="132"
        stroke="rgba(255,255,255,0.12)"
      />

      {/* distribution lines — rack core to each zone */}
      <g fill="none" stroke="rgba(94,234,212,0.45)" strokeWidth="1">
        <path d="M 156 116 L 86 86" />
        <path d="M 184 116 L 254 86" />
        <path d="M 156 148 L 86 184" />
        <path d="M 184 148 L 254 184" />
      </g>

      {/* central AV rack */}
      <rect
        x="150"
        y="112"
        width="40"
        height="40"
        rx="3"
        fill="url(#av-rack)"
        stroke={TEAL}
        strokeWidth="1.2"
      />
      {[120, 128, 136, 144].map((y) => (
        <line
          key={y}
          x1="155"
          y1={y}
          x2="185"
          y2={y}
          stroke={TEAL_DIM}
          strokeWidth="0.8"
        />
      ))}
      <text
        x="170"
        y="166"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="7.5"
        letterSpacing="1"
        fill={TEAL}
      >
        AV RACK
      </text>

      {/* zone markers */}
      {zones.map((z) => (
        <g key={z.label}>
          <circle
            cx={z.cx}
            cy={z.cy}
            r="12"
            fill="#0c1b22"
            stroke={TEAL_DIM}
            strokeWidth="1"
          />
          <circle cx={z.cx} cy={z.cy} r="3.4" fill={TEAL} />
          <text
            x={z.cx}
            y={z.labelY}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="7"
            letterSpacing="0.8"
            fill="rgba(255,255,255,0.62)"
          >
            {z.label}
          </text>
        </g>
      ))}

      {/* caption */}
      <text
        x="170"
        y="258"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="7"
        letterSpacing="1.2"
        fill="rgba(255,255,255,0.36)"
      >
        HDMI MATRIX · MULTI-ZONE AUDIO
      </text>

      {/* pulses on two distribution runs */}
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill={TEAL}
        style={{
          filter: "drop-shadow(0 0 5px rgba(94,234,212,0.9))",
          offsetPath: 'path("M 156 116 L 86 86")',
          animation: `pulse-travel 4.6s ${PULSE_EASE} infinite`,
        }}
      />
      <circle
        data-pulse
        suppressHydrationWarning
        r="2.8"
        fill={TEAL}
        style={{
          filter: "drop-shadow(0 0 5px rgba(94,234,212,0.9))",
          offsetPath: 'path("M 184 148 L 254 184")',
          animation: `pulse-travel 4.6s ${PULSE_EASE} 2.3s infinite`,
        }}
      />
    </svg>
  );
}

export const SERVICE_VIZZES = {
  cabling: CablePlantViz,
  network: RackElevationViz,
  av: AvZoneMapViz,
} as const;

/** Per-section stage caption and corner part tag. */
export const VIZ_META: Record<
  string,
  { tag: string; caption: string; part: string }
> = {
  cabling: {
    tag: "Cable plant",
    caption: "MDF / IDF · homerun drops to every device",
    part: "FIG · CAT6A",
  },
  network: {
    tag: "Rack elevation",
    caption: "Front elevation, sized to real load",
    part: "FIG · NET",
  },
  av: {
    tag: "AV zone map",
    caption: "One rack, every zone wired",
    part: "FIG · AV",
  },
};
