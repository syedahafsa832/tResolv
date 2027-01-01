import { LunaEyes } from '@/components/LunaFigure';

// Luna's original artwork inside one illustrated interview-desk scene, so the
// character, desk and props share a single perspective and light source.
export default function LunaDesk() {
  return (
    <svg
      className="luna-scene"
      viewBox="0 0 560 420"
      role="img"
      aria-label="Luna, a teal note-shaped character, sitting behind an interview desk with her résumé, a notebook, a pen and a nameplate"
    >
      <defs>
        <linearGradient id="ld-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4EAD2" /><stop offset="1" stopColor="#FBF7EC" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ld-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9DCC0" /><stop offset="1" stopColor="#F7EFDC" />
        </linearGradient>
        <linearGradient id="ld-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E5A66" /><stop offset="1" stopColor="#093F49" />
        </linearGradient>
        <linearGradient id="ld-foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B8934E" /><stop offset=".45" stopColor="#F3E2AE" /><stop offset="1" stopColor="#BC9754" />
        </linearGradient>
        <radialGradient id="ld-shadow">
          <stop offset="0" stopColor="#3B2C0C" stopOpacity=".28" /><stop offset="1" stopColor="#3B2C0C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path d="M95 300V190C95 88 178 24 280 24s185 64 185 166v110z" fill="url(#ld-arch)" />
      <path d="M112 300V192C112 100 187 42 280 42s168 58 168 150v108" fill="none" stroke="#D9C38C" strokeWidth="1" opacity=".7" />

      <g className="luna-body">
        <image href="/luna/luna-desk.png" x="130" y="72" width="300" height="229" />
        <LunaEyes x="130" y="72" width="300" height="229" />
      </g>

      <ellipse cx="280" cy="420" rx="270" ry="14" fill="url(#ld-shadow)" />
      {/* desk: top surface, edge, front */}
      <path d="M62 281H498L540 342H20z" fill="url(#ld-top)" />
      <ellipse cx="280" cy="291" rx="135" ry="11" fill="url(#ld-shadow)" />
      <path d="M20 342H540V354Q540 357 537 357H23Q20 357 20 354z" fill="url(#ld-foil)" />
      <path d="M38 357H522V412Q522 418 516 418H44Q38 418 38 412z" fill="url(#ld-front)" />
      <path d="M62 371H498V404H62z" fill="none" stroke="#C9AC6A" strokeWidth="1" opacity=".55" />

      {/* résumé, lying flat */}
      <g transform="translate(92 292) skewX(-28)">
        <rect x="3" y="3" width="84" height="40" rx="2" fill="#7A6434" opacity=".16" />
        <rect width="84" height="40" rx="2" fill="#FFFEFA" />
        <text x="8" y="12" fontSize="8" fontWeight="700" fill="#0B4A55">RÉSUMÉ</text>
        <path d="M8 19h66M8 25h58M8 31h62" stroke="#CBD5D6" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* notebook and pen */}
      <g transform="translate(236 308) skewX(-6)">
        <rect x="3" y="5" width="96" height="26" rx="3" fill="#7A6434" opacity=".18" />
        <rect width="96" height="26" rx="3" fill="#0FA3B7" />
        <path d="M3 27h90" stroke="#FFFDF5" strokeWidth="3" />
        <path d="M14 0v26" stroke="#0B4A55" strokeWidth="3" />
      </g>
      <g transform="translate(344 328) rotate(-17)">
        <rect width="62" height="6" rx="3" fill="#0B4A55" />
        <rect x="42" width="9" height="6" fill="url(#ld-foil)" />
        <path d="M0 0L-9 3L0 6z" fill="#22262A" />
      </g>

      {/* nameplate */}
      <g transform="translate(402 292)">
        <ellipse cx="48" cy="38" rx="56" ry="6" fill="url(#ld-shadow)" />
        <path d="M6 0H90L96 34H0z" fill="url(#ld-foil)" />
        <path d="M0 34H96V38H0z" fill="#8F6F33" />
        <text x="48" y="18" textAnchor="middle" fontSize="15" fontWeight="800" letterSpacing="3" fill="#33270B">LUNA</text>
        <text x="48" y="29" textAnchor="middle" fontSize="8" fontWeight="600" fill="#5A4616">Applicant</text>
      </g>

      {/* speech bubble */}
      <g className="luna-bubble" transform="translate(396 62)">
        <path d="M14 0H126Q140 0 140 14V24Q140 38 126 38H30L8 50L14 36Q0 34 0 24V14Q0 0 14 0z" fill="#fff" stroke="#DCC993" />
        <text x="70" y="24" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#0B4A55">hi, future boss.</text>
      </g>
    </svg>
  );
}
