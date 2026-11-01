import { AnchorLink } from "./AnchorLink";

import { Arrow } from "./Icons";

/** A round badge whose ring of text turns as you scroll */
export function Badge({ text, href = "/#contact", className = "" }: { text: string; href?: string; className?: string }) {
  const ring = `${text} · ${text} · `;
  return (
    <AnchorLink href={href} className={`group grid aspect-square place-items-center rounded-full bg-lime text-night ${className}`} aria-label={`${text}: start a project`}>
      <svg viewBox="0 0 200 200" className="sd-spin badge-text absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1 -148 0" />
        </defs>
        <text fontSize="15.5" fontWeight="600" letterSpacing="3.2" style={{ textTransform: "uppercase" }} fill="currentColor">
          <textPath href="#badge-circle" textLength="462">
            {ring}
          </textPath>
        </text>
      </svg>
      <span className="grid h-[34%] w-[34%] place-items-center rounded-full bg-night text-lime transition-transform duration-500 ease-out-expo group-hover:rotate-45">
        <Arrow dir="up-right" className="h-[45%] w-[45%]" />
      </span>
    </AnchorLink>
  );
}
