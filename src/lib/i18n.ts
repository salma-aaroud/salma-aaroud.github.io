import { useSyncExternalStore } from 'react';
import { EXTRA } from '../i18n/extra';

// Translations are Salma's own, keyed by the English sentence (as on the main-branch page).
// Each language is a separate chunk, loaded only when chosen.
export const LANGS = [
  ['en', 'English', 'EN'], ['it', 'Italiano', 'IT'], ['fr', 'Français', 'FR'], ['es', 'Español', 'ES'],
  ['ar', 'العربية', 'ع'], ['zh', '中文', '中'], ['ko', '한국어', '한'],
] as const;
export type Lang = (typeof LANGS)[number][0];

const loaders = import.meta.glob<Record<string, string>>('../i18n/*.json', { import: 'default' });

const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

type Dict = { exact: Record<string, string>; plain: Record<string, string> };
let lang: Lang = 'en';
let dict: Dict | null = null;
const subs = new Set<() => void>();
let snap: { lang: Lang; dict: Dict | null } = { lang, dict };

function publish() {
  snap = { lang, dict };
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  subs.forEach((f) => f());
}

export async function setLang(l: Lang) {
  if (l === 'en') { lang = 'en'; dict = null; publish(); }
  else {
    const load = loaders[`../i18n/${l}.json`];
    if (!load) return;
    // Salma's dictionary first; our supplement only fills strings she does not have
    const exact = { ...EXTRA(l), ...(await load()) };
    const plain: Record<string, string> = {};
    for (const [k, v] of Object.entries(exact)) plain[strip(k)] = v;
    lang = l; dict = { exact, plain }; publish();
  }
  try { localStorage.setItem('lang', l); } catch { /* storage blocked */ }
}

export function initLang() {
  let l: string | null = null;
  try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang'); } catch { /* ignore */ }
  if (l && LANGS.some(([c]) => c === l) && l !== 'en') void setLang(l as Lang);
}

/** Translate an English string. Falls back to English when there is no translation. */
function translate(d: Dict | null, s: string): string {
  if (!d) return s;
  const hit = d.exact[s] ?? d.exact[s.replace(/&/g, '&amp;')];
  if (hit !== undefined) return hit.includes('<') ? strip(hit) : hit.replace(/&amp;/g, '&');
  const p = d.plain[strip(s)];
  return p !== undefined ? strip(p) : s;
}
/** Same, but keeps inline markup (<em>, <sub>, <b>) for strings rendered as HTML. */
function translateHtml(d: Dict | null, s: string): string {
  if (!d) return s;
  return d.exact[s] ?? d.exact[s.replace(/&(?!amp;)/g, '&amp;')] ?? s;
}

export function useI18n() {
  const { lang: l, dict: d } = useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => snap);
  const t = (s: string) => translate(d, s);
  /** for "… →" labels: the arrow is drawn separately, so drop it from the text */
  const ta = (s: string) => t(`${s} →`).replace(/\s*→\s*$/, '');
  const th = (s: string) => translateHtml(d, s);
  return { lang: l, t, ta, th };
}
