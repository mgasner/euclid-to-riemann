import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";

import { cn } from "../../lib/cn";

export type AvatarImageProps = AvatarPrimitive.Image.Props & {
  /** Brand marks fit whole on a themed surface; photos fill and crop to the avatar. */
  variant?: "photo" | "brand";
};

export function AvatarImage({ className, variant = "photo", ...props }: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      className={cn(
        "aspect-square size-full object-cover",
        variant === "brand" && "bg-layer-1 object-contain",
        className,
      )}
      data-slot="avatar-image"
      {...props}
    />
  );
}
