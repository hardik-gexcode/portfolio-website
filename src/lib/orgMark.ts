// Org names in the data are inconsistent in format ("SBI Hackathon, Global
// Fintech Fest 2026", "Ministry of Home Affairs", "IIT Delhi"), so a naive
// first-two-characters slice produces nonsense marks. This pulls a short,
// readable mark instead: known acronyms in the string win outright,
// otherwise it falls back to the initials of the first significant words.
const KNOWN_ACRONYMS = [
  "SBI", "ISRO", "IIT", "IEEE", "NHAI", "AWS", "NIT", "MNIT",
  "CID", "PES", "DoIT", "ET", "JECRC", "MHA",
];

export function getOrgMark(org: string): string {
  for (const acro of KNOWN_ACRONYMS) {
    if (org.includes(acro)) return acro.slice(0, 4);
  }
  const words = org
    .replace(/[(),.]/g, "")
    .split(/[\s,—-]+/)
    .filter((w) => w.length > 1 && w[0] === w[0].toUpperCase());
  if (words.length === 0) return org.slice(0, 2).toUpperCase();
  return words.slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
