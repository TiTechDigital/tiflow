import { TiflowLogo } from "@/components/TiflowLogo";

export default function Loading() {
  return (
    <div role="status" className="flex min-h-64 items-center justify-center">
      <TiflowLogo className="size-8 motion-safe:animate-pulse" />
      <span className="sr-only">Tiflow…</span>
    </div>
  );
}
