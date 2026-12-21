import Link from "next/link";
import { ArrowUpRight, LoaderCircle, Play } from "lucide-react";
import { useApp } from "@/lib/app-store";
import type { Robot } from "@/lib/app-types";

export function RunAction({ robot, primary = false }: { robot: Robot; primary?: boolean }) {
  const { state, running, runRobotNow } = useApp();
  const it = state.locale === "it";
  const busy = running.includes(robot.id);
  const portal = state.connections.find(c => c.id === robot.portalConnectionId);
  const base = "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-semibold transition-colors";
  const size = primary ? "px-4 py-2 text-sm" : "px-2.5 py-1.5 text-caption";

  if (!portal?.mandateAccepted || portal.status !== "connected") {
    const label = portal && !portal.mandateAccepted
      ? it ? "Mandato" : "Mandate"
      : portal?.status === "needs_2fa"
        ? it ? "Verifica 2FA" : "Verify 2FA"
        : it ? "Riconnetti" : "Reconnect";
    return (
      <Link
        href={portal ? `/connections#${portal.id}` : "/connections"}
        aria-label={`${label} · ${robot.name}`}
        className={`${base} ${size} min-h-9 text-[#0059A9] hover:bg-[#EBF5FE]`}
      >
        {label}<ArrowUpRight aria-hidden className="size-3.5" />
      </Link>
    );
  }

  const label = busy ? it ? "In corso" : "Running"
    : primary ? it ? "Esegui ora" : "Run now" : it ? "Esegui" : "Run";
  return (
    <button
      type="button"
      disabled={busy}
      aria-busy={busy}
      aria-label={`${label} · ${robot.name}`}
      onClick={() => runRobotNow(robot.id)}
      className={`${base} ${size} disabled:cursor-progress ${primary
        ? "bg-[#0066C4] text-white hover:bg-[#0059A9]"
        : "border border-[#D4D3D0] bg-white hover:bg-[#F6F5F4]"}`}
    >
      {busy ? <LoaderCircle aria-hidden className="size-3.5 motion-safe:animate-spin" />
        : <Play aria-hidden className="size-3 fill-current" />}
      {label}
    </button>
  );
}
