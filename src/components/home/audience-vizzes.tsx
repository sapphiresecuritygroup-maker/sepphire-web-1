/**
 * E3 audience-row vizzes — light chapter. Three SVG drawings (floor plan,
 * Gantt schedule, multi-tenant tower), ported from the approved E3 mockup.
 */

export function FloorplanViz() {
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" className="relative z-[2] max-h-[220px] max-w-full">
      <polygon points="40,90 140,140 240,90 140,40" fill="rgba(11,37,69,0.04)" stroke="#0B2545" strokeWidth="1" />
      <line x1="90" y1="65" x2="190" y2="115" stroke="rgba(10,14,26,0.25)" strokeWidth="0.5" />
      <line x1="140" y1="40" x2="140" y2="140" stroke="rgba(10,14,26,0.25)" strokeWidth="0.5" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill="rgba(10,14,26,0.5)">
        <text x="98" y="84">LIVING</text>
        <text x="172" y="84">KITCHEN</text>
        <text x="124" y="116">BED</text>
        <text x="178" y="116">BED</text>
      </g>
      <g fill="#C9A961">
        <circle cx="40" cy="90" r="4.5" />
        <circle cx="240" cy="90" r="4.5" />
        <circle cx="140" cy="140" r="4.5" />
        <circle cx="140" cy="40" r="4.5" />
      </g>
      <g fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#C9A961">
        <text x="28" y="80">①</text>
        <text x="246" y="80">②</text>
        <text x="146" y="156">③</text>
        <text x="146" y="34">NVR</text>
      </g>
      <rect x="138" y="138" width="4" height="6" fill="#C9A961" />
    </svg>
  );
}

export function GanttViz() {
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" className="relative z-[2] max-h-[220px] max-w-full">
      <line x1="84" y1="22" x2="262" y2="22" stroke="#0A0E1A" strokeWidth="0.6" />
      <g fill="#5A6478" fontFamily="JetBrains Mono, monospace" fontSize="7">
        <text x="84" y="15" textAnchor="middle">W1</text>
        <text x="128" y="15" textAnchor="middle">W2</text>
        <text x="172" y="15" textAnchor="middle">W3</text>
        <text x="216" y="15" textAnchor="middle">W4</text>
        <text x="260" y="15" textAnchor="middle">W5</text>
      </g>
      <g fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#0A0E1A">
        <text x="14" y="42">PRE-WIRE</text>
        <rect x="84" y="36" width="50" height="9" fill="#C9A961" />
        <text x="14" y="62">ROUGH-IN</text>
        <rect x="118" y="56" width="50" height="9" fill="#0B2545" />
        <text x="14" y="82">FRAMING</text>
        <rect x="104" y="76" width="64" height="9" fill="rgba(10,14,26,0.2)" stroke="#0A0E1A" strokeWidth="0.5" />
        <text x="14" y="102">DRYWALL</text>
        <rect x="152" y="96" width="50" height="9" fill="rgba(10,14,26,0.2)" stroke="#0A0E1A" strokeWidth="0.5" />
        <text x="14" y="122">TRIM-OUT</text>
        <rect x="196" y="116" width="50" height="9" fill="#C9A961" />
        <text x="14" y="142">COMMISH.</text>
        <rect x="220" y="136" width="32" height="9" fill="#0B2545" />
      </g>
      <line x1="156" y1="26" x2="156" y2="150" stroke="#C9A961" strokeWidth="0.6" strokeDasharray="2 2" />
    </svg>
  );
}

export function TowerViz() {
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" className="relative z-[2] max-h-[220px] max-w-full">
      <g stroke="#0B2545" strokeWidth="1" fill="none">
        <polygon points="80,40 200,40 220,30 100,30" />
        <polygon points="200,40 220,30 220,68 200,78" />
        <polygon points="80,40 200,40 200,78 80,78" fill="rgba(11,37,69,0.05)" />
        <polygon points="80,78 200,78 220,68 220,106 200,116 80,116" fill="rgba(11,37,69,0.03)" />
        <polygon points="200,78 220,68 220,106 200,116" />
        <polygon points="80,116 200,116 220,106 220,144 200,154 80,154" fill="rgba(11,37,69,0.05)" />
        <polygon points="200,116 220,106 220,144 200,154" />
      </g>
      <g fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#5A6478">
        <text x="46" y="60">F3</text>
        <text x="46" y="98">F2</text>
        <text x="46" y="136">F1</text>
      </g>
      <g fill="#C9A961">
        <circle cx="80" cy="60" r="3.2" />
        <circle cx="200" cy="60" r="3.2" />
        <circle cx="80" cy="98" r="3.2" />
        <circle cx="200" cy="98" r="3.2" />
        <circle cx="80" cy="136" r="3.2" />
        <circle cx="200" cy="136" r="3.2" />
      </g>
      <rect x="158" y="158" width="18" height="10" fill="#C9A961" />
      <text x="180" y="166" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#0A0E1A">NVR · 16CH</text>
    </svg>
  );
}

export const AUDIENCE_VIZZES = {
  floorplan: FloorplanViz,
  gantt: GanttViz,
  tower: TowerViz,
} as const;
