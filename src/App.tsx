import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Loading from "./components/Loading";
import Cursor from "./components/Cursor";
import { setLenis } from "./lib/lenisStore";
import Nav from "./components/Nav";
import SocialRail from "./components/SocialRail";
import MiniBadge from "./components/MiniBadge";
import Hero from "./components/Hero";
import WorkScroll from "./components/WorkScroll";
import Section from "./components/Section";
import Contact from "./components/Contact";
import { HACKATHONS, PAPERS, AWARDS, CERTIFICATIONS } from "./data/portfolio";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      return () => window.removeEventListener("load", onLoad);
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t1 = setTimeout(refresh, 300);
    const t2 = setTimeout(refresh, 1200);
    window.addEventListener("resize", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
      clearTimeout(t1);
      clearTimeout(t2);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  // The loading screen sits on top of (and blocks interaction with) the
  // real page while it counts up. Once it finishes and slides away, the
  // real content's layout is now what ScrollTrigger should measure against
  // — so we force one more refresh right at that moment. This is what
  // actually fixes pinned sections (the horizontal work scroller) appearing
  // to overlap the hero: previously ScrollTrigger had measured layout
  // while content was still hidden behind the loader.
  useEffect(() => {
    if (loaded) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
      document.body.style.overflow = "";
    } else {
      document.body.style.overflow = "hidden";
    }
  }, [loaded]);

  return (
    <div id="top">
      {!loaded && <Loading onComplete={() => setLoaded(true)} />}
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <div className="ambient-glow ambient-glow--1" aria-hidden="true" />
      <div className="ambient-glow ambient-glow--2" aria-hidden="true" />
      <Nav />
      <SocialRail />
      <MiniBadge />
      <Hero />
      <WorkScroll />
      <Section
        id="hackathons"
        index="SECTION 02"
        title="Hackathon Submissions"
        description="End-to-end builds across finance, defence, railways, and disaster response — architecture through to pitch."
        items={HACKATHONS}
      />
      <Section
        id="papers"
        index="SECTION 03"
        title="Research Papers"
        description="IEEE conference submissions and formal research work."
        items={PAPERS}
      />
      <Section
        id="awards"
        index="SECTION 04"
        title="Awards & Recognition"
        description="National placements and program selections."
        items={AWARDS}
      />
      <Section
        id="certifications"
        index="SECTION 05"
        title="Certifications"
        description="Simulations, olympiads, and external recognitions."
        items={CERTIFICATIONS}
      />
      <Contact />
    </div>
  );
}

export default App;
