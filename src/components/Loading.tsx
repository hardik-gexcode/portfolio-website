import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SITE } from "../data/portfolio";
import "./Loading.css";

interface Props {
  onComplete: () => void;
}

export default function Loading({ onComplete }: Props) {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState<"counting" | "welcome" | "done">("counting");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      onComplete();
      return;
    }

    const counter = { val: 0 };
    const tween = gsap.to(counter, {
      val: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => setPercent(Math.round(counter.val)),
      onComplete: () => {
        setPhase("welcome");
        gsap.delayedCall(0.9, () => {
          setPhase("done");
          gsap.to(rootRef.current, {
            yPercent: -100,
            duration: 0.9,
            ease: "power3.inOut",
            onComplete,
          });
        });
      },
    });

    return () => {
      tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="loading" ref={rootRef}>
      <div className="loading__photo-wrap">
        <img src={SITE.heroPhoto} alt="" className="loading__photo" />
      </div>
      <div className="loading__content">
        {phase === "counting" && (
          <span className="loading__percent">{percent}%</span>
        )}
        {phase !== "counting" && (
          <span className="loading__welcome">Welcome</span>
        )}
      </div>
      <div className="loading__bar">
        <div className="loading__bar-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
