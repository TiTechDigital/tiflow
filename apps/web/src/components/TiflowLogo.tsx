import React from "react";

/**
 * Dynamic stacked slanted bars in TiTech Digital Cobalt (#315CDB) + Teal (#066F68).
 */
export function TiflowLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 6.5H27L24.5 11.5H5V6.5Z" fill="#315CDB" />
      <path d="M5 14H22L19.5 19H5V14Z" fill="#315CDB" opacity="0.82" />
      <path d="M5 21.5H15L12.5 26.5H5V21.5Z" fill="#066F68" />
    </svg>
  );
}
