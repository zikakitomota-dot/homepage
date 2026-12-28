import localFont from 'next/font/local';

/*
 * The font files live in this folder, so a build never has to download them from Google.
 * Each font has a small everyday file (preloaded) and an "ext" file with extra accented letters,
 * such as pinyin tone marks, which a browser only fetches when a page uses one.
 * app/globals.css joins the two halves as --z-font-dynapuff and --z-font-worksans.
 */
export const displayFont = localFont({
  src: [
    { path: './dynapuff-latin.woff2', weight: '500', style: 'normal' },
    { path: './dynapuff-latin.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--z-font-dynapuff-latin',
  display: 'swap',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
});

export const displayFontExt = localFont({
  src: [
    { path: './dynapuff-ext.woff2', weight: '500', style: 'normal' },
    { path: './dynapuff-ext.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--z-font-dynapuff-ext',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-0130, U+0132-0151, U+0154-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
});

export const bodyFont = localFont({
  src: './work-sans-latin.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--z-font-worksans-latin',
  display: 'swap',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
});

export const bodyFontExt = localFont({
  src: './work-sans-ext.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--z-font-worksans-ext',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-0130, U+0132-0151, U+0154-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
});
