import { FaGithub, FaLinkedinIn, FaXTwitter, FaInstagram } from "react-icons/fa6";
import { TbMail, TbNotes } from "react-icons/tb";
import { SITE } from "../data/portfolio";
import "./Contact.css";

const LINKS = [
  { label: "GitHub", href: SITE.github, icon: FaGithub },
  { label: "LinkedIn", href: SITE.linkedin, icon: FaLinkedinIn },
  { label: "Twitter / X", href: SITE.twitter, icon: FaXTwitter },
  { label: "Instagram", href: SITE.instagram, icon: FaInstagram },
  { label: "Email", href: `mailto:${SITE.email}`, icon: TbMail },
  { label: "Resume (PDF)", href: SITE.resumeUrl, icon: TbNotes },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-wrap">
        <span className="mono-label">SECTION 06</span>
        <h2 className="contact__title">Open Channels</h2>
        <p className="contact__desc">
          For collaborations, hackathon teams, internships, or just to talk shop on agentic systems and sensor fusion.
        </p>

        <div className="contact__grid">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="contact__link">
              <Icon size={18} />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="hairline" />
      <div className="section-wrap contact__footer">
        <span className="mono-label">© 2026 — HARDIK GUPTA</span>
        <span className="mono-label">JECRC FOUNDATION, JAIPUR</span>
      </div>
    </section>
  );
}
