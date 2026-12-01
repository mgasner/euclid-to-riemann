import type { ComponentProps } from "react";

import { cn } from "../../lib/cn";
import { BannerTruncateProvider } from "./banner-context";

export type BannerProps = ComponentProps<"div"> & {
  tone?: BannerTone;
  truncate?: boolean;
  variant?: "strip" | "callout" | "app";
};

export type BannerTone = "attention" | "danger" | "elicitation" | "neutral" | "purple" | "warning";

const toneStyles = {
  attention: "bg-attention-subtle text-attention",
  danger: "bg-danger-subtle text-danger",
  elicitation: "bg-elicitation-subtle text-elicitation",
  neutral: "bg-tint-subtle-solid text-neutral-strong",
  purple: "bg-purple-subtle text-purple-strong",
  warning: "bg-warn-subtle text-warn",
} as const;

// The app banner fades out towards the workspace below it.
const appToneStyles = {
  attention: "bg-linear-to-b from-attention-subtle to-transparent text-attention",
  danger: "bg-linear-to-b from-danger-subtle to-transparent text-danger",
  elicitation: "bg-linear-to-b from-elicitation-subtle to-transparent text-elicitation",
  neutral: "bg-linear-to-b from-tint-subtle-solid to-transparent text-neutral-strong",
  purple: "bg-linear-to-b from-purple-subtle to-transparent text-purple-strong",
  warning: "bg-linear-to-b from-warn-subtle to-transparent text-warn",
} as const;

export function Banner({
  className,
  tone = "neutral",
  truncate = true,
  variant = "strip",
  ...props
}: BannerProps) {
  return (
    <BannerTruncateProvider value={truncate}>
      <div
        className={cn(
          "group/banner relative flex w-full items-center justify-center overflow-hidden rounded-sm px-2 py-1 text-base",
          variant !== "app" &&
            "has-[>[data-slot=banner-dismiss]]:pe-10 data-[truncate=false]:items-start data-[truncate=false]:justify-start",
          variant === "callout" && "@container/banner rounded-xl px-5 py-3",
          variant === "app" &&
            "min-h-[var(--app-banner-min-height,--spacing(10))] rounded-none px-[max(--spacing(2),var(--app-banner-safe-width,0px))] pt-[var(--app-banner-top-inset,--spacing(1))] text-center @max-lg/app-notices:px-2 @max-lg/app-notices:pt-[max(--spacing(1),var(--app-banner-safe-height,0px))]",
          // Matching padding on both sides keeps the content centred clear of the dismiss button.
          variant === "app" &&
            "has-[>[data-slot=banner-dismiss]]:px-[max(--spacing(12),var(--app-banner-safe-width,0px))] @max-lg/app-notices:has-[>[data-slot=banner-dismiss]]:px-12",
          // The desktop top inset pushes the content down; the dismiss button follows it.
          variant === "app" &&
            "@lg/app-notices:[&>[data-slot=banner-dismiss]]:top-[calc(50%+(var(--app-banner-top-inset,--spacing(1))-var(--spacing))/2)]",
          variant === "app" ? appToneStyles[tone] : toneStyles[tone],
          // Warning stripes in the tone's text colour, fading out with the background.
          variant === "app" &&
            "isolate before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[repeating-linear-gradient(-45deg,currentColor_0_6px,transparent_6px_12px)] before:opacity-4 before:[mask-image:linear-gradient(to_bottom,black,transparent)]",
          className,
        )}
        data-slot="banner"
        data-tone={tone}
        data-truncate={truncate}
        data-variant={variant}
        role="alert"
        {...props}
      />
    </BannerTruncateProvider>
  );
}
