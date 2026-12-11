import styles from "./DrawingSheet.module.css";

type DrawingKind = "elevation" | "plan" | "section";

const HEIGHT: Record<DrawingKind, number> = {
  elevation: 720,
  plan: 720,
  section: 930,
};

/**
 * Placeholder sheet for a project case study, drawn in the language of the
 * TGS mark: grey construction lines that overshoot, ink linework, and orange
 * reserved for one detail. Decorative; the figcaption carries the meaning.
 */
export function DrawingSheet({ kind, number }: { kind: DrawingKind; number: string }) {
  const h = HEIGHT[kind];

  return (
    <div className={styles.sheet} style={{ aspectRatio: `600 / ${h}` }}>
      <svg viewBox={`0 0 600 ${h}`} aria-hidden="true" focusable="false" className={styles.svg}>
        <rect x="20" y="20" width="560" height={h - 40} className={styles.frame} />
        {kind === "elevation" && <Elevation />}
        {kind === "plan" && <Plan />}
        {kind === "section" && <Section h={h} />}
        <TitleBlock y={h - 100} number={number} />
      </svg>
    </div>
  );
}

function TitleBlock({ y, number }: { y: number; number: string }) {
  return (
    <g className={styles.titleBlock}>
      <rect x="380" y={y} width="180" height="60" className={styles.frame} />
      <line x1="380" y1={y + 30} x2="560" y2={y + 30} className={styles.construct} />
      <line x1="460" y1={y} x2="460" y2={y + 60} className={styles.construct} />
      <text x="392" y={y + 21}>TGS</text>
      <text x="472" y={y + 21}>CS-{number}</text>
      <text x="392" y={y + 51}>In preparation</text>
    </g>
  );
}

function Elevation() {
  return (
    <g>
      {/* construction lines, overshooting */}
      <line x1="40" y1="520" x2="560" y2="520" className={styles.construct} />
      <line x1="90" y1="290" x2="520" y2="290" className={styles.construct} />
      <line x1="150" y1="140" x2="150" y2="560" className={styles.construct} />
      <line x1="450" y1="140" x2="450" y2="560" className={styles.construct} />
      <line x1="300" y1="110" x2="300" y2="300" className={styles.construct} />
      <line x1="110" y1="320" x2="330" y2="150" className={styles.construct} />
      <line x1="270" y1="150" x2="490" y2="320" className={styles.construct} />
      {/* building */}
      <polyline points="130,290 300,165 470,290" className={styles.ink} />
      <rect x="150" y="290" width="300" height="230" className={styles.ink} />
      <rect x="190" y="340" width="70" height="90" className={styles.ink} />
      <rect x="330" y="400" width="70" height="120" className={styles.ink} />
      <polygon points="175,272 255,212 255,272" className={styles.accent} />
      {/* dimension */}
      <line x1="150" y1="575" x2="450" y2="575" className={styles.construct} />
      <line x1="150" y1="565" x2="150" y2="585" className={styles.construct} />
      <line x1="450" y1="565" x2="450" y2="585" className={styles.construct} />
    </g>
  );
}

function Plan() {
  const cols = [130, 250, 370, 490];
  const rows = [150, 310, 470];
  return (
    <g>
      {cols.map((x, i) => (
        <g key={`c${x}`}>
          <line x1={x} y1="80" x2={x} y2="560" className={styles.construct} />
          <circle cx={x} cy="70" r="11" className={styles.construct} />
          <text x={x} y="74" textAnchor="middle" className={styles.grid}>
            {i + 1}
          </text>
        </g>
      ))}
      {rows.map((y, i) => (
        <g key={`r${y}`}>
          <line x1="70" y1={y} x2="550" y2={y} className={styles.construct} />
          <circle cx="58" cy={y} r="11" className={styles.construct} />
          <text x="58" y={y + 4} textAnchor="middle" className={styles.grid}>
            {String.fromCharCode(65 + i)}
          </text>
        </g>
      ))}
      <rect x="130" y="150" width="360" height="320" className={styles.ink} />
      <line x1="250" y1="150" x2="250" y2="380" className={styles.ink} />
      <line x1="250" y1="310" x2="400" y2="310" className={styles.ink} />
      <path d="M 400 310 A 50 50 0 0 1 450 360" className={styles.construct} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={140 + i * 18} y1="320" x2={140 + i * 18} y2="460" className={styles.construct} />
      ))}
      <rect x="370" y="430" width="22" height="22" className={styles.accent} />
    </g>
  );
}

function Section({ h }: { h: number }) {
  const floors = [260, 470, 680];
  return (
    <g>
      {floors.map((y) => (
        <g key={y}>
          <line x1="40" y1={y} x2="560" y2={y} className={styles.construct} />
          <rect x="110" y={y} width="380" height="14" className={styles.ink} />
        </g>
      ))}
      <line x1="110" y1="120" x2="110" y2={h - 140} className={styles.construct} />
      <line x1="490" y1="120" x2="490" y2={h - 140} className={styles.construct} />
      <polyline points="90,270 300,130 510,270" className={styles.ink} />
      <line x1="160" y1="680" x2="400" y2="484" className={styles.ink} />
      <line x1="160" y1="470" x2="400" y2="274" className={styles.ink} />
      <line x1="130" y1="705" x2="430" y2="460" className={styles.construct} />
      <polygon points="300,130 300,190 210,190" className={styles.accent} />
    </g>
  );
}
