import { useState } from 'react';
import { DRAFTS, MAIL_SUBJECT, PROFILE } from '../data';
import { useReveal } from '../lib/hooks';
import { useI18n } from '../lib/i18n';

export default function Contact({ reason, setReason }: { reason: string; setReason: (r: string) => void }) {
  const [copied, setCopied] = useState('');
  const [ref, shown] = useReveal<HTMLDivElement>();
  const { t } = useI18n();
  const draft = t(DRAFTS[reason][1]);
  const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(t(MAIL_SUBJECT))}&body=${encodeURIComponent(draft)}`;

  const copy = (text: string, k: string) => {
    navigator.clipboard?.writeText(text).then(() => { setCopied(k); setTimeout(() => setCopied(''), 1600); }, () => {});
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div ref={ref} className={`reveal${shown ? ' in' : ''}`}>
          <p className="kicker">{t('Contact')}</p>
          <h2 className="big">{t('Cleared for your team.')}</h2>
          <p className="sub">{t("Hiring for CFD, aerodynamics, propulsion, airworthiness or a technical customer role? Write to me and I'll send a CV tailored to your position.")}</p>
          <dl className="cbox">
            <div><dt className="mono">Email</dt><dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <button type="button" className="copy" onClick={() => copy(PROFILE.email, 'em')}>{copied === 'em' ? t('Copied') : t('Copy')}</button></dd></div>
            <div><dt className="mono">LinkedIn</dt><dd><a href={PROFILE.linkedin} target="_blank" rel="noopener">{PROFILE.linkedinLabel}</a></dd></div>
            <div><dt className="mono">{t('BASED IN')}</dt><dd>{t(PROFILE.location)}</dd></div>
          </dl>
        </div>
        <div className="composer">
          <img className="avatar" src="/img/av_wave.webp" alt="" width={434} height={900} loading="lazy" />
          <div className="composer-card">
            <label htmlFor="reason" className="mono lbl">{t("I'M WRITING ABOUT")}</label>
            <select id="reason" value={reason} onChange={(e) => setReason(e.target.value)}>
              {Object.entries(DRAFTS).map(([k, [l]]) => <option key={k} value={k}>{t(l)}</option>)}
            </select>
            <pre className="draft">{draft}</pre>
            <div className="row">
              <a className="btn primary" href={mailto}>{t('Open in email')}</a>
              <button type="button" className="btn ghost" onClick={() => copy(draft + '\n', 'dr')}>{copied === 'dr' ? t('Copied') : t('Copy message')}</button>
            </div>
          </div>
        </div>
      </div>
      <footer className="wrap foot mono">
        <span>{t('© 2026 Salma Aaroud · Aeronautical engineer')}</span>
        <span>{t('Jets drawn live from the thesis nozzle geometry · colours follow the CFD colormap on screen')}</span>
      </footer>
    </section>
  );
}
