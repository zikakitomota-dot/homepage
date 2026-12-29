import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { bantuLevels, beraniLevels, decks, dskpMoral2, gilirLevels, heningLevels, jadualLevels, kataLevels, keluargaLevels, kongsiLevels, moralStandards, pasarLevels, tarikLevels, type DeckId } from '@/lib/learning/bot-memerang';
import { bi } from '@/lib/learning/lang';
import { botPath, misiPath } from '@/lib/learning/tahun-2';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { GamePage } from '../tahun-2/game-page';
import { BotGame } from './bot-game';
import { BotHub, BotProgress } from './bot-hub';

const docRef = `${dskpMoral2.title} (${dskpMoral2.publisher}, ${dskpMoral2.edition})`;
const curriculumNote = <T t={bi(`Kod Standard Pembelajaran dirujuk kepada ${docRef}. Tajuk pendek, aktiviti dan cerita di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.`, `Learning-standard codes refer to ${docRef}. The short titles, activities and stories are Zalea Studio’s own work. This is not an official KPM product.`)} />;
const starsNote = <T t={bi('Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Semuanya disimpan pada peranti ini sahaja, tanpa akaun dan tanpa iklan.', 'Stars are game rewards, not an official mastery level (Tahap Penguasaan). Everything is kept on this device only, with no account and no ads.')} />;
const crumbs = [{ path: misiPath, title: bi('Misi Tahun 2', 'Year 2 Mission') }, { path: botPath, title: bi('Pendidikan Moral Tahun 2', 'Year 2 Moral Education') }];
const levels = { hening: heningLevels, bantu: bantuLevels, jadual: jadualLevels, kata: kataLevels, keluarga: keluargaLevels, kongsi: kongsiLevels, berani: beraniLevels, tarik: tarikLevels, pasar: pasarLevels, gilir: gilirLevels };

export function BotPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Bot Memerang: Pendidikan Moral Tahun 2', url: SITE_URL + botPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 2', teaches: decks.map((s) => s.text.ms) };
  return <CurriculumShell path={botPath} title={bi('Bot Memerang', 'The Otters’ Boat')} description={bi('Pendidikan Moral Tahun 2 · KSSR (Semakan 2017)', 'Year 2 Moral Education · KSSR (2017 revision)')} extraCrumbs={crumbs}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={misiPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke roket', '← Back to the rocket')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Bot Memerang"><BotHub /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Kemajuan anak saya', 'My child’s progress')} />}><BotProgress /><p>{starsNote}</p></Fold>
      <Fold title={<T t={bi('Apa yang ada di sini?', 'What is in here?')} />}><p><T t={bi('Sepuluh bilik, tiga tahap setiap satu, untuk semua 14 tajuk “Saya dan Keluarga”. Dek Tenang tidak menamakan mana-mana agama: setiap keluarga mengikut agama sendiri. Perasaan anak dan amalannya di rumah tidak dinilai oleh permainan.', 'Ten rooms with three levels each, for all 14 topics of “My family and I”. The Quiet Deck names no faith: every family follows its own. Your child’s feelings and what they do at home are never scored by the game.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

/** The page of one place. */
export function BotPlacePage({ id }: { id: DeckId }) {
  const s = decks.find((x) => x.id === id)!;
  return <GamePage id={id} name={s.name} text={s.text} path={s.route} subject={bi('Pendidikan Moral', 'Moral Education')} crumbs={crumbs} levels={levels[id]} standards={moralStandards} curriculumNote={curriculumNote} starsNote={starsNote}><BotGame id={id} /></GamePage>;
}
