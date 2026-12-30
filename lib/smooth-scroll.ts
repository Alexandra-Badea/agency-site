import type Lenis from "lenis";

/*
 * The page's smooth scroll (Lenis), when the poster wall has started it. Links that jump to a section
 * ask it to do the scrolling, so the two never fight over the page.
 */
let current: Lenis | null = null;

export const setSmoothScroll = (lenis: Lenis | null) => {
  current = lenis;
};

export const smoothScroll = () => current;
