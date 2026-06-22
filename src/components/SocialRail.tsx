import { FaGithub, FaLinkedinIn, FaXTwitter, FaInstagram } from "react-icons/fa6";
import { TbNotes } from "react-icons/tb";
import { SITE } from "../data/portfolio";
import "./SocialRail.css";

export default function SocialRail() {
  return (
    <div className="rail">
      <div className="rail__icons">
        <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedinIn />
        </a>
        <a href={SITE.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">
          <FaXTwitter />
        </a>
        <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram />
        </a>
      </div>
      <a className="rail__resume" href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer">
        <span>RESUME</span>
        <TbNotes />
      </a>
    </div>
  );
}
