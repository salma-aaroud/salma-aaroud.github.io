import { useEffect, useRef, useState } from 'react';
import JetCanvas from './JetCanvas';
import type { Gas } from '../lib/jet';
import { PROFILE } from '../data';
import { heatOf } from '../lib/jet';
import HeroCursor from './HeroCursor';
import { useI18n } from '../lib/i18n';

// Same breakpoint as the stacked-hero media query in styles.css.
const STACKED = typeof window !== 'undefined' ? window.matchMedia('(max-width: 1024px), (max-height: 560px)') : null;

export default function Hero() {
  const [npr, setNpr] = useState(5.4);
  const [gas, setGas] = useState<Gas>('n2');
  const [disk, setDisk] = useState(true);
  const wrap = useRef<HTMLElement>(null);
  const plot = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);
  // where the jet may sit on wide screens: the empty band below the copy, measured relative to the plot
  const bandBox = useRef({ top: 0, height: 0 });
  const heat = heatOf(npr);
  const { t, ta, th } = useI18n();

  // Drive a site-wide --heat so the atmosphere and headline warm up with the pressure ratio.
  useEffect(() => { document.documentElement.style.setProperty('--heat', heat.toFixed(3)); }, [heat]);

  useEffect(() => {
    const measure = () => {
      const p = plot.current?.getBoundingClientRect(), b = band.current?.getBoundingClientRect();
      if (p && b) bandBox.current = { top: b.top - p.top, height: b.height };
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    if (band.current) ro.observe(band.current);
    return () => ro.disconnect();
  }, []);

  // Pointer x sweeps the nozzle pressure ratio: the hero is an instrument, not a picture.
  useEffect(() => {
    const el = wrap.current!;
    const on = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      setNpr(Number((2.6 + f * 5.4).toFixed(1)));
    };
    el.addEventListener('pointermove', on);
    return () => el.removeEventListener('pointermove', on);
  }, []);

  return (
    <section className="hero" id="top" ref={wrap}>
      <div className="hero-plot" aria-hidden="false" ref={plot}>
        <JetCanvas
          className="hero-canvas"
          npr={npr}
          gas={gas}
          r0={(w, h) => (STACKED?.matches ? Math.min(h * 0.15, w * 0.07, 52)
            // the plume swells to ~1.8 r0 at high pressure ratio, so keep it inside the band
            : Math.max(30, Math.min(bandBox.current.height / 3.8 || h * 0.075, w * 0.05)))}
          nozzleMm={(w) => (w < 640 ? 4.4 : 6.6)}
          cy={(_, h) => (STACKED?.matches || !bandBox.current.height ? h * (STACKED?.matches ? 0.5 : 0.79)
            : bandBox.current.top + bandBox.current.height / 2)}
          density={1.5}
          onReadout={(r) => setDisk(r.disk)}
          ariaLabel="Live illustration of shock diamonds in an underexpanded supersonic jet, the subject of Salma's thesis"
        />
        <div className="axis-x" aria-hidden="true">
          {Array.from({ length: 15 }, (_, i) => <span key={i}>{i * 2}</span>)}
          <em>x / D</em>
        </div>
      </div>

      <div className="hero-copy wrap">
        <p className="eyebrow"><span className="dot" />{t(`Open to work · ${PROFILE.location}`)}</p>
        <h1>
          <span className="h1-name">Salma Aaroud</span>
          <span className="h1-role" dangerouslySetInnerHTML={{ __html: th('Aeronautical engineer who makes <em>supersonic flow</em> visible, and proves it right.') }} />
        </h1>
        <p className="lead">
          {t('CFD of compressible and non-ideal flows, aerodynamics validated against the wind tunnel, airworthiness on real aircraft, and customer work for clients in four countries. MSc, Politecnico di Milano.')}
        </p>
        <div className="cta-row">
          <a className="btn primary" href="#thesis">{ta('Explore the thesis')} <Arrow /></a>
          <a className="btn ghost" href="#projects">{t('See the projects')}</a>
        </div>
      </div>

      <div className="hero-band" ref={band} aria-hidden="true" />

      <HeroCursor host={wrap} />

      <div className="hud" aria-live="polite">
        <div className="hud-row"><span className="hud-k">FIG. 0</span><span>{t('Underexpanded jet · live')}</span></div>
        <div className="hud-row"><span className="hud-k">P<sub>t</sub> / P<sub>a</sub></span><b>{npr.toFixed(1)}</b></div>
        <div className="hud-row"><span className="hud-k">{t('FLUID')}</span>
          <div className="seg sm" role="group" aria-label={t('FLUID')}>
            <button type="button" aria-pressed={gas === 'n2'} onClick={() => setGas('n2')}>{t('N₂ ideal')}</button>
            <button type="button" aria-pressed={gas === 'mm'} onClick={() => setGas('mm')}>{t('MM non-ideal')}</button>
          </div>
        </div>
        <div className="hud-row"><span className="hud-k">{t('MACH DISK')}</span><b className={disk ? 'hot' : ''}>{disk ? (gas === 'mm' ? `${t('formed')} · ⌀ ×1.75` : t('formed')) : t('none')}</b></div>
        <label className="hud-slider">
          <span className="sr">{t('Pressure ratio Pt/Pa')}</span>
          <input type="range" min={2.6} max={8} step={0.1} value={npr} onChange={(e) => setNpr(+e.target.value)} />
        </label>
        <p className="hud-hint" dangerouslySetInnerHTML={{ __html: th('P<sub>t</sub>/P<sub>a</sub> is the nozzle pressure ratio: reservoir total pressure over ambient pressure. Move across the jet, or drag, to change it. An illustration, not a simulation.') }} />
      </div>

    </section>
  );
}

export function Arrow() {
  return <svg className="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
