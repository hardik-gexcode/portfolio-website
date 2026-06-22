import { useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import type { CaseFile } from "../data/portfolio";
import { getOrgMark } from "../lib/orgMark";
import "./CaseCard.css";

interface Props {
  item: CaseFile;
  index: number;
}

const TYPE_COLOR: Record<string, string> = {
  HACKATHON: "var(--accent)",
  PAPER: "var(--accent-bright)",
  AWARD: "#7dd49a",
  PERSONAL: "var(--text)",
};

export default function CaseCard({ item, index }: Props) {
  const [logoError, setLogoError] = useState(false);
  const [watermarkError, setWatermarkError] = useState(false);

  return (
    <article className="casecard" style={{ "--accent": TYPE_COLOR[item.type] } as React.CSSProperties}>
      {item.logo && !watermarkError && (
        <img
          className="casecard__watermark"
          src={item.logo}
          alt=""
          aria-hidden="true"
          onError={() => setWatermarkError(true)}
        />
      )}

      <div className="casecard__head">
        <span className="mono-label casecard__ref">{item.id}</span>
        <span className="casecard__type">{item.type}</span>
      </div>

      <div className="casecard__logo">
        {!logoError && item.logo ? (
          <img
            src={item.logo}
            alt={`${item.org} logo`}
            onError={() => setLogoError(true)}
          />
        ) : (
          <div className="casecard__seal">{getOrgMark(item.org)}</div>
        )}
      </div>

      <h3 className="casecard__title" data-cursor="big">{item.title}</h3>
      {item.codename && <p className="casecard__codename">{item.codename}</p>}
      <p className="casecard__org">{item.org} · {item.date}</p>

      <p className="casecard__summary">{item.summary}</p>

      {item.result && (
        <p className="casecard__result">
          <span className="mono-label">RESULT —</span> {item.result}
        </p>
      )}

      {item.stack.length > 0 && (
        <div className="casecard__stack">
          {item.stack.map((s) => (
            <span key={s} className="casecard__tag">{s}</span>
          ))}
        </div>
      )}

      {item.link ? (
        <a href={item.link} target="_blank" rel="noopener noreferrer" className="casecard__link">
          View Repo <ArrowUpRight size={14} />
        </a>
      ) : (
        <span className="casecard__link casecard__link--soon">
          Details coming soon <Clock size={13} />
        </span>
      )}

      <span className="casecard__index">{String(index + 1).padStart(2, "0")}</span>
    </article>
  );
}
