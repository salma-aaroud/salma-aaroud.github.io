import type { ReactNode } from 'react';
import { METRICS, type Metric } from '../data';
import { useCountUp, useReveal } from '../lib/hooks';
import { useI18n } from '../lib/i18n';

/* Each figure gets a small schematic of what it measures. The drawings are illustrative;
   the numbers (and the captions beside them) carry the information. */

/** 0.11 mm: her shock-cell outline over the published one, with a magnified gap. */
function ValViz() {
  const cell = 'M10 70 Q45 18 80 70 Q115 122 150 70 Q185 18 220 70 Q255 122 290 70';
  return (
    <svg viewBox="0 0 300 140" className="viz" aria-hidden="true">
      <line x1="0" y1="70" x2="300" y2="70" className="viz-axis" />
      <path d={cell} className="viz-ref" transform="translate(0 4)" />
      <path d={cell} className="viz-draw" pathLength={1} transform="translate(0.9 -0.6)" />
      <circle cx="150" cy="70" r="16" className="viz-lens" />
      <g transform="translate(150 70)">
        <line x1="22" y1="-22" x2="58" y2="-44" className="viz-lead" />
        <text x="62" y="-46" className="viz-t">Δ 0.11 mm</text>
      </g>
      <g className="viz-legend" transform="translate(10 128)">
        <line x1="0" y1="-4" x2="16" y2="-4" className="viz-ref" /><text x="22" y="0">published</text>
        <line x1="96" y1="-4" x2="112" y2="-4" className="viz-draw static" /><text x="118" y="0">SU2</text>
      </g>
    </svg>
  );
}

/** 4.7 %: a bullet bar on a 0–10 % error scale. */
function DragViz({ v }: { v: number }) {
  const x = (p: number) => 10 + (p / 10) * 280;
  return (
    <svg viewBox="0 0 300 62" className="viz" aria-hidden="true">
      <rect x="10" y="20" width="280" height="14" rx="3" className="viz-track" />
      <rect x="10" y="20" width={Math.max(0, x(v) - 10)} height="14" rx="3" className="viz-bar" />
      {[0, 2, 4, 6, 8, 10].map((p) => (
        <g key={p}><line x1={x(p)} y1="38" x2={x(p)} y2="43" className="viz-axis" /><text x={x(p)} y="56" className="viz-tick">{p}%</text></g>
      ))}
      <line x1={x(4.7)} y1="12" x2={x(4.7)} y2="40" className="viz-mark" />
    </svg>
  );
}

/** 381 defects: one dot each; about half (landing gear + navigation) highlighted. */
function DefectsViz() {
  const cols = 27;
  return (
    <svg viewBox="0 0 270 150" className="viz" aria-hidden="true">
      {Array.from({ length: 381 }, (_, i) => (
        <circle key={i} cx={5 + (i % cols) * 10} cy={5 + Math.floor(i / cols) * 10} r="2.6"
          className={i < 190 ? 'viz-dot hot' : 'viz-dot'} style={{ transitionDelay: `${(i % cols) * 12 + Math.floor(i / cols) * 6}ms` }} />
      ))}
    </svg>
  );
}

/** 5 aircraft. */
function CofaViz() {
  const plane = 'M12 0c1.4 0 2 2 2 5v7l10 4.5v2.5l-10-2v6l3 2v1.8l-5-1.3-5 1.3v-1.8l3-2v-6l-10 2v-2.5l10-4.5v-7c0-3 .6-5 2-5z';
  return (
    <svg viewBox="0 0 160 40" className="viz" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d={plane} transform={`translate(${6 + i * 31} 6)`} className="viz-plane" style={{ transitionDelay: `${i * 90}ms` }} />
      ))}
    </svg>
  );
}

/** +75 %: Mach disk at 1× and 1.75× radius. */
function DiskViz() {
  const jet = (x: number, r: number) => `M${x} ${70 - r - 14} Q${x + 40} ${70 - r - 24} ${x + 80} ${70 - r - 14} M${x} ${70 + r + 14} Q${x + 40} ${70 + r + 24} ${x + 80} ${70 + r + 14}`;
  return (
    <svg viewBox="0 0 300 140" className="viz" aria-hidden="true">
      <line x1="0" y1="70" x2="300" y2="70" className="viz-axis dash" />
      <path d={jet(30, 16)} className="viz-ref" />
      <line x1="70" y1={70 - 16} x2="70" y2={70 + 16} className="viz-disk" />
      <text x="70" y="134" className="viz-tick">1×</text>
      <path d={jet(180, 28)} className="viz-ref" />
      <line x1="220" y1={70 - 28} x2="220" y2={70 + 28} className="viz-disk big" />
      <text x="220" y="134" className="viz-tick">1.75×</text>
      <path d="M100 70 h70" className="viz-lead" markerEnd="url(#arr)" />
      <defs><marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" className="viz-arrow" /></marker></defs>
    </svg>
  );
}

/** 10 levels: a quadtree mesh refining itself around a shock line. */
function MeshViz() {
  const cells: [number, number, number, number][] = [];
  const shock = (x: number) => 28 + 0.3 * x; // a straight oblique "shock" across the whole box
  const split = (x: number, y: number, s: number, d: number) => {
    const ys = [shock(x), shock(x + s)];
    const crosses = Math.min(...ys) <= y + s && Math.max(...ys) >= y;
    if (d < 6 && crosses) {
      const h = s / 2;
      split(x, y, h, d + 1); split(x + h, y, h, d + 1); split(x, y + h, h, d + 1); split(x + h, y + h, h, d + 1);
    } else cells.push([x, y, s, d]);
  };
  for (let i = 0; i < 2; i++) split(i * 140, 0, 140, 0);
  return (
    <svg viewBox="0 0 280 140" className="viz viz-mesh" aria-hidden="true">
      {cells.map(([x, y, s, d], i) => (
        <rect key={i} x={x} y={y} width={s} height={s} className="viz-cell" style={{ transitionDelay: `${d * 110}ms` }} data-d={d} />
      ))}
      <line x1="0" y1={shock(0)} x2="280" y2={shock(280)} className="viz-shock" pathLength={1} />
    </svg>
  );
}

function Tile({ m, run, i, viz, size }: { m: Metric; run: boolean; i: number; viz: ReactNode; size: string }) {
  const v = useCountUp(m.value, run, 1300 + i * 120, m.decimals ?? 0);
  const { t } = useI18n();
  const shown = m.decimals ? v.toFixed(m.decimals) : Math.round(v).toLocaleString('en-US');
  return (
    <article className={`tile ${size}`} style={{ transitionDelay: `${i * 80}ms` }}>
      <div className="tile-head">
        <div className="metric-v"><span className="tab">{m.prefix}{shown}</span><small>{t(m.suffix)}</small></div>
        <h3 className="metric-l">{t(m.label)}</h3>
        <p className="metric-n">{t(m.note)}</p>
      </div>
      <div className="tile-viz">{viz}</div>
    </article>
  );
}

const LAYOUT: Record<Metric['id'], { size: string; viz: (m: Metric) => ReactNode }> = {
  val: { size: 't-big', viz: () => <ValViz /> },
  drag: { size: 't-wide', viz: (m) => <DragViz v={m.value} /> },
  defects: { size: 't-sq', viz: () => <DefectsViz /> },
  cofa: { size: 't-sq', viz: () => <CofaViz /> },
  disk: { size: 't-wide', viz: () => <DiskViz /> },
  mesh: { size: 't-wide', viz: () => <MeshViz /> },
};

export default function Proof() {
  const [ref, shown] = useReveal<HTMLElement>(0.15);
  const { t } = useI18n();
  return (
    <section id="proof" className={`proof${shown ? ' in' : ''}`} ref={ref} aria-label="Key results">
      <div className="wrap">
        <div className="proof-head">
          <p className="kicker">{t('Measured, not claimed')}</p>
          <h2>{t('The proof, in six numbers.')}</h2>
        </div>
        <div className="bento">
          {METRICS.map((m, i) => <Tile key={m.id} m={m} run={shown} i={i} size={LAYOUT[m.id].size} viz={LAYOUT[m.id].viz(m)} />)}
        </div>
      </div>
    </section>
  );
}
