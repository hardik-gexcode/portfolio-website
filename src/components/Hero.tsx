import { useEffect, useRef } from "react";
import gsap from "gsap";
import CharacterPhoto from "./CharacterPhoto";
import { SITE } from "../data/portfolio";
import "./CharacterPhoto.css";
import "./Hero.css";

export default function Hero() {
  const introRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(introRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 })
      .fromTo(photoRef.current, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.1 }, "-=0.6")
      .fromTo(infoRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, "-=0.7");
  }, []);

  const nameParts = SITE.name.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  return (
    <section className="hero" id="landing">
      <div className="hero__intro" ref={introRef}>
        <h2>Hello! I'm</h2>
        <h1 data-cursor="big">
          {firstName.toUpperCase()}
          <br />
          <span>{lastName.toUpperCase()}</span>
        </h1>
      </div>

      <div className="hero__photo" ref={photoRef}>
        <CharacterPhoto photoSrc={SITE.heroPhoto} name={SITE.name} />
      </div>

      <div className="hero__info" ref={infoRef}>
        <h3>Builder of</h3>
        <h2 className="hero__info-primary" data-cursor="big">AI Systems</h2>
        <h2 className="hero__info-secondary" data-cursor="big">Defence Tech to FinTech</h2>
      </div>
    </section>
  );
}
