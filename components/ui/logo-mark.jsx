import Image from "next/image";
import { cn } from "../../lib/cn";

export function LogoMark({ className }) {
  return (
    <Image
      src="/corepulse-studio-logo.svg"
      alt="CorePulse Studio logo"
      width={520}
      height={160}
      className={cn("logo-mark", className)}
    />
  );
}
