import type { ReactNode } from 'react';
import { useReveal } from '../lib/hooks';
import { setLang, useI18n, type Lang } from '../lib/i18n';

const I = (d: ReactNode) => <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{d}</svg>;

const ITEMS: [ReactNode, string, string][] = [
  [I(<><path d="M3 18h20M6 18l2-6h10l2 6" /><circle cx="8" cy="20" r="2" /><circle cx="18" cy="20" r="2" /></>), 'Motorsport', 'Where aerodynamics is decided in milliseconds.'],
  [I(<path d="M2 16c3-3 6-3 9 0s6 3 9 0 4-2 4-2M2 21c3-3 6-3 9 0s6 3 9 0 4-2 4-2" />), 'Surfing', 'Fluid dynamics, felt rather than computed.'],
  [I(<><rect x="3" y="7" width="20" height="14" rx="2" /><circle cx="13" cy="14" r="4" /><path d="M9 7l2-3h4l2 3" /></>), 'Photography', 'Same instinct as a good post-processing image.'],
  [I(<path d="M5 10h13v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5zM18 12h2a2 2 0 0 1 0 4h-2M9 3v4M13 3v4" />), 'Coffee and tea', 'From Moroccan mint tea to Italian espresso and Chinese tea.'],
  [I(<><circle cx="13" cy="13" r="10" /><path d="M3 13h20M13 3c3 3 3 17 0 20M13 3c-3 3-3 17 0 20" /></>), 'Travel', 'Three countries lived in, 18 visited. The map is just below.'],
  [I(<path d="M4 5h11v8H9l-3 3v-3H4zM15 9h7v8h-2v3l-3-3h-4v-3" />), 'Languages', 'Currently improving my Italian every day.'],
];

// [language, hello, level label, meter %]
const HELLOS: [Lang, string, string, number][] = [
  ['ar', 'مرحبا', 'Arabic · fluent', 100], ['fr', 'Bonjour', 'French · fluent', 100], ['en', 'Hello', 'English · fluent', 100],
  ['it', 'Ciao', 'Italian · B2', 72], ['es', 'Hola', 'Spanish · intermediate', 55], ['zh', '你好', 'Chinese · basic', 25], ['ko', '안녕하세요', 'Korean · basic', 22],
];

export default function OffClock() {
  const { t, lang } = useI18n();
  const [ref, shown] = useReveal<HTMLDivElement>();
  return (
    <section id="offclock" className="offclock">
      <div className="wrap">
        <div ref={ref} className={`sec-head reveal${shown ? ' in' : ''}`}>
          <p className="kicker">{t('Off the clock')}</p>
          <h2>{t("When I'm not meshing.")}</h2>
          <p className="sub">{t('The same curiosity, pointed at other things.')}</p>
        </div>
        <div className="offgrid">
          {ITEMS.map(([icon, h, p]) => (
            <div key={h} className="off">{icon}<h3>{t(h)}</h3><p>{t(p)}</p></div>
          ))}
        </div>
        <p className="sub hello-lede">{t('Tap a hello: the whole page switches to that language.')}</p>
        <div className="hellos" role="group" aria-label={t('Languages')}>
          {HELLOS.map(([l, hi, nm, pct]) => (
            <button key={l} type="button" className="hello" aria-pressed={lang === l} lang={l}
              onClick={() => { void setLang(l); }}>
              <span className="hi">{hi}</span>
              <span className="nm">{t(nm)}</span>
              <span className="m" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
