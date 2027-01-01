/**
 * The picture shown when a page is shared on WhatsApp, Facebook, Telegram and the like.
 * Each site section has one (made by scripts/make-share-images.mjs into public/images/share/);
 * a page uses its section's image, matched by the longest path prefix, or the site-wide one.
 */
export type ShareImage = { url: string; width: number; height: number; alt: string };

const image = (file: string, alt: string): ShareImage => ({ url: `/images/share/${file}.png`, width: 1200, height: 630, alt });

export const SITE_SHARE_IMAGE = image('site', 'Zalea Studio: free learning games for kids and everyday tools for grown-ups');

const sections: ReadonlyArray<[prefix: string, share: ShareImage]> = [
  ['/games/english', { url: '/images/english-games-social.png', width: 1200, height: 630, alt: 'Free English Games for Kids from Zalea Studio' }],
  ['/english-games-for-kids', { url: '/images/english-games-social.png', width: 1200, height: 630, alt: 'Free English Games for Kids from Zalea Studio' }],
  ['/grammar-games-for-kids', { url: '/images/english-games-social.png', width: 1200, height: 630, alt: 'Free English Games for Kids from Zalea Studio' }],
  ['/vocabulary-games-for-kids', { url: '/images/english-games-social.png', width: 1200, height: 630, alt: 'Free English Games for Kids from Zalea Studio' }],
  ['/games/math', image('games-math', 'Free Maths games for kids from Zalea Studio')],
  ['/games/science', image('games-science', 'Free Science games for kids from Zalea Studio')],
  ['/games/geography', image('games-geography', 'Free Geography games for kids from Zalea Studio')],
  ['/games/logic', image('games-logic', 'Free logic and brain games for kids from Zalea Studio')],
  ['/games/life-skills', image('games-life-skills', 'Free life skills games for kids from Zalea Studio')],
  ['/games/art-music', image('games-art-music', 'Free art and music games for kids from Zalea Studio')],
  ['/games', image('games', 'Free learning games for kids from Zalea Studio')],
  ['/finance', image('finance', 'Free everyday money calculators from Zalea Studio')],
  ['/work-time', image('work-time', 'Free work and time calculators from Zalea Studio')],
  ['/education', image('education', 'Free grade calculators from Zalea Studio')],
  ['/math', image('math', 'Free maths calculators from Zalea Studio')],
  ['/freebies', image('freebies', 'Free printables and downloads from Zalea Studio')],
  ['/worksheets', image('worksheets', 'Zalea Studio Worksheet Studio')],
  ['/guides', image('guides', 'Practical guides from Zalea Studio')],
  ['/resources', image('resources', 'Zalea Studio Resource Finder')],
  ['/learning/malaysia/curriculum/primary/tahun-1/matematik', image('learning-matematik', 'Pulau Nombor: Matematik Tahun 1 daripada Zalea Studio')],
  ['/learning', image('learning', 'Aktiviti Bahasa Melayu Tahun 1 daripada Zalea Studio')],
];

export function shareImageFor(path: string): ShareImage {
  const match = sections.find(([prefix]) => path === prefix || path.startsWith(prefix + '/'));
  return match ? match[1] : SITE_SHARE_IMAGE;
}
