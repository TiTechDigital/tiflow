"use client";

import { Recovery } from "@/components/Recovery";

export default function PageError({ reset }: { reset: () => void }) {
  return <Recovery retry={reset} />;
}
