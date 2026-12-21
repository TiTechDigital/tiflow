import React from "react";

/**
 * Dynamic stacked slanted blue bars forming the Tiflow mark.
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
      <path d="M5 7H27L24.5 12H5V7Z" fill="#2563EB" />
      <path d="M5 14.5H22L19.5 19.5H5V14.5Z" fill="#2563EB" />
      <path d="M5 22H15L12.5 27H5V22Z" fill="#2563EB" />
    </svg>
  );
}
