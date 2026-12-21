"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Dialog({ label, onDismiss, children, sheet = false }: {
  label: string;
  onDismiss: () => void;
  children: ReactNode;
  sheet?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = ref.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    node.showModal();
    return () => {
      node.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={onDismiss}
      onClick={event => { if (event.target === event.currentTarget) onDismiss(); }}
      className={`m-auto max-h-[90dvh] bg-transparent backdrop:bg-black/40 ${
        sheet ? "mt-auto mb-0 w-full max-w-none" : "w-[calc(100%-2rem)] max-w-md rounded-lg"
      }`}
    >
      {children}
    </dialog>
  );
}
