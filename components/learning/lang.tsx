'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { CURRICULUM_LANG_EVENT, CURRICULUM_LANG_KEY, parseLang, type Bi, type Lang } from '@/lib/learning/lang';

function read(): Lang {
  try { return parseLang(window.localStorage.getItem(CURRICULUM_LANG_KEY)); } catch { return 'ms'; }
}
function subscribe(onChange: () => void) {
  window.addEventListener(CURRICULUM_LANG_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => { window.removeEventListener(CURRICULUM_LANG_EVENT, onChange); window.removeEventListener('storage', onChange); };
}

/** The reader's language. The server and the first paint are always Malay, so pages hydrate cleanly. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => 'ms');
}

export function setLang(lang: Lang) {
  try { window.localStorage.setItem(CURRICULUM_LANG_KEY, lang); } catch { /* the switch still works for this visit */ }
  window.dispatchEvent(new Event(CURRICULUM_LANG_EVENT));
}

/** One piece of text in the reader's language, marked with its language for screen readers. */
export function T({ t }: { t: Bi }) {
  const lang = useLang();
  return <span lang={lang}>{t[lang]}</span>;
}

/** The BM / EN switch. It also keeps the page's main language attribute in step. */
export function LangSwitch() {
  const lang = useLang();
  useEffect(() => { document.querySelector('main[data-curriculum-main]')?.setAttribute('lang', lang); }, [lang]);
  return <div className="inline-flex items-center gap-2 text-sm font-semibold">
    <span id="curriculum-lang-label" className="sr-only">{lang === 'en' ? 'Language' : 'Bahasa'}</span>
    <div role="group" aria-labelledby="curriculum-lang-label" className="inline-flex rounded-full border-2 border-foreground bg-white p-1">
      {(['ms', 'en'] as const).map((l) => <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}
        className={`min-h-[40px] min-w-[52px] rounded-full px-3 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${lang === l ? 'bg-foreground text-background' : 'text-foreground hover:bg-black/5'}`}>
        <span lang={l}>{l === 'ms' ? 'BM' : 'EN'}</span><span className="sr-only" lang={l}>{l === 'ms' ? ' Bahasa Melayu' : ' English'}</span>
      </button>)}
    </div>
  </div>;
}
