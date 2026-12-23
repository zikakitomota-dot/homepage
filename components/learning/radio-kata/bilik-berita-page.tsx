import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { named } from '@/lib/learning/names';
import { beritaPath, segments } from '@/lib/learning/bilik-berita';
import { dokumenKurikulumBM } from '@/lib/learning/radio-kata';
import { bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { BilikBeritaGame } from './bilik-berita-game';
import { BeritaParentNote } from './bilik-berita-progress';

const standardsEn: Record<string, string> = {
  'SP 3.1.1': 'Recognising letters through language games: matching small and capital letters, including look-alikes such as b, d and p.',
  'SP 3.1.2': 'Reading syllables and words through language games: joining syllables into a word that matches a picture.',
  'SP 3.1.3': 'Reading words, phrases and sentences aloud with correct pronunciation.',
  'SP 3.2.1': 'Reading sentences aloud with suitable intonation, one line at a time, like a newsreader.',
  'SP 3.2.2': 'Understanding information in a short news item.',
  'SP 3.2.3': 'Choosing a polite response that fits the situation in the news.',
};
const standardsMs: Record<string, string> = {
  'SP 3.1.1': 'Mengenal abjad melalui permainan bahasa: memadankan huruf kecil dengan huruf besar, termasuk huruf yang hampir serupa seperti b, d dan p.',
  'SP 3.1.2': 'Membaca suku kata dan perkataan melalui permainan bahasa: menggabungkan suku kata menjadi perkataan yang sepadan dengan gambar.',
  'SP 3.1.3': 'Membaca perkataan, frasa dan ayat dengan kuat dan sebutan yang betul.',
  'SP 3.2.1': 'Membaca ayat dengan kuat dan intonasi yang sesuai, satu baris demi satu baris seperti pembaca berita.',
  'SP 3.2.2': 'Memahami maklumat dalam berita pendek.',
  'SP 3.2.3': 'Memilih respons yang sopan sesuai dengan situasi dalam berita.',
};

/** Radio Kata room 3: Bilik Berita (3.0 Kemahiran Membaca). */
export function BilikBeritaPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Bilik Berita', url: SITE_URL + beritaPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'Kemahiran membaca Bahasa Melayu Tahun 1' };
  return <CurriculumShell path={beritaPath} title={named('Bilik Berita')}
    description={bi('Radio Kata, bilik 3 · Kemahiran Membaca. Jadi pembaca berita: padankan huruf, gabungkan suku kata, kemudian baca berita pendek dengan kuat.', 'Word Radio, room 3 · Reading skills. Be the newsreader: match letters, join syllables, then read a short news item out loud.')}
    extraCrumbs={[{ path: beritaPath, title: named('Bilik Berita') }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Bilik Berita"><BilikBeritaGame /></section>

    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6" aria-labelledby="bb-parent">
      <h2 id="bb-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
      <div className="mt-5"><BeritaParentNote /></div>
    </section>

    <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="bb-segments">
      <h2 id="bb-segments" className="text-3xl font-bold tracking-tight"><T t={bi('Tiga segmen siaran', 'Three news segments')} /></h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {segments.map((s, i) => <article key={s.id} className="rounded-2xl bg-card p-5">
          <p className="text-sm font-semibold text-muted-foreground"><T t={bi(`Segmen ${i + 1}`, `Segment ${i + 1}`)} /></p>
          <h3 className="mt-1 text-xl font-bold"><span lang="ms">{s.name}</span></h3>
          <ul className="mt-3 space-y-2 text-sm leading-6">{s.standards.map((code) => <li key={code}><b>{code}</b> <T t={bi(standardsMs[code], standardsEn[code])} /></li>)}</ul>
        </article>)}
      </div>
    </section>

    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Satu siaran mengambil masa kira-kira tiga hingga lima minit: empat soalan huruf, empat perkataan suku kata, satu berita pendek untuk dibaca dengan kuat, satu soalan kefahaman dan satu respons sopan. Setiap kali main, perkataan dan berita bertukar.', 'One broadcast takes about three to five minutes: four letter questions, four syllable words, one short news item to read aloud, one comprehension question and one polite reply. The words and news change each time.')} /></p><p><T t={bi('Ini aktiviti membaca, jadi tiada audio. Pendamping boleh membacakan arahan untuk murid yang baru belajar membaca, tetapi biarkan murid membaca huruf, suku kata dan berita itu sendiri.', 'This is a reading activity, so there is no audio. A grown-up can read the instructions to a child who is just starting to read, but let the child read the letters, syllables and news themselves.')} /></p></Fold>
      <Fold title={<T t={bi('Bagaimana bacaan kuat dinilai?', 'How is reading aloud checked?')} />}><p><T t={bi('Tidak secara automatik. Tiada mikrofon atau rakaman. Murid menekan “Saya sudah baca dengan kuat”, dan pendamping boleh menanda bahawa mereka mendengar. Dengar sama ada murid membaca setiap perkataan, berhenti pada noktah, dan membaca dengan jelas seperti pembaca berita. Sebutan dan intonasi dinilai oleh pendamping, bukan oleh permainan.', 'Not automatically. There is no microphone or recording. The child presses “Saya sudah baca dengan kuat” (I have read it aloud), and a grown-up can tick that they listened. Listen for whether the child reads every word, pauses at full stops and reads clearly, like a newsreader. Pronunciation and intonation are judged by the grown-up, not by the game.')} /></p></Fold>
      <Fold title={<T t={bi('Kenapa huruf b, d dan p?', 'Why the letters b, d and p?')} />}><p><T t={bi('Huruf yang hampir serupa, seperti b, d, p dan q atau m, n dan w, selalu tertukar pada awal membaca. Pilihan jawapan sengaja menggunakan huruf ini supaya murid melihat bentuk huruf dengan teliti, bukan meneka.', 'Look-alike letters such as b, d, p and q, or m, n and w, are often mixed up when children start reading. The answer choices use them on purpose, so children look closely at the letter shape instead of guessing.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p><T t={bi(`SP dirujuk kepada bidang 3.0 Kemahiran Membaca dalam ${dokumenKurikulumBM.title} (${dokumenKurikulumBM.publisher}, ${dokumenKurikulumBM.edition}). Perkataan, berita dan huraian ialah hasil Zalea Studio sendiri, bukan petikan rasmi. Tema berita menyentuh nilai murni, keselamatan jalan raya dan alam sekitar.`, `The SP codes refer to area 3.0 Reading Skills in the ${dokumenKurikulumBM.title} (${dokumenKurikulumBM.publisher}, ${dokumenKurikulumBM.edition}). The words, news items and descriptions are Zalea Studio’s own, not official quotations. The news themes touch on good values, road safety and the environment.`)} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Bilangan siaran, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun, nama, mikrofon atau rakaman, dan tiada iklan pada halaman ini.', 'The number of broadcasts, best stars and answer counts are kept in this browser on this device only. No account, name, microphone or recording, and no ads on this page.')} /></p></Fold>
    </GoodToKnow>

    <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
      <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi('Bilik Berita bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Pilih aktiviti mengikut kesediaan murid, bukan umur semata-mata.', 'Newsroom is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Stars are game rewards, not an official mastery level (Tahap Penguasaan). Choose activities by how ready the child is, not by age alone.')} /></p>
    </footer>
  </CurriculumShell>;
}
