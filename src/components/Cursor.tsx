import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Cursor.css";

/**
 * Custom cursor: a soft violet glow blob that trails the real cursor with
 * slight lag, and grows when hovering any clickable element (links,
 * buttons, or anything tagged data-cursor="big").
 *
 * Uses direct mouseenter/mouseleave listeners attached to each interactive
 * element (re-scanned on every DOM mutation) rather than a single
 * window-level delegated "mouseover" listener — the delegated approach is
 * less reliable here because hovering a nested icon/span inside a link can
 * fail to bubble the class toggle correctly, and never schedule the
 * matching "leave" cleanly.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const dot = dotRef.current;
    if (!dot) return;
    const dotEl = dot;

    // -50%/-50% keeps the dot centered on the cursor regardless of its
    // current width/height (which changes on hover-grow); set once here
    // so it composes cleanly with the x/y mouse-tracking below rather than
    // fighting over the single `transform` property.
    gsap.set(dotEl, { xPercent: -50, yPercent: -50 });

    const moveX = gsap.quickTo(dotEl, "x", { duration: 0.4, ease: "power3.out" });
    const moveY = gsap.quickTo(dotEl, "y", { duration: 0.4, ease: "power3.out" });

    function handleMove(e: MouseEvent) {
      moveX(e.clientX);
      moveY(e.clientY);
    }
    window.addEventListener("mousemove", handleMove);

    const SELECTOR = 'a, button, [role="button"], input, textarea, [data-cursor="big"]';
    const cleanupFns: Array<() => void> = [];

    function wireUp() {
      const elements = document.querySelectorAll<HTMLElement>(SELECTOR);
      elements.forEach((el) => {
        if (el.dataset.cursorWired === "1") return;
        el.dataset.cursorWired = "1";

        const onEnter = () => dotEl.classList.add("cursor--big");
        const onLeave = () => dotEl.classList.remove("cursor--big");

        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);

        cleanupFns.push(() => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
          delete el.dataset.cursorWired;
        });
      });
    }

    wireUp();

    // Re-scan periodically: the page has scroll-triggered content,
    // accordions, and route-like section reveals, so new interactive
    // elements can appear after first mount (e.g. mobile nav opening).
    const observer = new MutationObserver(() => wireUp());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      observer.disconnect();
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return <div className="cursor-dot" ref={dotRef} aria-hidden="true" />;
}
