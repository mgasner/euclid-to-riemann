import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";

import { cn } from "../../lib/cn";

export type AvatarFallbackProps = AvatarPrimitive.Fallback.Props;

export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      className={cn(
        "flex size-full items-center justify-center bg-tint-solid text-base text-neutral-subtle group-data-[size=xxs]/avatar:text-avatar-xxs group-data-[size=xs]/avatar:text-avatar-xs group-data-[size=sm]/avatar:text-sm",
        className,
      )}
      data-slot="avatar-fallback"
      {...props}
    />
  );
}
