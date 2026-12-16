// Language for the Malaysian curriculum pages: Bahasa Melayu (default) or English.
// The choice is one switch for the whole Kurikulum section, remembered on this device only.
// Grown-up text and the Matematik activities switch; the Bahasa Melayu activities stay in Malay.
export type Lang = 'ms' | 'en';
export type Bi = { ms: string; en: string };
export const CURRICULUM_LANG_KEY = 'zalea-curriculum-lang-v1';
export const CURRICULUM_LANG_EVENT = 'zalea-curriculum-lang-changed';

export const bi = (ms: string, en: string): Bi => ({ ms, en });
export const pick = (text: Bi | string, lang: Lang): string => (typeof text === 'string' ? text : text[lang]);
export const parseLang = (value: unknown): Lang => (value === 'en' ? 'en' : 'ms');
