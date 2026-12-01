import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../lib/cn";
import { IconTile } from "../icon-tile/icon-tile";

export type EmptyProps = Omit<ComponentProps<"div">, "title"> & {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  iconVariant?: "background" | "default";
};

export function Empty({
  children,
  className,
  description,
  icon,
  iconVariant = "default",
  title,
  ...props
}: EmptyProps) {
  return (
    <div
      className={cn("flex flex-col items-center px-6 py-8 text-center", className)}
      data-slot="empty"
      {...props}
    >
      {emptyIcon(icon, iconVariant)}
      <div className="max-w-sm text-balance text-base text-neutral-strong">{title}</div>
      {description !== undefined && description !== null && description !== false && (
        <div className="mt-1 max-w-sm text-balance text-base text-neutral-subtle">
          {description}
        </div>
      )}
      {children !== undefined && children !== null && children !== false && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">{children}</div>
      )}
    </div>
  );
}

function emptyIcon(icon: ReactNode, variant: "background" | "default"): ReactNode {
  if (icon === undefined || icon === null || icon === false) return null;
  if (variant === "background")
    return (
      <IconTile aria-hidden className="mb-3" size="lg">
        {icon}
      </IconTile>
    );
  return (
    <div aria-hidden className="mb-3 text-neutral-subtle [&>svg]:size-4">
      {icon}
    </div>
  );
}
