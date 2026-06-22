import type Lenis from "lenis";

// A tiny shared reference so components like Nav can call lenis.scrollTo()
// for anchor links, instead of the browser jumping natively and desyncing
// from Lenis's virtual scroll position (which would break ScrollTrigger's
// pinned sections).
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}
