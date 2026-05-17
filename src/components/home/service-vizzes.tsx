/**
 * E3 service-card vizzes. Three isometric SVG line drawings, ported from the
 * approved E3 mockup. Each renders inside the .svc-viz panel.
 */

export function CameraViz() {
  return (
    <svg viewBox="0 0 280 170" xmlns="http://www.w3.org/2000/svg" className="relative z-[2] max-h-full max-w-full">
      <polygon points="44,44 142,82 142,158 44,120" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.32)" strokeWidth="0.8" />
      <polygon points="142,82 240,44 240,120 142,158" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
      <g stroke="rgba(255,255,255,0.16)" strokeWidth="0.5">
        <line x1="160" y1="72" x2="240" y2="60" />
        <line x1="160" y1="90" x2="240" y2="78" />
        <line x1="160" y1="108" x2="240" y2="96" />
        <line x1="44" y1="62" x2="142" y2="100" />
        <line x1="44" y1="80" x2="142" y2="118" />
      </g>
      <g transform="translate(142,52)">
        <ellipse cx="0" cy="0" rx="14" ry="5" fill="rgba(255,255,255,0.14)" stroke="#fff" strokeWidth="0.8" />
        <path d="M -14 0 Q -14 16 0 18 Q 14 16 14 0 Z" fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth="1" />
        <ellipse cx="0" cy="11" rx="6" ry="5" fill="#0a0e1a" stroke="#fff" strokeWidth="0.8" />
        <ellipse cx="0" cy="11" rx="3" ry="2.5" fill="#E2C988" />
      </g>
      <path d="M 142 67 L 86 160 L 214 160 Z" fill="rgba(201,169,97,0.05)" stroke="rgba(201,169,97,0.4)" strokeWidth="0.8" strokeDasharray="3 3" />
      <line x1="142" y1="44" x2="202" y2="22" stroke="rgba(201,169,97,0.6)" strokeWidth="0.5" />
      <circle cx="142" cy="44" r="3" fill="none" stroke="#C9A961" strokeWidth="0.8" />
      <text x="208" y="20" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#C9A961">4K · F1.6</text>
      <text x="208" y="31" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="rgba(255,255,255,0.5)">110° FOV</text>
    </svg>
  );
}

export function RackViz() {
  return (
    <svg viewBox="0 0 280 170" xmlns="http://www.w3.org/2000/svg" className="relative z-[2] max-h-full max-w-full">
      <polygon points="100,28 200,28 200,156 100,156" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
      <polygon points="100,28 200,28 220,14 120,14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
      <polygon points="200,28 220,14 220,142 200,156" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
      <polygon points="100,28 60,36 60,164 100,156" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
      <g stroke="rgba(255,255,255,0.2)" strokeWidth="0.4">
        <line x1="68" y1="56" x2="92" y2="52" />
        <line x1="68" y1="78" x2="92" y2="74" />
        <line x1="68" y1="100" x2="92" y2="96" />
        <line x1="68" y1="122" x2="92" y2="118" />
      </g>
      <rect x="108" y="40" width="84" height="13" fill="#0a0e1a" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
      <rect x="112" y="44" width="20" height="5" fill="#E2C988" />
      <rect x="108" y="57" width="84" height="13" fill="#1c2230" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
      <g fill="#E2C988">
        <rect x="114" y="61" width="4" height="5" />
        <rect x="122" y="61" width="4" height="5" />
        <rect x="130" y="61" width="4" height="5" />
        <rect x="138" y="61" width="4" height="5" />
      </g>
      <rect x="108" y="74" width="84" height="13" fill="#1c2230" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
      <g fill="rgba(255,255,255,0.5)">
        <rect x="114" y="78" width="6" height="5" />
        <rect x="124" y="78" width="6" height="5" />
        <rect x="134" y="78" width="6" height="5" />
        <rect x="144" y="78" width="6" height="5" />
        <rect x="154" y="78" width="6" height="5" />
        <rect x="164" y="78" width="6" height="5" />
      </g>
      <rect x="108" y="91" width="84" height="13" fill="rgba(0,0,0,0.6)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
      <rect x="108" y="108" width="84" height="13" fill="#1c2230" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
      <rect x="112" y="112" width="14" height="5" fill="#E2C988" />
      <rect x="108" y="125" width="84" height="23" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
      <line x1="192" y1="46" x2="238" y2="36" stroke="rgba(201,169,97,0.6)" strokeWidth="0.5" />
      <text x="242" y="34" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#C9A961">U1 · NVR</text>
      <line x1="192" y1="80" x2="238" y2="90" stroke="rgba(201,169,97,0.6)" strokeWidth="0.5" />
      <text x="242" y="88" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#C9A961">U3 · PATCH</text>
    </svg>
  );
}

export function ServiceViz() {
  return (
    <svg viewBox="0 0 280 170" xmlns="http://www.w3.org/2000/svg" className="relative z-[2] max-h-full max-w-full">
      <polygon points="20,135 140,165 260,135 140,105" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.22)" strokeWidth="0.5" />
      <polygon points="62,38 92,50 92,146 62,134" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
      <polygon points="92,50 122,38 122,134 92,146" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.32)" strokeWidth="0.8" />
      <polygon points="62,38 92,50 122,38 92,26" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
      <polygon points="168,38 198,50 198,146 168,134" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
      <polygon points="198,50 228,38 228,134 198,146" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.32)" strokeWidth="0.8" />
      <polygon points="168,38 198,50 228,38 198,26" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
      <g transform="translate(168,72)">
        <polygon points="0,8 24,18 24,38 0,28" fill="#0a0e1a" stroke="#C9A961" strokeWidth="0.8" />
        <polygon points="0,8 14,2 38,12 24,18" fill="#1c2230" stroke="#C9A961" strokeWidth="0.8" />
        <polygon points="24,18 38,12 38,32 24,38" fill="#10141e" stroke="#C9A961" strokeWidth="0.8" />
      </g>
      <path d="M 100 58 Q 135 53 175 80" fill="none" stroke="#E2C988" strokeWidth="1.6" />
      <path d="M 100 68 Q 135 63 175 90" fill="none" stroke="rgba(201,169,97,0.5)" strokeWidth="1" />
      <path d="M 100 78 Q 135 73 175 100" fill="none" stroke="rgba(201,169,97,0.5)" strokeWidth="1" />
      <line x1="135" y1="56" x2="190" y2="22" stroke="rgba(201,169,97,0.6)" strokeWidth="0.5" />
      <circle cx="135" cy="56" r="3" fill="none" stroke="#C9A961" strokeWidth="0.8" />
      <text x="196" y="20" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#C9A961">CAT6A · CONCEALED</text>
      <text x="196" y="31" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="rgba(255,255,255,0.5)">LABELED RUN</text>
    </svg>
  );
}

export const SERVICE_VIZZES = {
  camera: CameraViz,
  rack: RackViz,
  service: ServiceViz,
} as const;
