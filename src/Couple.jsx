// Faceless couple illustration (back view): bride in hijab-style dupatta & red lehenga,
// groom in black sherwani & kufi, holding hands beneath a mihrab arch.
export default function Couple() {
  return (
    <svg viewBox="0 0 300 410" role="img" aria-label="Bride and groom holding hands beneath an arch" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="cp-zari" width="16" height="16" patternUnits="userSpaceOnUse">
          <g fill="#E2B866" opacity="0.75">
            <circle cx="8" cy="8" r="1.5" />
            <circle cx="8" cy="4.6" r="0.9" /><circle cx="8" cy="11.4" r="0.9" />
            <circle cx="4.6" cy="8" r="0.9" /><circle cx="11.4" cy="8" r="0.9" />
            <circle cx="0" cy="0" r="0.7" /><circle cx="16" cy="16" r="0.7" />
            <circle cx="16" cy="0" r="0.7" /><circle cx="0" cy="16" r="0.7" />
          </g>
        </pattern>
        <linearGradient id="cp-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F1DBB9" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F1DBB9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cp-veil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A3212B" />
          <stop offset="1" stopColor="#7E1620" />
        </linearGradient>
      </defs>

      {/* Mihrab arch + crescent */}
      <path d="M44 400 L44 160 Q44 70 150 26 Q256 70 256 160 L256 400" fill="url(#cp-arch)" stroke="#A5713C" strokeOpacity="0.45" strokeWidth="1.5" />
      <path d="M56 400 L56 164 Q56 84 150 42 Q244 84 244 164 L244 400" fill="none" stroke="#A5713C" strokeOpacity="0.25" strokeWidth="1" />
      <path d="M150 4 a9 9 0 1 0 6 16 a7 7 0 1 1 -6 -16 Z" fill="#A5713C" />
      <path d="M163 9 l1.2 2.6 2.8.3 -2.1 1.9.6 2.8 -2.5-1.4 -2.5 1.4.6-2.8 -2.1-1.9 2.8-.3 Z" fill="#A5713C" />

      {/* Ground shadow */}
      <ellipse cx="140" cy="390" rx="122" ry="9" fill="#5B3B24" opacity="0.12" />

      {/* ---------- Groom ---------- */}
      {/* trousers */}
      <path d="M180 296 L202 296 L200 380 L184 380 Z" fill="#2B2A30" />
      <path d="M208 296 L230 296 L226 380 L210 380 Z" fill="#2B2A30" />
      <path d="M180 378 h22 v8 h-24 Z M208 378 h20 l2 8 h-22 Z" fill="#141317" />
      {/* sherwani */}
      <path d="M172 118 Q174 104 196 101 L214 101 Q236 104 238 118 L244 250 Q247 284 243 304 L167 304 Q163 284 166 250 Z" fill="#1C1B21" />
      <path d="M205 112 L205 302" stroke="#000" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M168 296 L242 296" stroke="#C9973E" strokeWidth="2" />
      <path d="M167 301 L243 301" stroke="#C9973E" strokeWidth="1" strokeDasharray="2 3" />
      {/* right arm (far side) */}
      <path d="M236 116 Q248 124 248 150 L250 232 Q250 240 243 240 L238 150 Z" fill="#17161B" />
      <path d="M239 234 L250 232" stroke="#C9973E" strokeWidth="2" />
      {/* left arm reaching to bride */}
      <path d="M176 114 Q164 120 162 146 L150 222 L160 226 L176 150 Z" fill="#17161B" />
      <path d="M149 219 L161 223" stroke="#C9973E" strokeWidth="2" />
      {/* neck, collar, head, kufi */}
      <rect x="197" y="86" width="16" height="16" rx="3" fill="#C89470" />
      <path d="M193 99 Q205 94 217 99 L217 106 Q205 102 193 106 Z" fill="#C9973E" />
      <ellipse cx="205" cy="72" rx="20" ry="23" fill="#1E1714" />
      <ellipse cx="185.5" cy="76" rx="3" ry="5.5" fill="#C89470" />
      <ellipse cx="224.5" cy="76" rx="3" ry="5.5" fill="#C89470" />
      <path d="M185 62 Q185 40 205 40 Q225 40 225 62 Z" fill="#F4E6CF" />
      <path d="M185 62 Q205 57 225 62" stroke="#C9973E" strokeWidth="2" fill="none" />
      <path d="M190 52 Q205 46 220 52" stroke="#C9973E" strokeWidth="0.8" strokeDasharray="1.5 2.5" fill="none" />

      {/* ---------- Bride ---------- */}
      {/* lehenga skirt */}
      <path d="M98 172 L132 172 Q152 280 178 384 L36 384 Q70 280 98 172 Z" fill="#951B23" />
      <path d="M98 172 L132 172 Q152 280 178 384 L36 384 Q70 280 98 172 Z" fill="url(#cp-zari)" />
      <path d="M36 384 L178 384" stroke="#D4A24C" strokeWidth="5" />
      <path d="M40 376 L174 376" stroke="#D4A24C" strokeWidth="1" strokeDasharray="3 3" />
      {/* dupatta over head, down the back, flowing into a train */}
      <path d="M110 50 Q135 52 136 88 Q138 108 130 122 Q120 200 124 296 Q128 352 146 386 L6 390 Q34 336 58 262 Q80 186 86 116 Q82 96 84 86 Q86 52 110 50 Z" fill="url(#cp-veil)" opacity="0.96" />
      <path d="M110 50 Q135 52 136 88 Q138 108 130 122 Q120 200 124 296 Q128 352 146 386 L6 390 Q34 336 58 262 Q80 186 86 116 Q82 96 84 86 Q86 52 110 50 Z" fill="url(#cp-zari)" opacity="0.8" />
      <path d="M136 88 Q138 108 130 122 Q120 200 124 296 Q128 352 146 386" fill="none" stroke="#D4A24C" strokeWidth="3.5" />
      <path d="M86 116 Q80 186 58 262 Q34 336 6 390" fill="none" stroke="#D4A24C" strokeWidth="3.5" />
      <path d="M6 390 L146 386" stroke="#D4A24C" strokeWidth="4" />
      <path d="M98 60 Q110 54 124 60" fill="none" stroke="#D4A24C" strokeWidth="1.2" opacity="0.7" />
      {/* bride's arm (sleeve) reaching to groom */}
      <path d="M128 132 Q140 150 144 190 L150 224 L141 227 L134 194 Q127 160 124 140 Z" fill="#8A1A22" />
      <path d="M140 216 L150 213" stroke="#D4A24C" strokeWidth="2.5" />
      {/* joined hands */}
      <ellipse cx="151" cy="230" rx="6.5" ry="5" fill="#C89470" />
      <ellipse cx="147" cy="231" rx="5" ry="4.2" fill="#D6A07C" />
      <circle cx="145" cy="226" r="1.3" fill="#D4A24C" />

      {/* falling petals */}
      <path d="M268 220 q8 -10 4 -20 q-10 6 -4 20 Z" fill="#C4737C" opacity="0.7" />
      <path d="M28 130 q8 -9 3 -18 q-9 6 -3 18 Z" fill="#CE7548" opacity="0.55" />
      <path d="M270 330 q6 -8 3 -15 q-8 5 -3 15 Z" fill="#A67C9C" opacity="0.55" />
    </svg>
  )
}
