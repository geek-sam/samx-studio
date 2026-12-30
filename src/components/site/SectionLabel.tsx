import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none border border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
      <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
      {children}
    </div>
  );
}
