import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { named } from '@/lib/learning/names';
import { copyStandard, posterPath, posterSegments } from '@/lib/learning/studio-poster';
import { dokumenKurikulumBM } from '@/lib/learning/radio-kata';
import { bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { StudioPosterGame } from './studio-poster-game';
import { PosterParentNote } from './studio-poster-progress';

const standards: Record<string, { ms: string; en: string }> = {
  'SP 4.1.1': { ms: 'Melakar corak pramenulis seperti gunung, ombak, bukit, tangga dan gelung dengan mengikut garisan titik.', en: 'Drawing pre-writing patterns such as zigzags, waves, arches, steps and loops by following a dotted line.' },
  'SP 4.1.2': { ms: 'Membentuk huruf kecil dengan betul: mula di titik yang betul dan ikut arah serta urutan garisan.', en: 'Forming lowercase letters correctly: starting at the right point and following the direction and order of the strokes.' },
  'SP 4.2.1': { ms: 'Menggabungkan perkataan menjadi frasa dan ayat.', en: 'Joining words into phrases and sentences.' },
  'SP 4.2.2': { ms: 'Membina ayat mudah yang bermula dengan huruf besar dan berakhir dengan noktah.', en: 'Building a simple sentence that starts with a capital letter and ends with a full stop.' },
  [copyStandard]: { ms: 'Menyalin ayat poster dengan pensel pada garisan di bawah poster yang dicetak.', en: 'Copying the poster sentence in pencil on the lines under the printed poster.' },
};

/** Radio Kata room 4: Studio Poster (4.0 Kemahiran Menulis). */
export function StudioPosterPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Studio Poster', url: SITE_URL + posterPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'Kemahiran menulis Bahasa Melayu Tahun 1' };
  const groups = [...posterSegments.map((s) => ({ name: s.name, codes: s.standards })), { name: 'Salin di atas kertas', codes: [copyStandard] }];
  return <CurriculumShell path={posterPath} title={named('Studio Poster')}
    description={bi('Radio Kata, bilik 4 · Kemahiran Menulis. Buat poster: lakar corak, tekap huruf, bina ayat, kemudian cetak dan salin ayat itu dengan pensel.', 'Word Radio, room 4 · Writing skills. Make a poster: draw a pattern, trace letters, build a sentence, then print it and copy the sentence in pencil.')}
    extraCrumbs={[{ path: posterPath, title: named('Studio Poster') }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Studio Poster"><StudioPosterGame /></section>

    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6" aria-labelledby="sp-parent">
      <h2 id="sp-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
      <div className="mt-5"><PosterParentNote /></div>
    </section>

    <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="sp-skills">
      <h2 id="sp-skills" className="text-3xl font-bold tracking-tight"><T t={bi('Apa yang dilatih', 'What it practises')} /></h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {groups.map((g) => <article key={g.name} className="rounded-2xl bg-card p-5">
          <h3 className="text-xl font-bold"><span lang="ms">{g.name}</span></h3>
          <ul className="mt-3 space-y-2 text-sm leading-6">{g.codes.map((code) => <li key={code}><b>{code}</b> <T t={bi(standards[code].ms, standards[code].en)} /></li>)}</ul>
        </article>)}
      </div>
    </section>

    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Satu poster mengambil masa kira-kira lima minit: satu corak, tiga huruf dan satu ayat. Anak menekap dengan jari pada skrin sentuh, atau dengan tetikus. Setiap garisan mesti bermula di titik bernombor dan mengikut anak panah, supaya anak belajar arah membentuk huruf, bukan hanya rupanya.', 'One poster takes about five minutes: one pattern, three letters and one sentence. Children trace with a finger on a touch screen, or with a mouse. Each stroke must start at the numbered dot and follow the arrow, so children learn the direction letters are formed in, not just their shape.')} /></p><p><T t={bi('Jika ada stylus atau pen digital, gunakannya: ia lebih hampir dengan memegang pensel.', 'If you have a stylus or digital pen, use it: it is closer to holding a pencil.')} /></p></Fold>
      <Fold title={<T t={bi('Kenapa perlu cetak?', 'Why print it?')} />}><p><T t={bi('Menulis dengan pensel di atas kertas tidak boleh diganti oleh skrin. Poster yang dicetak ada dua garisan untuk menyalin ayat. Semak sama ada anak memegang pensel dengan betul, menulis di atas garisan, menjarakkan perkataan, bermula dengan huruf besar dan berakhir dengan noktah.', 'Writing with a pencil on paper cannot be replaced by a screen. The printed poster has two lines for copying the sentence. Check whether your child holds the pencil correctly, writes on the line, leaves spaces between words, starts with a capital letter and ends with a full stop.')} /></p></Fold>
      <Fold title={<T t={bi('Bentuk huruf yang digunakan', 'Letter shapes used')} />}><p><T t={bi('Huruf kecil dibentuk dengan gaya cetak yang ringkas: bulatan dan garis lurus, bermula dari atas. Sekolah mungkin menggunakan gaya yang sedikit berbeza; ikut cara guru di sekolah anak jika berbeza.', 'Lowercase letters use a simple print style: circles and straight lines, starting from the top. Schools may use a slightly different style; follow your child’s teacher if it differs.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p><T t={bi(`SP dirujuk kepada bidang 4.0 Kemahiran Menulis dalam ${dokumenKurikulumBM.title} (${dokumenKurikulumBM.publisher}, ${dokumenKurikulumBM.edition}). Corak, bentuk huruf, ayat dan huraian ialah hasil Zalea Studio sendiri, bukan petikan rasmi.`, `The SP codes refer to area 4.0 Writing Skills in the ${dokumenKurikulumBM.title} (${dokumenKurikulumBM.publisher}, ${dokumenKurikulumBM.edition}). The patterns, letter shapes, sentences and descriptions are Zalea Studio’s own, not official quotations.`)} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Bilangan poster, bintang terbaik, huruf yang ditekap dan kiraan ayat disimpan dalam pelayar pada peranti ini sahaja. Lukisan anak tidak disimpan atau dihantar. Tiada akaun dan tiada iklan pada halaman ini.', 'The number of posters, best stars, letters traced and sentence counts are kept in this browser on this device only. Your child’s drawing is not saved or sent anywhere. No account and no ads on this page.')} /></p></Fold>
    </GoodToKnow>

    <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
      <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi('Studio Poster bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Pilih aktiviti mengikut kesediaan murid, bukan umur semata-mata.', 'Poster Studio is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Stars are game rewards, not an official mastery level (Tahap Penguasaan). Choose activities by how ready the child is, not by age alone.')} /></p>
    </footer>
  </CurriculumShell>;
}
