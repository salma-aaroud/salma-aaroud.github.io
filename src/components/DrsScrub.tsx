import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../lib/hooks';
import { useI18n } from '../lib/i18n';

// Frames from the final-presentation video (SU2 unsteady RANS on a sliding mesh), recoloured.
const NF = 86;
const src = (i: number) => `/img/drs/d${String(i).padStart(2, '0')}.webp`;
// Frame index → simulation time step → phase of the DRS cycle (Salma's mapping).
const step = (i: number) => ((0.2 + 0.96 * (i + 4)) / 87.42) * 650;
const phaseOf = (i: number) => { const s = step(i); return s < 150 ? 'DRS closed' : s < 350 ? 'opening' : s < 450 ? 'DRS open' : 'closing'; };
// first frame of each phase, for the markers on the track
const MARKS = Array.from({ length: NF }, (_, i) => i).filter((i) => i === 0 || phaseOf(i) !== phaseOf(i - 1));

export default function DrsScrub() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const [k, setK] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [dragging, setDragging] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useRef(false);
  const loaded = useRef(false);

  const preload = () => {
    if (loaded.current) return;
    loaded.current = true;
    for (let i = 0; i < NF; i++) { const im = new Image(); im.src = src(i); }
  };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; if (e.isIntersecting) preload(); }, { rootMargin: '200px' });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => { if (reduced) setPlaying(false); }, [reduced]);

  // playback at ~9 frames per second, only while on screen
  useEffect(() => {
    if (!playing) return;
    let raf = 0, last = 0;
    const tick = (now: number) => {
      if (inView.current && now - last > 110) { last = now; setK((x) => (x + 1) % NF); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // drag across the picture to scrub, like a video timeline
  const scrubTo = (clientX: number) => {
    const r = wrap.current!.getBoundingClientRect();
    let f = (clientX - r.left) / r.width;
    if (document.documentElement.dir === 'rtl') f = 1 - f;
    setK(Math.round(Math.min(1, Math.max(0, f)) * (NF - 1)));
  };

  return (
    <div className="drs" ref={wrap}>
      <div
        className={`drs-stage${dragging ? ' drag' : ''}`}
        onPointerDown={(e) => { preload(); setPlaying(false); setDragging(true); (e.target as Element).setPointerCapture?.(e.pointerId); scrubTo(e.clientX); }}
        onPointerMove={(e) => { if (dragging) scrubTo(e.clientX); }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <img src={src(k)} width={1360} height={864} draggable={false}
          alt="Mach field around the DRS rear wing as the flap opens, from an SU2 unsteady RANS run" />
        <span className="drs-hint mono" aria-hidden="true">{t('Drag to scrub')}</span>
      </div>
      <div className="drs-ui">
        <div className="cbar" aria-hidden="true">
          <span className="cbl">{t('Mach number')}</span><span className="mono">0</span><i /><span className="mono">0.91</span>
        </div>
        <div className="scrub">
          <button type="button" onClick={() => { preload(); setPlaying(!playing); }} aria-label={playing ? 'Pause' : 'Play'}>
            {playing
              ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /></svg>
              : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>}
          </button>
          <div className="scrub-track">
            <input type="range" min={0} max={NF - 1} value={k} aria-label="DRS cycle" aria-valuetext={t(phaseOf(k))}
              onChange={(e) => { preload(); setPlaying(false); setK(+e.target.value); }} />
            <div className="scrub-marks" aria-hidden="true">
              {MARKS.map((m) => <span key={m} style={{ insetInlineStart: `${(m / (NF - 1)) * 100}%` }} />)}
            </div>
          </div>
          <span className={`drs-phase mono${phaseOf(k) === 'DRS open' ? ' open' : ''}`} aria-live="polite">{t(phaseOf(k))}</span>
        </div>
      </div>
    </div>
  );
}
