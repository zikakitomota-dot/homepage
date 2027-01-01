import type { MetadataRoute } from 'next';
import { indexedCurriculumRoutes } from '@/lib/learning/curriculum';
import { matematikRoutes } from '@/lib/learning/matematik';
import { rooms } from '@/lib/learning/kilang-coklat';
import { tents } from '@/lib/learning/big-top';
import { stations } from '@/lib/learning/makmal-cipta';
import { decks } from '@/lib/learning/bot-memerang';
import { stones } from '@/lib/learning/kem-ninja';
import { beds } from '@/lib/learning/taman-rama-rama';
import { books } from '@/lib/learning/perpustakaan';
import { botPath, kilangPath, makmalPath, ninjaPath, pustakaPath, sarkasPath, tamanPath } from '@/lib/learning/tahun-2';
import { kapalPath, pausPath, shipRooms, whaleRooms } from '@/lib/learning/tahun-3';
import { beritaRoutes } from '@/lib/learning/bilik-berita';
import { posterRoutes } from '@/lib/learning/studio-poster';
import { konsertRoutes } from '@/lib/learning/pentas-konsert';
import { alamRoutes } from '@/lib/learning/alam-manusia';
import { hotelRoutes } from '@/lib/learning/wobbly-hotel';
import { pokokRoutes } from '@/lib/learning/rumah-pokok';
import { gebuRoutes } from '@/lib/learning/pekan-gebu';
import { zooRoutes } from '@/lib/learning/zoo-gerak-geri';
import { englishGames } from '@/lib/games/english-games';
import { moreEnglishGames } from '@/lib/games/more-english-games';
import { SITE_URL } from '@/lib/site';
import { publishedFreebies } from '@/lib/freebies';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  return [
    ...indexedCurriculumRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...[kapalPath, pausPath, ...[...shipRooms, ...whaleRooms].flatMap(room => room.route ?? []), kilangPath, makmalPath, pustakaPath, sarkasPath, tamanPath, botPath, ninjaPath, ...[...rooms, ...stations, ...books, ...tents, ...beds, ...decks, ...stones].map(place => place.route)].map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...matematikRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...beritaRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...posterRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...konsertRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...alamRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...hotelRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...pokokRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...gebuRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...zooRoutes.map(path => ({ url: baseUrl + path, changeFrequency: 'monthly' as const, priority: 0.7 })),
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/editorial-standards`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    ...[
      '/health',
      '/health/disclaimer',
      '/health/calculators/bmi',
      '/health/calculators/bmr',
      '/health/calculators/tdee',
      '/health/calculators/ideal-weight',
      '/health/calculators/calorie-deficit',
      '/health/calculators/water-intake',
      '/health/calculators/walking-calories',
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/health' ? 0.9 : 0.8,
    })),
    {
      url: `${baseUrl}/shop`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/little-money-master-volume-1`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/freebies`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...publishedFreebies.map((freebie) => ({
      url: `${baseUrl}/freebies/${freebie.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...[
      "/finance",
      "/finance/discount-calculator",
      "/finance/split-bill-calculator",
      "/finance/savings-goal-calculator",
      "/finance/unit-price-calculator",
      "/finance/fuel-cost-calculator",
      "/finance/cashback-calculator",
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/finance" ? 0.9 : 0.8,
    })),
    ...[
      "/work-time",
      "/work-time/work-hours-calculator",
      "/work-time/business-days-calculator",
      "/work-time/time-duration-calculator",
      "/work-time/overtime-calculator",
      "/work-time/salary-to-hourly-calculator",
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/work-time" ? 0.9 : 0.8,
    })),
    ...[
      "/education",
      "/education/grade-calculator",
      "/education/final-grade-calculator",
      "/education/weighted-grade-calculator",
      "/education/gpa-calculator",
      "/education/test-grade-calculator",
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/education" ? 0.9 : 0.8,
    })),
    ...[
      "/math",
      "/math/percentage-calculator",
      "/math/fraction-calculator",
      "/math/ratio-calculator",
      "/math/average-calculator",
      "/math/standard-deviation-calculator",
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/math" ? 0.9 : 0.8,
    })),
    ...[
      '/guides',
      '/guides/how-to-set-a-realistic-savings-goal',
      '/guides/pre-writing-skills-activities',
      '/guides/equal-vs-unequal-bill-splitting',
      '/guides/percentage-points-vs-percentage-change',
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/guides' ? 0.8 : 0.7,
    })),
    {
      url: `${baseUrl}/games`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/worksheets`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/my-learning-journey`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...[
      '/games/missions',
      '/games/missions/maths-explorer',
      '/games/missions/world-explorer',
      '/games/missions/science-detective',
      '/games/missions/english-adventurer',
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/games/missions' ? 0.8 : 0.7,
    })),
    ...['/games/logic', '/games/logic/pattern-detective', '/games/logic/memory-match', '/games/logic/car-park-escape', '/games/logic/horse-hop', '/games/logic/tangle-free', '/games/logic/what-changed', '/games/logic/secret-rule', '/games/logic/pattern-detective-level-2'].map(path => ({ url: `${baseUrl}${path}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...['/games/life-skills', '/games/life-skills/time-detective', '/games/life-skills/money-match', '/games/life-skills/daily-routine-builder', '/games/life-skills/needs-vs-wants', '/games/life-skills/ten-second-bell', '/games/life-skills/money-match-level-2', '/games/life-skills/pack-the-school-bag', '/games/life-skills/cross-the-road', '/games/science/float-or-sink', '/games/science/food-chains', '/games/math/addition-level-2', '/games/math/subtraction-level-2', '/games/math/hidden-blocks', '/games/math/make-the-number', '/games/science/weigh-it-up', '/games/geography/flag-flash', '/games/english/letter-ladder', '/games/math/pizza-party', '/games/math/share-it-out', '/games/math/times-table-parade', '/games/science/mirror-maze', '/games/geography/treasure-steps'].map(path => ({ url: `${baseUrl}${path}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...['/games/art-music', '/games/art-music/paint-pot', '/games/art-music/mirror-picture', '/games/art-music/copy-the-beat', '/games/art-music/bell-ladder'].map(path => ({ url: `${baseUrl}${path}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    {
      url: `${baseUrl}/games/english`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/games/math`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/games/math/addition-level-1`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/math/subtraction-level-1`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/math/number-sense`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/math/shapes-and-geometry`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/science`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/games/science/animal-habitats`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/science/weather-explorer`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/games/science/five-senses-explorer`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/science/living-or-non-living`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/geography`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/games/geography/continent-explorer`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/geography/ocean-explorer`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/geography/flag-detective`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/geography/landmark-explorer`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...[
      '/english-games-for-kids',
      '/grammar-games-for-kids',
      '/vocabulary-games-for-kids',
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    { url: `${baseUrl}/games/english/word-bakery`, changeFrequency: 'monthly' as const, priority: 0.8 },
    ...[...englishGames, ...moreEnglishGames].map((game) => ({
      url: `${baseUrl}/games/english/${game.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms-of-use`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
