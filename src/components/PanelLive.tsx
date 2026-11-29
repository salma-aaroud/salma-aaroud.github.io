import { useEffect, useMemo, useRef, useState } from 'react';
import { hessSmith } from '../lib/panel';
import { useI18n } from '../lib/i18n';
import { useCmap } from '../lib/theme';

/** Live Hess–Smith panel solution: Cp distribution on top, the airfoil (and ground) below. */
export default function PanelLive() {
  const { t } = useI18n();
  const cmap = useCmap();
  const [code, setCode] = useState('2412');
  const [alpha, setAlpha] = useState(4);
  const [hRaw, setHRaw] = useState(1.05);
  const ground = hRaw < 1.04 ? hRaw : 0;
  const cv = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState(0);

  const r = useMemo(() => hessSmith(code, alpha, ground, 50), [code, alpha, ground]);

  useEffect(() => {
    const el = cv.current!;
    const ro = new ResizeObserver(() => setSize(el.clientWidth * 10000 + el.clientHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = cv.current!, ctx = el.getContext('2d')!;
    const dpr = Math.min(devicePixelRatio || 1, 2), W = el.clientWidth, H = el.clientHeight;
    if (!W) return;
    el.width = W * dpr; el.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const css = getComputedStyle(document.documentElement);
    const acc = css.getPropertyValue('--accent').trim() || '#f97b22';
    const c1 = css.getPropertyValue('--accent-2').trim() || '#28bceb';
    const muted = css.getPropertyValue('--muted').trim() || '#8e93ab';
    const ink = css.getPropertyValue('--ink').trim() || '#e9ecf5';
    const padL = 34, padR = 14, x2p = (x: number) => padL + ((x + 0.05) / 1.1) * (W - padL - padR);

    // Cp plot (top half), -Cp up
    const top = 34, bot = H * 0.52;
    const lo = Math.min(6, Math.max(3, Math.ceil(-Math.min(...r.Cp))));
    const Y = (c: number) => bot - ((-c + 1) / (lo + 1)) * (bot - top);
    ctx.strokeStyle = '#ffffff14'; ctx.lineWidth = 1; ctx.font = '500 9px "Roboto Mono", monospace'; ctx.fillStyle = muted;
    for (let c = 1; c >= -lo; c--) { const y = Y(c); ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke(); ctx.fillText(String(c), 8, y + 3); }
    ctx.fillText('−Cp ↑', 8, top - 16);
    const n = r.N, half = n / 2;
    const line = (i0: number, i1: number, col: string) => {
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = i0; i < i1; i++) {
        const x = x2p(r.cp[i][0]), y = Y(Math.max(-lo, Math.min(1, r.Cp[i])));
        if (i === i0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    line(0, half, c1); line(half, n, acc);
    ctx.fillStyle = acc; ctx.fillText(t('upper'), padL + 44, top - 16);
    ctx.fillStyle = c1; ctx.fillText(t('lower'), padL + 92, top - 16);

    // airfoil and ground (bottom half)
    const gy = H - 12, sc = (W - padL - padR) / 1.1, rTop = bot + 16, rH = gy - rTop;
    const qy = ground ? gy - 30 - ((hRaw - 0.15) / 0.9) * (rH - 56) : rTop + rH * 0.5;
    if (ground) {
      ctx.setLineDash([3, 3]); ctx.strokeStyle = muted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x2p(0.25), qy); ctx.lineTo(x2p(0.25), gy); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = muted; ctx.fillText('h', x2p(0.25) + 5, (qy + gy) / 2 + 3);
    }
    ctx.beginPath();
    r.pts.forEach((p, i) => { const X = x2p(p[0]), Yv = qy - (p[1] - (ground || 0)) * sc * 0.6; if (i) ctx.lineTo(X, Yv); else ctx.moveTo(X, Yv); });
    ctx.closePath(); ctx.fillStyle = ink; ctx.fill();
    if (ground) {
      ctx.strokeStyle = muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(padL - 10, gy); ctx.lineTo(W - 6, gy); ctx.stroke();
      ctx.strokeStyle = '#ffffff22';
      for (let x = padL - 10; x < W; x += 8) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x - 6, gy + 6); ctx.stroke(); }
    }
  }, [r, size, cmap, t, ground, hRaw]);

  return (
    <div className="hs">
      <canvas ref={cv} className="hs-cv" role="img" aria-label={`Pressure coefficient and airfoil computed live with a panel method: NACA ${code}, alpha ${alpha} degrees, Cl ${r.cl.toFixed(2)}`} />
      <span className="card-stat"><b>Cl {r.cl.toFixed(2)}</b>{t('computed live, in your browser')}</span>
      <div className="hsctl">
        <label><span className="lt">{t('Airfoil')} <span className="mono">NACA</span></span>
          <select value={code} onChange={(e) => setCode(e.target.value)}>
            {['0012', '2412', '4412', '2312'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label><span>α <b className="mono">{alpha}°</b></span>
          <input type="range" min={-4} max={12} step={0.5} value={alpha} onChange={(e) => setAlpha(+e.target.value)} aria-label="Angle of attack" />
        </label>
        <label><span><span className="lt">{t('Ground')}</span> <b className="mono">{ground ? `h/c ${hRaw.toFixed(2)}` : t('off')}</b></span>
          <input type="range" min={0.15} max={1.05} step={0.05} value={hRaw} onChange={(e) => setHRaw(+e.target.value)} aria-label="Height above ground in chords" />
        </label>
      </div>
    </div>
  );
}
