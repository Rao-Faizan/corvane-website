import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <Link href="/" aria-label="Quadgentics — home" className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src="/logo-icon.png" alt="" aria-hidden width={320} height={346} priority className="h-8 w-auto shrink-0" />
      <span className={cn("text-[1.1875rem] font-bold tracking-[-0.03em]", light ? "text-white" : "text-ink")}>
        Quadgentics
      </span>
    </Link>
  );
}
