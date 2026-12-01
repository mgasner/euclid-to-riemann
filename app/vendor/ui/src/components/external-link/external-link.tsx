import type { AnchorHTMLAttributes, ReactNode } from "react";

export type ExternalLinkProps = {
  children?: ReactNode;
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href" | "rel" | "target">;

export function ExternalLink({ children, href, ...props }: ExternalLinkProps) {
  return (
    <a href={href} rel="noopener noreferrer" target="_blank" {...props}>
      {children}
    </a>
  );
}
