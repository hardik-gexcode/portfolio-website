import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CaseCard from "./CaseCard";
import type { CaseFile } from "../data/portfolio";
import "./Section.css";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  id: string;
  index: string;
  title: string;
  description: string;
  items: CaseFile[];
}

export default function Section({ id, index, title, description, items }: Props) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".casecard");
    if (!cards || cards.length === 0) return;

    gsap.fromTo(
      cards,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
          once: true,
        },
      }
    );
  }, [items]);

  return (
    <section id={id} className="pf-section">
      <div className="section-wrap">
        <div className="pf-section__header">
          <span className="mono-label">{index}</span>
          <h2 className="pf-section__title">{title}</h2>
          <p className="pf-section__desc">{description}</p>
        </div>
        <div className="pf-section__grid" ref={gridRef}>
          {items.map((item, i) => (
            <CaseCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
