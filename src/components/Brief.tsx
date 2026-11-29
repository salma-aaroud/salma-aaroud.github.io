import { useEffect, useRef } from 'react';
import { BRIEF, PROFILE } from '../data';
import { useI18n } from '../lib/i18n';

/** A one-screen summary for recruiters who have 30 seconds. */
export default function Brief({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useI18n();
  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} className="case brief" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }} aria-labelledby="brief-h">
      <div className="case-in">
        <button type="button" className="case-x" onClick={onClose} aria-label="Close">×</button>
        <p className="kicker">{t('30-sec brief')}</p>
        <h2 id="brief-h">{t('Salma in 30 seconds')}</h2>
        <dl className="brief-list">
          {BRIEF.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
        </dl>
        <div className="row">
          <a className="btn primary" href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Engineering role')}`}>Email Salma</a>
          <a className="btn ghost" href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a className="btn ghost" href="#contact" onClick={onClose}>{t('Contact me')}</a>
        </div>
      </div>
    </dialog>
  );
}
