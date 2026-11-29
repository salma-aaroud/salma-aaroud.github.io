import { useEffect, useMemo, useRef, useState } from 'react';
import { useReveal } from '../lib/hooks';
import { useI18n } from '../lib/i18n';

const LIVED = ['MA', 'CN', 'IT'];
const VIS = ['MA', 'ES', 'PT', 'FR', 'BE', 'DE', 'PL', 'IT', 'GR', 'AT', 'CH', 'HU', 'TR', 'CN', 'KR', 'ID', 'HK', 'PH'];

type World = { insets: { width: number; height: number; bbox: { x: number; y: number }[] }[]; paths: Record<string, { path: string }>; projection?: { centralMeridian?: number } };

/** World outlines from jsvectormap (npm), loaded only when the section gets close. */
let worldPromise: Promise<World> | null = null;
function loadWorld() {
  if (!worldPromise) {
    worldPromise = new Promise<World>((resolve) => {
      // the map file registers itself through a global jsVectorMap.addMap(name, data)
      (window as unknown as { jsVectorMap: { addMap: (n: string, d: World) => void } }).jsVectorMap = { addMap: (_n, d) => resolve(d) };
      void import('jsvectormap/dist/maps/world.js');
    });
  }
  return worldPromise;
}

export default function Travel() {
  const { t, lang } = useI18n();
  const [ref, shown] = useReveal<HTMLDivElement>();
  const box = useRef<HTMLDivElement>(null);
  const [world, setWorld] = useState<World | null>(null);
  const [tip, setTip] = useState<{ x: number; y: number; c: string } | null>(null);
  const [focus, setFocus] = useState<string | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { loadWorld().then(setWorld); io.disconnect(); } }, { rootMargin: '600px' });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const name = useMemo(() => {
    let dn: Intl.DisplayNames | null = null;
    try { dn = new Intl.DisplayNames([lang], { type: 'region' }); } catch { /* old browser */ }
    return (c: string) => dn?.of(c) ?? c;
  }, [lang]);

  const list = useMemo(
    () => VIS.map((c) => [c, name(c)] as const)
      .sort((a, b) => Number(LIVED.includes(b[0])) - Number(LIVED.includes(a[0])) || a[1].localeCompare(b[1], lang)),
    [name, lang],
  );

  // Hong Kong is too small to see on the map: mark it with a dot (Miller projection, as jsvectormap draws it)
  const hk = useMemo(() => {
    if (!world) return null;
    const ins = world.insets[0], bb = ins.bbox, R0 = 6381372, cm = world.projection?.centralMeridian ?? 11.5, d = Math.PI / 180;
    const P = (lat: number, lon: number) => {
      const x = R0 * (lon - cm) * d, y = (-R0 * Math.log(Math.tan((45 + 0.4 * lat) * d))) / 0.8;
      return [((x - bb[0].x) / (bb[1].x - bb[0].x)) * 900, ((y - bb[0].y) / (bb[1].y - bb[0].y)) * ins.height];
    };
    return P(22.32, 114.17);
  }, [world]);

  const show = (e: React.PointerEvent, c: string | undefined) => {
    if (!c || !VIS.includes(c)) { setTip(null); return; }
    const r = box.current!.getBoundingClientRect();
    setTip({ x: e.clientX - r.left, y: e.clientY - r.top, c });
  };

  return (
    <section id="travel" className="travel-sec">
      <div className="wrap">
        <div ref={ref} className={`sec-head reveal${shown ? ' in' : ''}`}>
          <p className="kicker">{t('Travel log')}</p>
          <h2>{t('18 countries and counting.')}</h2>
          <p className="sub">{t('Travelling taught me to adapt quickly and to feel at home in international teams.')}</p>
        </div>
        <div className="travel">
          <div className="world" ref={box} onPointerLeave={() => setTip(null)}>
            {world ? (
              <svg viewBox={`0 30 900 ${world.insets[0].height - 60}`} role="img" aria-label="World map of the countries I have visited"
                onPointerMove={(e) => show(e, (e.target as SVGElement).dataset.c)}
                onPointerDown={(e) => show(e, (e.target as SVGElement).dataset.c)}>
                {Object.entries(world.paths).filter(([c]) => c !== 'AQ').map(([c, o]) => (
                  <path key={c} d={o.path} data-c={c}
                    className={`${LIVED.includes(c) ? 'l' : VIS.includes(c) ? 'v' : ''}${focus === c ? ' on' : ''}`} />
                ))}
                {hk && <circle cx={hk[0]} cy={hk[1]} r={3.4} className={`hk${focus === 'HK' ? ' on' : ''}`} data-c="HK" />}
              </svg>
            ) : <div className="world-ph" aria-hidden="true" />}
            {tip && <div className="wtip" style={{ left: tip.x, top: tip.y }}>{name(tip.c)}</div>}
          </div>
          <div>
            <div className="big">18</div>
            <div className="ckey">
              <span><i className="k-l" />{t('lived there')}</span>
              <span><i className="k-v" />{t('visited')}</span>
            </div>
            <ul className="clist">
              {list.map(([c, n]) => (
                <li key={c}><button type="button" className={LIVED.includes(c) ? 'l' : ''} aria-pressed={focus === c}
                  onClick={() => setFocus(focus === c ? null : c)}>{n}</button></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
