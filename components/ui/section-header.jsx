import { cn } from "../../lib/cn";

export function SectionHeader({
  label,
  title,
  highlight,
  description,
  centered = false,
  className,
}) {
  return (
    <div className={cn("section-header", centered && "is-centered", className)}>
      {label ? <p className="section-label">{label}</p> : null}
      <h2 className="section-title">
        {title} {highlight ? <span className="gradient-text">{highlight}</span> : null}
      </h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
