"use client";

import React from "react";

/**
 * Hero illustration: the portal menu has changed ("Note di credito" moved),
 * the robot's first attempt hits the old spot, the path bends to the new one
 * and the documents still reach the verified folder.
 * Flat, thin-line style in the product palette.
 */
export function HeroIllustration() {
  const ink = "#191918";
  const line = "#CFCDC8";
  const soft = "#EAE9E6";
  const blue = "#0066C4";

  return (
    <div className="w-full max-w-[320px] lg:max-w-[500px] select-none" aria-hidden="true">
      <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto overflow-visible">
        <ellipse cx="250" cy="300" rx="232" ry="8" fill={ink} opacity="0.05" />

        {/* === PORTAL WINDOW === */}
        <rect x="8" y="40" width="240" height="250" rx="10" fill="#FFFFFF" stroke={line} strokeWidth="1.5" />
        <path d="M8 50a10 10 0 0 1 10-10h220a10 10 0 0 1 10 10v22H8z" fill="#F6F5F4" />
        <line x1="8" y1="72" x2="248" y2="72" stroke={soft} strokeWidth="1.5" />
        <circle cx="24" cy="56" r="3.5" fill={line} />
        <circle cx="37" cy="56" r="3.5" fill={line} />
        <circle cx="50" cy="56" r="3.5" fill={line} />
        <rect x="68" y="50" width="164" height="12" rx="6" fill="#FFFFFF" stroke={soft} />

        {/* Sidebar */}
        <line x1="96" y1="72" x2="96" y2="290" stroke={soft} strokeWidth="1.5" />
        <rect x="20" y="90" width="44" height="6" rx="3" fill={line} />
        {/* Old spot: the item is gone */}
        <rect x="14" y="106" width="74" height="22" rx="4" stroke={line} strokeWidth="1.2" strokeDasharray="3 3" />
        <rect x="22" y="114" width="40" height="6" rx="3" fill={soft} />
        <rect x="20" y="142" width="38" height="6" rx="3" fill={line} />
        {/* New spot */}
        <rect x="14" y="166" width="74" height="22" rx="4" fill="#EBF5FE" stroke={blue} strokeWidth="1.2" />
        <rect x="22" y="174" width="50" height="6" rx="3" fill={blue} />
        <rect x="20" y="206" width="46" height="6" rx="3" fill={line} />
        <rect x="20" y="226" width="34" height="6" rx="3" fill={line} />

        {/* Main: documents table */}
        <rect x="140" y="88" width="56" height="8" rx="4" fill={ink} />
        <line x1="140" y1="108" x2="236" y2="108" stroke={soft} strokeWidth="1.5" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="140" y={120 + i * 30} width="10" height="13" rx="2" fill={i < 3 ? "#EBF5FE" : "#F6F5F4"} stroke={i < 3 ? blue : line} strokeWidth="1" />
            <rect x="158" y={124 + i * 30} width={i === 0 ? 44 : 38} height="5" rx="2.5" fill={i < 3 ? ink : line} opacity={i < 3 ? 0.75 : 1} />
            <rect x="212" y={124 + i * 30} width="24" height="5" rx="2.5" fill={line} />
            <line x1="140" y1={142 + i * 30} x2="236" y2={142 + i * 30} stroke="#F0EFEC" strokeWidth="1.5" />
          </g>
        ))}

        {/* === ROBOT PATH === */}
        {/* First attempt: old spot, fails */}
        <path d="M118 146C110 136 104 124 92 118" stroke={line} strokeWidth="1.6" strokeDasharray="4 4" strokeLinecap="round" />
        <path d="M74 112l8 8M82 112l-8 8" stroke="#A09D98" strokeWidth="1.8" strokeLinecap="round" />
        {/* Bends to the new spot */}
        <path d="M118 146C110 158 104 170 93 176" stroke={blue} strokeWidth="1.8" strokeDasharray="4 4" strokeLinecap="round" />
        <path d="M98 171l-5 5 7 2" stroke={blue} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        {/* Robot node */}
        <circle cx="120" cy="146" r="9" fill="#FFFFFF" stroke={blue} strokeWidth="1.5" />
        <circle cx="120" cy="146" r="4.5" fill={blue} />

        {/* Out of the portal to the folder */}
        <path d="M236 165C268 165 276 150 300 150" stroke={blue} strokeWidth="1.8" strokeDasharray="5 6" strokeLinecap="round" />
        <path d="M300 150C318 150 326 170 340 176" stroke={blue} strokeWidth="1.8" strokeDasharray="5 6" strokeLinecap="round" />

        {/* === DOCUMENTS IN TRANSIT === */}
        <g transform="translate(262 100) rotate(-8)">
          <rect width="32" height="42" rx="4" fill="#FFFFFF" stroke={line} strokeWidth="1.5" />
          <path d="M8 13h16M8 21h12M8 29h14" stroke={line} strokeWidth="2" strokeLinecap="round" />
        </g>
        <g transform="translate(284 126) rotate(5)">
          <rect width="36" height="46" rx="4" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <path d="M9 14h18M9 23h14M9 32h16" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <rect x="9" y="37" width="12" height="5" rx="2.5" fill={blue} />
        </g>

        {/* === FOLDER === */}
        <g transform="translate(44 0)">
          <path d="M298 128a8 8 0 0 1 8-8h40l12 14h68a8 8 0 0 1 8 8v110a8 8 0 0 1-8 8H306a8 8 0 0 1-8-8z" fill="#BFDDF6" stroke={blue} strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="318" y="140" width="96" height="40" rx="4" fill="#FFFFFF" stroke={line} strokeWidth="1.5" />
          <path d="M328 154h46M328 164h30" stroke={line} strokeWidth="2" strokeLinecap="round" />
          <rect x="324" y="150" width="96" height="40" rx="4" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <path d="M334 164h50M334 174h34" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <path d="M298 176a8 8 0 0 1 8-8h104a8 8 0 0 1 8 8v72a8 8 0 0 1-8 8H306a8 8 0 0 1-8-8z" fill={blue} />
          <rect x="314" y="232" width="52" height="5" rx="2.5" fill="#FFFFFF" opacity="0.6" />
          <rect x="314" y="242" width="32" height="4" rx="2" fill="#FFFFFF" opacity="0.35" />
          <circle cx="388" cy="212" r="22" fill="#FFFFFF" />
          <circle cx="388" cy="212" r="18" fill="#0F8A4F" />
          <path d="M379 212l7 7 13-14" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
