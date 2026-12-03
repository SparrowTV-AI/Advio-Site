/**
 * How the homepage handles scroll-driven sections.
 * - "static": nothing pins the page; sections animate once as they come into view.
 * - "quick":  only "The opportunity" (about 2 scrolls) and "See the difference"
 *             (about 1 scroll) pin; everything else is static.
 * This is the only line that differs between the static-scroll and quick-scroll branches.
 */
export const SCROLL_MODE: "static" | "quick" = "static";
