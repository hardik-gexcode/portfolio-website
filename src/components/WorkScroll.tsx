import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FEATURED } from "../data/portfolio";
import { getOrgMark } from "../lib/orgMark";
import "./WorkScroll.css";

gsap.registerPlugin(ScrollTrigger);

export default function WorkScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const flexRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth <= 768;
    if (reduceMotion || isMobile) return;

    const flex = flexRef.current;
    const section = sectionRef.current;
    if (!flex || !section) return;

    let st: ScrollTrigger | undefined;
    let tween: gsap.core.Tween | undefined;

    function setTranslateX() {
      const boxes = flex!.querySelectorAll<HTMLElement>(".work-box");
      if (boxes.length === 0) return 0;
      const rectLeft = section!.getBoundingClientRect().left;
      const rect = boxes[0].getBoundingClientRect();
      const parentWidth = section!.getBoundingClientRect().width;
      const padding = parseInt(window.getComputedStyle(boxes[0]).padding || "0") / 2;
      return rect.width * boxes.length - (rectLeft + parentWidth) + padding;
    }

    function build() {
      tween?.kill();
      st?.kill();

      const translateX = setTranslateX();
      if (translateX <= 0) return;

      tween = gsap.to(flex, {
        x: -translateX,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${translateX}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          id: "work",
        },
      });
      st = tween.scrollTrigger;
    }

    // Build once layout has actually settled (fonts + hero photo loaded),
    // then again defensively shortly after in case of late layout shifts.
    build();
    const t1 = setTimeout(build, 350);
    const t2 = setTimeout(build, 1200);
    window.addEventListener("resize", build);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("resize", build);
      tween?.kill();
      st?.kill();
    };
  }, []);

  return (
    <section className="work-section" id="featured" ref={sectionRef}>
      <div className="work-container section-wrap">
        <span className="mono-label">SECTION 01</span>
        <h2 className="work-heading" data-cursor="big">
          Featured <span>Work</span>
        </h2>
        <div className="work-flex" ref={flexRef}>
          {FEATURED.map((item, index) => (
            <div className="work-box" key={item.id}>
              {item.logo && (
                <img className="work-box__watermark" src={item.logo} alt="" aria-hidden="true" />
              )}
              <div className="work-title">
                <h3>0{index + 1}</h3>
                {item.logo ? (
                  <div className="work-title__logo">
                    <img src={item.logo} alt={`${item.org} logo`} />
                  </div>
                ) : (
                  <div className="work-title__seal">{getOrgMark(item.org)}</div>
                )}
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.org}</p>
                </div>
              </div>
              <p className="work-summary">{item.summary}</p>
              {item.result && <p className="work-result">{item.result}</p>}
              <div className="work-stack">
                {item.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-link"
                >
                  View Repo →
                </a>
              ) : (
                <span className="work-link work-link--soon">Details coming soon</span>
              )}
            </div>
          ))}
          <div className="work-box work-box-cta">
            <h3>Want to see more?</h3>
            <p>Scroll on for hackathons, papers, and awards below.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
