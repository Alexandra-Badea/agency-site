"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * A link to a section of the home page ("/#contact"). On the home page it scrolls there itself, so it
 * works every time, even when the address already ends in that #section. From other pages it's a
 * normal link to the home page that lands on the section.
 */
export function AnchorLink({ href, onClick, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const pathname = usePathname();
  const id = href.split("#")[1];

  if (pathname !== "/" || !id) return <Link href={href} onClick={onClick} {...props} />;

  return (
    <a
      href={`#${id}`}
      onClick={(e) => {
        onClick?.(e);
        const target = document.getElementById(id);
        if (!target || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        history.replaceState(history.state, "", `#${id}`);
        // Keyboard and screen reader users continue from the section they jumped to
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }}
      {...(props as ComponentProps<"a">)}
    />
  );
}
