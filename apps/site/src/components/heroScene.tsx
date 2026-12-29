/* Dusk coastline with a lighthouse, drawn in SVG. Purely decorative. */
export default function HeroScene() {
  return (
    <svg
      class="absolute inset-0 -z-10 size-full"
      viewBox="0 0 1200 760"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d2f38" />
          <stop offset="0.45" stop-color="#3d5358" />
          <stop offset="0.75" stop-color="#8f7159" />
          <stop offset="1" stop-color="#c98a5c" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6d6154" />
          <stop offset="0.25" stop-color="#34474c" />
          <stop offset="1" stop-color="#121d23" />
        </linearGradient>
        <linearGradient id="beam-left" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stop-color="#ffd9a8" stop-opacity="0.75" />
          <stop offset="0.35" stop-color="#ffc58a" stop-opacity="0.28" />
          <stop offset="1" stop-color="#ffc58a" stop-opacity="0" />
        </linearGradient>
        <radialGradient id="lamp">
          <stop offset="0" stop-color="#ffe2bd" />
          <stop offset="0.25" stop-color="#ff9a52" stop-opacity="0.7" />
          <stop offset="1" stop-color="#ff5500" stop-opacity="0" />
        </radialGradient>
        <filter id="paint" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves="4" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="1200" height="760" fill="url(#sky)" />

      <g filter="url(#paint)">
        {/* Cloud bands */}
        <g fill="#b98f70" opacity="0.28">
          <ellipse cx="150" cy="300" rx="260" ry="14" />
          <ellipse cx="420" cy="345" rx="340" ry="10" />
          <ellipse cx="1010" cy="330" rx="300" ry="12" />
          <ellipse cx="60" cy="380" rx="220" ry="9" />
        </g>
        <g fill="#253a42" opacity="0.5">
          <ellipse cx="240" cy="90" rx="360" ry="22" />
          <ellipse cx="980" cy="60" rx="320" ry="26" />
          <ellipse cx="60" cy="190" rx="240" ry="16" />
        </g>
        {/* Far coast */}
        <path d="M-20 470 L40 405 L90 430 L150 365 L215 425 L290 395 L380 450 L480 440 L620 478 L-20 490Z" fill="#6b6a62" />
        <path d="M-20 485 L60 440 L130 462 L200 432 L300 474 L420 484 L-20 500Z" fill="#4a5553" />
        <rect x="-20" y="478" width="1240" height="300" fill="url(#sea)" />
        {/* Light on the water */}
        <g fill="#d99a68" opacity="0.4">
          <rect x="20" y="500" width="150" height="3" />
          <rect x="90" y="522" width="210" height="3" />
          <rect x="10" y="552" width="110" height="3" />
          <rect x="860" y="512" width="180" height="3" />
          <rect x="820" y="540" width="130" height="3" />
        </g>
        {/* Near rocks, left */}
        <path d="M-20 640 L30 600 L75 622 L120 655 L210 690 L320 730 L420 780 L-20 780Z" fill="#17252b" />
        <path d="M-20 690 L50 668 L140 712 L240 750 L300 780 L-20 780Z" fill="#0e181d" />
        {/* Headland, right */}
        <path d="M1220 430 L1180 420 L1120 425 L1085 440 L1050 490 L1010 520 L985 580 L930 620 L860 690 L760 740 L700 780 L1220 780Z" fill="#26393b" />
        <path d="M1220 505 L1150 520 L1105 570 L1040 610 L990 680 L880 740 L820 780 L1220 780Z" fill="#14242a" />
        <path d="M1220 425 L1180 417 L1120 422 L1085 438 L1130 440 L1220 450Z" fill="#7f7a5c" opacity="0.65" />
      </g>

      <g class="beam">
        <polygon points="1142,196 0,20 0,250" fill="url(#beam-left)" />
        <circle cx="1142" cy="196" r="95" fill="url(#lamp)" />
      </g>

      {/* Lighthouse */}
      <g>
        <path d="M1126 226 L1158 226 L1167 428 L1117 428Z" fill="#d8cfc2" />
        <path d="M1144 226 L1158 226 L1167 428 L1146 428Z" fill="#7f8280" opacity="0.6" />
        <path d="M1124.500 270 L1159.700 270 L1161.800 312 L1122.300 312Z" fill="#b8481a" />
        <path d="M1120 358 L1164 358 L1166 400 L1118.300 400Z" fill="#b8481a" />
        <path d="M1144 270 L1159.700 270 L1161.800 312 L1145 312Z M1145 358 L1164 358 L1166 400 L1146 400Z" fill="#1c2b30" opacity="0.35" />
        <rect x="1119" y="219" width="46" height="7" rx="1.500" fill="#1c2b30" />
        <rect x="1130" y="182" width="24" height="37" fill="#ffd9a0" />
        <path d="M1130 182h24M1138 182v37M1146 182v37" stroke="#1c2b30" stroke-width="2" />
        <path d="M1125 182 L1142 164 L1159 182Z" fill="#1c2b30" />
        <rect x="1141" y="154" width="2" height="12" fill="#1c2b30" />
      </g>

      <rect width="1200" height="760" filter="url(#grain)" opacity="0.13" style={{ 'mix-blend-mode': 'overlay' }} />
    </svg>
  );
}
