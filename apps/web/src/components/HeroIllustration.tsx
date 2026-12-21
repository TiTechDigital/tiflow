"use client";

import React from "react";

/**
 * Hero illustration. Story, left to right: the portal menu changed
 * ("Note di credito" -> "Documenti contabili"), the robot follows the new item,
 * all three selected rows travel as one stack of PDFs into the right folder, three of three verified.
 * Built on a shared grid: window and folder share a baseline, one stroke weight,
 * ink only for the focal file, grey for everything secondary.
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
        neu1: "Documenti",
        neu2: "contabili",
        master: "Anagrafica",
        title: "Documenti contabili",
        count: "3 di 3 documenti",
        moved: "spostato",
        path1: "Amministrazione /",
        path2: "Note di credito / Dicembre",
        verified: "3/3 verificati",
      }
    : {
        orders: "Orders",
        old: "Credit notes",
        neu1: "Accounting",
        neu2: "documents",
        master: "Master data",
        title: "Accounting documents",
        count: "3 of 3 documents",
        moved: "moved",
        path1: "Accounting /",
        path2: "Credit notes / December",
        verified: "3/3 verified",
      };

  const rows = [
    ["NC-2025/0418", "2.410,00 €"],
    ["NC-2025/0419", "890,50 €"],
    ["NC-2025/0420", "1.145,00 €"],
  ];
  const files = ["NC-2025-0418.pdf", "NC-2025-0419.pdf", "NC-2025-0420.pdf"];

  return (
    <div className="w-full max-w-[340px] lg:max-w-[540px] select-none" aria-hidden="true">
      <svg viewBox="0 12 560 232" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto overflow-visible">
        {/* === PORTAL WINDOW (y 24 to 232) === */}
        <rect x="8" y="24" width="296" height="208" rx="10" fill="#FFFFFF" stroke={line} strokeWidth="1.5" />
        <path d="M8 34a10 10 0 0 1 10-10h276a10 10 0 0 1 10 10v26H8z" fill="#F6F5F4" />
        <line x1="8" y1="60" x2="304" y2="60" stroke={soft} strokeWidth="1.5" />
        <circle cx="24" cy="42" r="3.5" fill={line} />
        <circle cx="37" cy="42" r="3.5" fill={line} />
        <circle cx="50" cy="42" r="3.5" fill={line} />
        <rect x="66" y="35" width="226" height="15" rx="7.5" fill="#FFFFFF" stroke={soft} />
        <text x="78" y="46" fontSize="9" fill={muted} className="font-mono">fornitori.esselunga-demo.it</text>

        {/* Sidebar */}
        <line x1="116" y1="60" x2="116" y2="232" stroke={soft} strokeWidth="1.5" />
        <text x="22" y="86" fontSize="11" fill={muted}>{t.orders}</text>

        {/* Old menu spot (gone) */}
        <rect x="14" y="104" width="94" height="24" rx="4" stroke={line} strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="22" y="120" fontSize="10.5" fill="#A09D98" textDecoration="line-through">{t.old}</text>
        <circle cx="108" cy="104" r="6" fill="#FFFFFF" stroke="#A09D98" strokeWidth="1.2" />
        <path d="M105.7 101.7l4.6 4.6M110.3 101.7l-4.6 4.6" stroke="#A09D98" strokeWidth="1.4" strokeLinecap="round" />

        {/* Robot follows the change */}
        <path d="M60 131V145" stroke={blue} strokeWidth="1.6" strokeDasharray="3 3" strokeLinecap="round" />
        <path d="M56 142l4 5 4-5" stroke={blue} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="70" y="143" fontSize="9" fontStyle="italic" fill={blue}>{t.moved}</text>

        {/* New menu spot */}
        <rect x="14" y="150" width="94" height="38" rx="5" fill="#EBF5FE" stroke={blue} strokeWidth="1.3" />
        <text x="22" y="166" fontSize="11" fontWeight="600" fill={blue}>{t.neu1}</text>
        <text x="22" y="179" fontSize="11" fontWeight="600" fill={blue}>{t.neu2}</text>
        <text x="22" y="212" fontSize="11" fill={muted}>{t.master}</text>

        {/* Table */}
        <text x="134" y="86" fontSize="12" fontWeight="700" fill={ink}>{t.title}</text>
        <line x1="126" y1="98" x2="296" y2="98" stroke={soft} strokeWidth="1.5" />
        <rect x="126" y="102" width="170" height="86" rx="4" fill={blue} opacity="0.08" />
        {rows.map(([id, amount], i) => (
          <g key={id}>
            <text x="134" y={119 + i * 30} fontSize="10" fill={ink} className="font-mono">{id}</text>
            <text x="288" y={119 + i * 30} fontSize="10" fill={muted} textAnchor="end">{amount}</text>
            <line x1="126" y1={130 + i * 30} x2="296" y2={130 + i * 30} stroke={soft} strokeWidth="1.5" />
          </g>
        ))}
        <text x="134" y="214" fontSize="9.5" fill={muted}>{t.count}</text>

        {/* === FIRST ROW'S FILE TRAVELS INTO THE FOLDER (middle row, y 145) === */}
        <path d="M304 145H328" stroke={blue} strokeWidth="1.6" strokeDasharray="4 4" strokeLinecap="round" />
        <path d="M372 145H388" stroke={blue} strokeWidth="1.6" strokeDasharray="4 4" strokeLinecap="round" />
        <path d="M384 140l6 5-6 5" stroke={blue} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

        <g>
          {[8, 4].map((d) => (
            <rect key={d} x={332 + d} y={122 - d} width="36" height="46" rx="4" fill="#FFFFFF" stroke={line} strokeWidth="1.5" />
          ))}
          <path d="M336 122h18l8 8v34a4 4 0 0 1-4 4h-22a4 4 0 0 1-4-4v-38a4 4 0 0 1 4-4z" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M354 122v8h8" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="339" y="146" width="24" height="12" rx="2" fill="#FDECEA" />
          <text x="351" y="155" fontSize="8" fontWeight="700" fill="#B3261E" textAnchor="middle">PDF</text>
        </g>

        {/* === FOLDER (y 78 to 232, same baseline as the window) === */}
        <path d="M392 86a8 8 0 0 1 8-8h40l12 14h92a8 8 0 0 1 8 8v124a8 8 0 0 1-8 8H400a8 8 0 0 1-8-8z" fill="#BFDDF6" stroke={blue} strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="406" y="100" width="140" height="70" rx="4" fill="#FFFFFF" stroke={line} strokeWidth="1.5" />
        {files.map((f, i) => (
          <text key={f} x="416" y={118 + i * 13} fontSize="9" fill={ink} className="font-mono">{f}</text>
        ))}
        <path d="M392 162a8 8 0 0 1 8-8h144a8 8 0 0 1 8 8v62a8 8 0 0 1-8 8H400a8 8 0 0 1-8-8z" fill={blue} />
        <text x="406" y="175" fontSize="10.5" fill="#FFFFFF" opacity="0.8">{t.path1}</text>
        <text x="406" y="190" fontSize="10.5" fontWeight="600" fill="#FFFFFF">{t.path2}</text>
        <rect x="406" y="200" width="96" height="20" rx="10" fill="#FFFFFF" />
        <circle cx="418" cy="210" r="5" fill="#0F8A4F" />
        <path d="M415.6 210l1.8 1.8 3.2-3.6" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="428" y="213.5" fontSize="9.5" fontWeight="600" fill="#0F6B3E">{t.verified}</text>
      </svg>
    </div>
  );
}
