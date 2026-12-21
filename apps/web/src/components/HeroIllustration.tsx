"use client";

import React from "react";

/**
 * Hero illustration: a real-looking supplier portal whose menu just changed
 * ("Note di credito" moved to "Documenti contabili"). The robot's first try hits
 * the old spot, bends to the new one, and the file still lands in the right
 * folder, verified. Uses real labels and file names, not placeholder bars.
 */
export function HeroIllustration({ isIt }: { isIt: boolean }) {
  const ink = "#191918";
  const muted = "#615D59";
  const line = "#CFCDC8";
  const soft = "#EAE9E6";
  const blue = "#0066C4";

  const t = isIt
    ? {
        orders: "Ordini",
        old: "Note di credito",
        neu: "Documenti contabili",
        master: "Anagrafica",
        title: "Documenti contabili",
        path1: "Amministrazione /",
        path2: "Note di credito / Dicembre",
        verified: "3/3 verificati",
        moved: "spostato",
      }
    : {
        orders: "Orders",
        old: "Credit notes",
        neu: "Accounting documents",
        master: "Master data",
        title: "Accounting documents",
        path1: "Accounting /",
        path2: "Credit notes / December",
        verified: "3/3 verified",
        moved: "moved",
      };

  const rows = [
    ["NC-2025/0418", "2.410,00 €"],
    ["NC-2025/0419", "890,50 €"],
    ["NC-2025/0420", "1.145,00 €"],
  ];

  return (
    <div className="w-full max-w-[340px] lg:max-w-[540px] select-none" aria-hidden="true">
      <svg viewBox="0 0 560 330" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto overflow-visible">
        <ellipse cx="280" cy="316" rx="262" ry="7" fill={ink} opacity="0.05" />

        {/* === PORTAL WINDOW === */}
        <rect x="8" y="24" width="296" height="280" rx="10" fill="#FFFFFF" stroke={line} strokeWidth="1.5" />
        <path d="M8 34a10 10 0 0 1 10-10h276a10 10 0 0 1 10 10v26H8z" fill="#F6F5F4" />
        <line x1="8" y1="60" x2="304" y2="60" stroke={soft} strokeWidth="1.5" />
        <circle cx="24" cy="42" r="3.5" fill={line} />
        <circle cx="37" cy="42" r="3.5" fill={line} />
        <circle cx="50" cy="42" r="3.5" fill={line} />
        <rect x="66" y="35" width="226" height="15" rx="7.5" fill="#FFFFFF" stroke={soft} />
        <text x="78" y="46" fontSize="9" fill={muted} className="font-mono">fornitori.esselunga-demo.it</text>

        {/* Sidebar */}
        <line x1="116" y1="60" x2="116" y2="304" stroke={soft} strokeWidth="1.5" />
        <text x="20" y="90" fontSize="11" fill={muted}>{t.orders}</text>

        {/* Old spot: gone */}
        <rect x="14" y="102" width="94" height="24" rx="4" stroke={line} strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="22" y="118" fontSize="11" fill="#A09D98" textDecoration="line-through">{t.old}</text>

        {/* New spot */}
        <rect x="14" y="148" width="94" height="38" rx="5" fill="#EBF5FE" stroke={blue} strokeWidth="1.3" />
        <text x="22" y="164" fontSize="11" fontWeight="600" fill={blue}>{t.neu.split(" ")[0]}</text>
        <text x="22" y="177" fontSize="11" fontWeight="600" fill={blue}>{t.neu.split(" ").slice(1).join(" ")}</text>

        <text x="20" y="212" fontSize="11" fill={muted}>{t.master}</text>

        {/* Main panel */}
        <text x="140" y="88" fontSize="12" fontWeight="700" fill={ink}>{t.title}</text>
        <line x1="140" y1="100" x2="292" y2="100" stroke={soft} strokeWidth="1.5" />
        {rows.map(([id, amount], i) => (
          <g key={id}>
            {i === 0 && <rect x="134" y="106" width="162" height="26" rx="4" fill={blue} opacity="0.07" />}
            <text x="140" y={123 + i * 30} fontSize="10" fill={ink} className="font-mono">{id}</text>
            <text x="290" y={123 + i * 30} fontSize="10" fill={muted} textAnchor="end">{amount}</text>
            <line x1="140" y1={138 + i * 30} x2="292" y2={138 + i * 30} stroke="#F0EFEC" strokeWidth="1.5" />
          </g>
        ))}

        {/* === ROBOT PATH === */}
        {/* Attempt 1: old spot, fails */}
        <path d="M118 144C114 136 111 130 108 126" stroke={line} strokeWidth="1.8" strokeDasharray="4 4" strokeLinecap="round" />
        <circle cx="106" cy="103" r="6.5" fill="#FFFFFF" stroke="#A09D98" strokeWidth="1.2" />
        <path d="M103.5 100.5l5 5M108.5 100.5l-5 5" stroke="#A09D98" strokeWidth="1.5" strokeLinecap="round" />
        {/* Attempt 2: new spot */}
        <path d="M118 144C114 152 112 158 108 162" stroke={blue} strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
        <path d="M112 157l-4 5 7 1" stroke={blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="117" cy="144" r="8" fill="#FFFFFF" stroke={blue} strokeWidth="1.5" />
        <circle cx="117" cy="144" r="4" fill={blue} />

        {/* Out of the portal into the folder */}
        <path d="M304 206C336 206 350 214 384 214" stroke={blue} strokeWidth="1.8" strokeDasharray="5 6" strokeLinecap="round" />

        {/* === FILE IN TRANSIT === */}
        <g transform="translate(318 118) rotate(-5)">
          <rect width="44" height="54" rx="4" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <path d="M8 13h22M8 21h28M8 29h18" stroke={line} strokeWidth="2" strokeLinecap="round" />
          <rect x="8" y="36" width="22" height="10" rx="2" fill="#FDECEA" />
          <text x="19" y="44" fontSize="7" fontWeight="700" fill="#B3261E" textAnchor="middle">PDF</text>
        </g>

        {/* === FOLDER === */}
        <g>
          <path d="M384 126a8 8 0 0 1 8-8h46l12 14h84a8 8 0 0 1 8 8v128a8 8 0 0 1-8 8H392a8 8 0 0 1-8-8z" fill="#BFDDF6" stroke={blue} strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="402" y="146" width="128" height="40" rx="4" fill="#FFFFFF" stroke={line} strokeWidth="1.5" />
          <rect x="408" y="156" width="128" height="40" rx="4" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <text x="418" y="172" fontSize="9" fill={ink} className="font-mono">NC-2025-0418.pdf</text>
          <text x="418" y="185" fontSize="9" fill={muted} className="font-mono">NC-2025-0419.pdf</text>
          <path d="M384 184a8 8 0 0 1 8-8h128a8 8 0 0 1 8 8v66a8 8 0 0 1-8 8H392a8 8 0 0 1-8-8z" fill={blue} />
          <text x="396" y="206" fontSize="10.5" fill="#FFFFFF" opacity="0.8">{t.path1}</text>
          <text x="396" y="220" fontSize="10.5" fontWeight="600" fill="#FFFFFF">{t.path2}</text>
          <rect x="396" y="230" width="86" height="18" rx="9" fill="#FFFFFF" />
          <circle cx="407" cy="239" r="5" fill="#0F8A4F" />
          <path d="M404.5 239l2 2 3.5-4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="416" y="243" fontSize="9.5" fontWeight="600" fill="#0F6B3E">{t.verified}</text>
        </g>
      </svg>
    </div>
  );
}
