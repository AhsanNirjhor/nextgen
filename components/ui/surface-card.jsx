import { cn } from "../../lib/cn";

export function SurfaceCard({ className, children }) {
  return <article className={cn("surface-card", className)}>{children}</article>;
}
