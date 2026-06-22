import { useEffect, useState } from "react";
import { SITE } from "../data/portfolio";
import { getLenis } from "../lib/lenisStore";
import "./Nav.css";

const LINKS = [
  { label: "Featured", href: "#featured" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Papers", href: "#papers" },
  { label: "Awards", href: "#awards" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

function scrollToAnchor(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  const target = document.querySelector(href);
  if (!target) return;
  e.preventDefault();
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target as HTMLElement, { duration: 1.2 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="section-wrap nav__inner">
        <a href="#top" className="nav__logo" onClick={(e) => scrollToAnchor(e, "#top")} aria-label="Back to top">
          <img src={SITE.heroPhoto} alt={SITE.name} />
        </a>
        <div className="nav__right">
          <a href={`mailto:${SITE.email}`} className="nav__email">
            {SITE.email}
          </a>
          <nav className="nav__links">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav__link"
                onClick={(e) => scrollToAnchor(e, l.href)}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <button
          className={`nav__toggle ${open ? "nav__toggle--open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
        </button>
      </div>
      {open && (
        <div className="nav__mobile">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav__mobile-link"
              onClick={(e) => {
                setOpen(false);
                scrollToAnchor(e, l.href);
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
