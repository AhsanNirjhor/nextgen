import { cn } from "../../lib/cn";

export function Container({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag className={cn("container", className)} {...props}>
      {children}
    </Tag>
  );
}
