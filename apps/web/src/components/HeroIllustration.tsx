"use client";

import React from "react";

/**
 * Bold, expressive thick-ink comic/editorial SVG inspired by classic Mac charm:
 * Smiling retro computer sending crisp PDF credit notes along dashed arcs
 * into a bright cobalt-blue folder stamped with a bold white checkmark.
 */
export function HeroIllustration() {
  return (
    <div className="w-full max-w-[460px] select-none" aria-hidden="true">
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        {/* Playful ink sparkles & speed lines */}
        <g className="codex-sparkle-1">
          <path
            d="M72 48L75.5 60.5L88 64L75.5 67.5L72 80L68.5 67.5L56 64L68.5 60.5L72 48Z"
            fill="#111827"
          />
        </g>
        <g className="codex-sparkle-2">
          <path
            d="M424 148L427 159L438 162L427 165L424 176L421 165L410 162L421 159L424 148Z"
            fill="#111827"
          />
        </g>
        {/* Left & right comic motion ticks */}
        <path
          d="M28 118L44 128M22 150H40M28 182L44 172"
          stroke="#111827"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M446 196L432 204M450 220H436"
          stroke="#111827"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Soft circular halo behind arcs */}
        <circle cx="290" cy="145" r="78" fill="#EEF2FF" opacity="0.7" />

        {/* Dashed flight arcs from monitor to folder */}
        <path
          d="M214 118C246 72 308 62 338 96"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <path
          d="M230 168C258 148 282 146 314 166"
          stroke="#111827"
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* === RETRO SMILING COMPUTER === */}
        <g>
          {/* Chunky base pedestal shadow */}
          <path
            d="M84 268H222L232 292H74L84 268Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <line x1="88" y1="278" x2="218" y2="278" stroke="#111827" strokeWidth="2.5" />

          {/* Computer thick black offset shadow */}
          <rect
            x="64"
            y="108"
            width="176"
            height="164"
            rx="16"
            fill="#111827"
          />
          {/* Main CRT monitor casing */}
          <rect
            x="56"
            y="100"
            width="176"
            height="164"
            rx="16"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.8"
          />

          {/* Inner screen bezel */}
          <rect
            x="78"
            y="122"
            width="132"
            height="100"
            rx="10"
            fill="#EEF2FF"
            stroke="#111827"
            strokeWidth="3.4"
          />

          {/* Smiling retro face on screen */}
          <g className="codex-face-blink">
            <rect x="114" y="148" width="9" height="18" rx="4.5" fill="#111827" />
            <rect x="164" y="148" width="9" height="18" rx="4.5" fill="#111827" />
          </g>
          {/* Cute nose curve */}
          <path
            d="M144 150V172C144 176 141 178 137 177"
            stroke="#111827"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Big happy smile */}
          <path
            d="M118 188C130 206 160 206 172 188"
            stroke="#111827"
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          {/* Classic floppy slot & indicator LED */}
          <rect x="150" y="238" width="56" height="9" rx="4.5" fill="#111827" />
          <rect x="82" y="238" width="16" height="9" rx="4.5" fill="#2563EB" stroke="#111827" strokeWidth="2" />
          <circle cx="110" cy="242.5" r="4" fill="#10B981" stroke="#111827" strokeWidth="2" />
        </g>

        {/* === FLYING PDF CREDIT NOTES === */}
        {/* Document 1 (top left flying) */}
        <g className="codex-doc-1">
          <g transform="translate(244 48) rotate(-14)">
            <rect
              x="4"
              y="4"
              width="48"
              height="60"
              rx="5"
              fill="#111827"
            />
            <rect
              x="0"
              y="0"
              width="48"
              height="60"
              rx="5"
              fill="#FFFFFF"
              stroke="#111827"
              strokeWidth="3"
            />
            <path
              d="M10 16H38M10 26H34M10 36H30M10 46H26"
              stroke="#111827"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Document 2 (top right flying) */}
        <g className="codex-doc-2">
          <g transform="translate(344 62) rotate(12)">
            <rect
              x="4"
              y="4"
              width="50"
              height="62"
              rx="5"
              fill="#111827"
            />
            <rect
              x="0"
              y="0"
              width="50"
              height="62"
              rx="5"
              fill="#FFFFFF"
              stroke="#111827"
              strokeWidth="3"
            />
            <path
              d="M11 16H39M11 26H36M11 36H32M11 46H28"
              stroke="#111827"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Document 3 (tucked right into folder!) */}
        <g transform="translate(310 156) rotate(-16)">
          <rect
            x="0"
            y="0"
            width="52"
            height="62"
            rx="5"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.2"
          />
          <path
            d="M10 16H40M10 26H34M10 36H28"
            stroke="#111827"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>

        {/* === BRIGHT COBALT BLUE CHECKMARK FOLDER === */}
        <g className="codex-folder">
          {/* Offset thick shadow */}
          <path
            d="M278 192H334L348 208H422C428.6 208 434 213.4 434 220V288C434 294.6 428.6 300 422 300H278C271.4 300 266 294.6 266 288V204C266 197.4 271.4 192 278 192Z"
            fill="#111827"
          />
          {/* Back tab */}
          <path
            d="M270 184H326L340 200H414C420.6 200 426 205.4 426 212V280C426 286.6 420.6 292 414 292H270C263.4 292 258 286.6 258 280V196C258 189.4 263.4 184 270 184Z"
            fill="#1D4ED8"
            stroke="#111827"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          {/* Crisp white papers peeking inside */}
          <rect
            x="278"
            y="194"
            width="124"
            height="34"
            rx="4"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3"
          />
          {/* Front bright blue flap */}
          <path
            d="M270 212H414C420.6 212 426 217.4 426 224V280C426 286.6 420.6 292 414 292H270C263.4 292 258 286.6 258 280V224C258 217.4 263.4 212 270 212Z"
            fill="#2563EB"
            stroke="#111827"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          {/* Bold white checkmark */}
          <path
            d="M316 254L334 272L368 236"
            stroke="#FFFFFF"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
