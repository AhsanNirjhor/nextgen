import Link from "next/link";
import { cn } from "../../lib/cn";

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  href,
  ...props
}) {
  const classes = cn("btn", `btn-${variant}`, `btn-${size}`, className);

  if (href) {
    const isExternal =
      href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

    if (isExternal) {
      return (
        <a className={classes} href={href}>
          {children}
        </a>
      );
    }

    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
