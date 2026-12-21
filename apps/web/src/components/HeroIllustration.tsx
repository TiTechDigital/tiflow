"use client";

import React from "react";

/**
 * Hero illustration: a supplier portal sends documents into a verified folder.
 * Flat, thin-line style in the product palette (ink, warm grey, one blue).
 */
export function HeroIllustration() {
  return (
    <div className="w-full max-w-[280px] lg:max-w-[440px] select-none" aria-hidden="true">
      <svg viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto overflow-visible">
        {/* Soft ground shadow */}
        <ellipse cx="240" cy="296" rx="200" ry="8" fill="#191918" opacity="0.05" />

        {/* === PORTAL WINDOW === */}
        <g>
          <rect x="8" y="48" width="190" height="220" rx="10" fill="#FFFFFF" stroke="#CFCDC8" strokeWidth="1.5" />
          <path d="M8 58a10 10 0 0 1 10-10h170a10 10 0 0 1 10 10v22H8z" fill="#F6F5F4" />
          <line x1="8" y1="80" x2="198" y2="80" stroke="#EAE9E6" strokeWidth="1.5" />
          <circle cx="24" cy="64" r="3.5" fill="#CFCDC8" />
          <circle cx="37" cy="64" r="3.5" fill="#CFCDC8" />
          <circle cx="50" cy="64" r="3.5" fill="#CFCDC8" />
          <rect x="68" y="58" width="116" height="12" rx="6" fill="#FFFFFF" stroke="#EAE9E6" />

          {/* Sidebar */}
          <line x1="64" y1="80" x2="64" y2="268" stroke="#EAE9E6" strokeWidth="1.5" />
          <rect x="18" y="94" width="34" height="6" rx="3" fill="#CFCDC8" />
          <rect x="18" y="114" width="30" height="6" rx="3" fill="#CFCDC8" />
          <rect x="14" y="132" width="44" height="18" rx="4" fill="#EBF5FE" />
          <rect x="18" y="138" width="34" height="6" rx="3" fill="#0066C4" />
          <rect x="18" y="164" width="28" height="6" rx="3" fill="#CFCDC8" />

          {/* Table */}
          <rect x="76" y="94" width="48" height="8" rx="4" fill="#191918" />
          <line x1="76" y1="114" x2="186" y2="114" stroke="#EAE9E6" strokeWidth="1.5" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="76" y={126 + i * 32} width={i === 1 ? 62 : 54} height="6" rx="3" fill={i === 1 ? "#0066C4" : "#CFCDC8"} />
              <rect x="76" y={138 + i * 32} width="32" height="5" rx="2.5" fill="#EAE9E6" />
              <rect x="156" y={126 + i * 32} width="30" height="6" rx="3" fill="#CFCDC8" />
              <line x1="76" y1={152 + i * 32} x2="186" y2={152 + i * 32} stroke="#F0EFEC" strokeWidth="1.5" />
            </g>
          ))}
          {/* Highlighted row */}
          <rect x="72" y="154" width="118" height="26" rx="5" fill="#0066C4" opacity="0.07" stroke="#0066C4" strokeWidth="1.2" strokeDasharray="4 3" />
        </g>

        {/* === PATH OF THE ROBOT === */}
        <path d="M198 167C232 167 244 146 276 146" stroke="#0066C4" strokeWidth="1.8" strokeDasharray="5 6" strokeLinecap="round" />
        <path d="M198 167C232 167 244 188 276 188" stroke="#0066C4" strokeWidth="1.8" strokeDasharray="5 6" strokeLinecap="round" opacity="0.5" />
        <path d="M198 167C226 167 238 112 276 104" stroke="#0066C4" strokeWidth="1.8" strokeDasharray="5 6" strokeLinecap="round" opacity="0.5" />

        {/* === DOCUMENTS IN TRANSIT === */}
        <g transform="translate(226 96) rotate(-8)">
          <rect width="34" height="44" rx="4" fill="#FFFFFF" stroke="#CFCDC8" strokeWidth="1.5" />
          <path d="M8 14h18M8 22h14M8 30h16" stroke="#CFCDC8" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g transform="translate(236 140) rotate(4)">
          <rect width="38" height="48" rx="4" fill="#FFFFFF" stroke="#191918" strokeWidth="1.5" />
          <path d="M9 15h20M9 24h16M9 33h18" stroke="#191918" strokeWidth="2" strokeLinecap="round" />
          <rect x="9" y="38" width="12" height="5" rx="2.5" fill="#0066C4" />
        </g>

        {/* === FOLDER === */}
        <g>
          <path d="M298 128a8 8 0 0 1 8-8h40l12 14h68a8 8 0 0 1 8 8v110a8 8 0 0 1-8 8H306a8 8 0 0 1-8-8z" fill="#BFDDF6" stroke="#0066C4" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Documents inside */}
          <rect x="318" y="140" width="96" height="40" rx="4" fill="#FFFFFF" stroke="#CFCDC8" strokeWidth="1.5" />
          <path d="M328 154h46M328 164h30" stroke="#CFCDC8" strokeWidth="2" strokeLinecap="round" />
          <rect x="324" y="150" width="96" height="40" rx="4" fill="#FFFFFF" stroke="#191918" strokeWidth="1.5" />
          <path d="M334 164h50M334 174h34" stroke="#191918" strokeWidth="2" strokeLinecap="round" />
          {/* Front */}
          <path d="M298 176a8 8 0 0 1 8-8h104a8 8 0 0 1 8 8v72a8 8 0 0 1-8 8H306a8 8 0 0 1-8-8z" fill="#0066C4" />
          <rect x="298" y="176" width="120" height="3" fill="#FFFFFF" opacity="0.18" />
          <rect x="314" y="232" width="52" height="5" rx="2.5" fill="#FFFFFF" opacity="0.6" />
          <rect x="314" y="242" width="32" height="4" rx="2" fill="#FFFFFF" opacity="0.35" />
          {/* Verified badge */}
          <circle cx="388" cy="212" r="22" fill="#FFFFFF" />
          <circle cx="388" cy="212" r="18" fill="#0F8A4F" />
          <path d="M379 212l7 7 13-14" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
