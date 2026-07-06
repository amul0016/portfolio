import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("glass glass-hover rounded-2xl p-6 sm:p-8", className)}>
      {children}
    </div>
  );
}
