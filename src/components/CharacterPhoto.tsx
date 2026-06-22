import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface Props {
  photoSrc: string;
  name: string;
}

/**
 * CharacterPhoto
 * Stands in for the reference repo's rigged 3D character head.
 * Since a real 3D model can't be generated from a 2D photo, this recreates
 * the same *effect* using the actual photo: cursor-tracked tilt/parallax,
 * a violet rim-light glow behind it (matching --accent-rim), and a soft
 * vignette fade into the background — same visual beats, photo instead of mesh.
 */
export default function CharacterPhoto({ photoSrc, name }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const photo = photoRef.current;
    const rim = rimRef.current;
    if (!wrap || !photo || !rim) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const rotX = gsap.quickTo(photo, "rotationX", { duration: 0.7, ease: "power3.out" });
    const rotY = gsap.quickTo(photo, "rotationY", { duration: 0.7, ease: "power3.out" });
    const moveX = gsap.quickTo(photo, "x", { duration: 0.7, ease: "power3.out" });
    const rimX = gsap.quickTo(rim, "xPercent", { duration: 0.9, ease: "power2.out" });

    const MAX_ROT = 9; // degrees
    const MAX_SHIFT = 14; // px

    function handleMove(e: MouseEvent) {
      const mouseX = (e.clientX / window.innerWidth) * 2 - 1; // -1..1
      const mouseY = -(e.clientY / window.innerHeight) * 2 + 1; // -1..1

      if (window.scrollY < 200) {
        rotY(mouseX * MAX_ROT);
        rotX(-mouseY * MAX_ROT * 0.6);
        moveX(mouseX * MAX_SHIFT);
        rimX(mouseX * 12);
      }
    }

    function handleTouch(e: TouchEvent) {
      const t = e.touches[0];
      if (!t) return;
      const mouseX = (t.clientX / window.innerWidth) * 2 - 1;
      rotY(mouseX * MAX_ROT);
      moveX(mouseX * MAX_SHIFT);
      rimX(mouseX * 12);
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleTouch);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleTouch);
    };
  }, []);

  const initials = name.split(" ").map((n) => n[0]).join("").toUpperCase();

  return (
    <div className="charwrap" ref={wrapRef}>
      <div className="charwrap__rim" ref={rimRef} aria-hidden="true" />
      <div className="charwrap__photo" ref={photoRef}>
        {!imgError ? (
          <img src={photoSrc} alt={name} onError={() => setImgError(true)} draggable={false} />
        ) : (
          <div className="charwrap__placeholder">{initials}</div>
        )}
      </div>
      <div className="charwrap__fade-bottom" aria-hidden="true" />
    </div>
  );
}
