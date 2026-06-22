import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "../data/portfolio";
import { getLenis } from "../lib/lenisStore";
import "./MiniBadge.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Once the user scrolls from the Hero into Featured Work, a small circular
 * photo badge "drops in" with a bouncy settle — landing rather than just
 * fading — then stays pinned in the corner as a constant presence while
 * browsing the rest of the case files. Scrolling back up to the hero
 * reverses the entrance.
 */
export default function MiniBadge() {
  const ref = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);
  const hasEntered = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setVisible(true);
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: "#landing",
      start: "bottom top+=80",
      onEnter: () => setVisible(true),
      onLeaveBack: () => setVisible(false),
    });

    return () => trigger.kill();
  }, []);

  useEffect(() => {
    if (!ref.current) return;

    if (visible && !hasEntered.current) {
      // First entrance: drop in from above with a rotated start and a
      // bouncy overshoot settle, rather than a plain fade.
      hasEntered.current = true;
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: -60, scale: 0.4, rotate: -25 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.85,
          ease: "back.out(1.8)",
          pointerEvents: "auto",
        }
      );
    } else if (visible) {
      gsap.to(ref.current, { opacity: 1, scale: 1, y: 0, rotate: 0, pointerEvents: "auto", duration: 0.4, ease: "power3.out" });
    } else {
      gsap.to(ref.current, {
        opacity: 0,
        scale: 0.5,
        y: -30,
        pointerEvents: "none",
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          hasEntered.current = false;
        },
      });
    }
  }, [visible]);

  function handleClick(e: React.MouseEvent) {
    const target = document.querySelector("#landing");
    if (!target) return;
    e.preventDefault();
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target as HTMLElement, { duration: 1.2 });
    else target.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <a href="#landing" className="minibadge" ref={ref} onClick={handleClick} aria-label="Back to top">
      <img src={SITE.heroPhoto} alt={SITE.name} />
      <span className="minibadge__ring" aria-hidden="true" />
    </a>
  );
}
