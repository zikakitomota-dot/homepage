import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { named } from '@/lib/learning/names';
import { acts, konsertPath } from '@/lib/learning/pentas-konsert';
import { dokumenKurikulumBM } from '@/lib/learning/radio-kata';
import { bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { PentasKonsertGame } from './pentas-konsert-game';
import { KonsertParentNote } from './pentas-konsert-progress';

const standards: Record<string, { ms: string; en: string }> = {
  'SP 1.1.2': { ms: 'Mendengar dan mengecam bunyi suku kata melalui lagu kanak-kanak.', en: 'Listening for and recognising syllable sounds through children’s songs.' },
  'SP 3.1.1': { ms: 'Mengecam abjad dan simbol melalui lagu.', en: 'Recognising letters and symbols through songs.' },
  'SP 3.1.2': { ms: 'Membaca suku kata dan perkataan sambil menyanyi, dan melengkapkan lirik.', en: 'Reading syllables and words while singing, and completing the lyrics.' },
  'SP 2.3.2': { ms: 'Bercerita semula cerita bernilai murni berdasarkan gambar yang disusun.', en: 'Retelling a story with good values from pictures put in order.' },
  'SP 3.2.2': { ms: 'Membaca cerita dan memahami maklumat di dalamnya.', en: 'Reading a story and understanding the information in it.' },
  'SP 3.2.3': { ms: 'Memberikan respons yang sopan berdasarkan konteks cerita.', en: 'Giving a polite response that fits the story.' },
  'SP 2.3.3': { ms: 'Berlakon sebagai watak cerita dengan suara dan mimik muka yang sesuai dengan perasaan.', en: 'Acting as a story character, with a voice and face that match the feeling.' },
};

/** Radio Kata room 5: Pentas Konsert (Aspek Seni Bahasa). */
export function PentasKonsertPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Pentas Konsert', url: SITE_URL + konsertPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'Seni bahasa Bahasa Melayu Tahun 1: lagu, cerita dan lakonan' };
  return <CurriculumShell path={konsertPath} title={named('Pentas Konsert')}
    description={bi('Radio Kata, bilik 5 · Seni Bahasa. Satu persembahan tiga babak: nyanyi lagu dan lengkapkan lirik, baca dan susun cerita, kemudian berlakon dengan perasaan.', 'Word Radio, room 5 · Language arts. A three-act show: sing a song and complete the lyrics, read and order a story, then act it out with feeling.')}
    extraCrumbs={[{ path: konsertPath, title: named('Pentas Konsert') }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Pentas Konsert"><PentasKonsertGame /></section>

    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6" aria-labelledby="pk-parent">
      <h2 id="pk-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
      <div className="mt-5"><KonsertParentNote /></div>
    </section>

    <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="pk-skills">
      <h2 id="pk-skills" className="text-3xl font-bold tracking-tight"><T t={bi('Apa yang dilatih', 'What it practises')} /></h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {acts.map((a) => <article key={a.id} className="rounded-2xl bg-card p-5">
          <h3 className="text-xl font-bold"><span lang="ms">{a.name}</span></h3>
          <ul className="mt-3 space-y-2 text-sm leading-6">{a.standards.map((code) => <li key={code}><b>{code}</b> <T t={bi(standards[code].ms, standards[code].en)} /></li>)}</ul>
        </article>)}
      </div>
    </section>

    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Satu persembahan mengambil masa kira-kira sepuluh minit. Babak 1: anak menyanyi bersama melodi sambil suku kata menyala, kemudian melengkapkan lirik. Babak 2: anak membaca cerita bergambar, menyusun gambar mengikut urutan dan menjawab soalan. Babak 3: anak memilih perasaan watak, kemudian berlakon dengan suara dan mimik muka, dan memilih respons yang sopan.', 'One show takes about ten minutes. Act 1: your child sings along to the tune while the syllables light up, then completes the lyrics. Act 2: they read a picture story, put the pictures in order and answer questions. Act 3: they pick the character’s feeling, act the line out with voice and face, and choose a polite reply.')} /></p></Fold>
      <Fold title={<T t={bi('Jadilah penonton', 'Be the audience')} />}><p><T t={bi('Seni bahasa paling bermakna apabila ada penonton. Duduk bersama anak, nyanyi bersama, minta anak menceritakan semula cerita dengan ayat sendiri selepas menyusun gambar, dan bertepuk tangan selepas lakonan. Komputer tidak mendengar atau merakam anak, jadi penilaian lisan ialah tugas anda.', 'Language arts mean most with an audience. Sit with your child, sing along, ask them to retell the story in their own words after ordering the pictures, and clap after the acting. The computer does not listen to or record your child, so judging the spoken part is your job.')} /></p></Fold>
      <Fold title={<T t={bi('Bunyi', 'Sound')} />}><p><T t={bi('Melodi dimainkan oleh pelayar sendiri tanpa muat turun. Jika tiada bunyi, semak suis senyap peranti. Lirik tetap menyala mengikut rentak walaupun tanpa bunyi.', 'The tune is played by the browser itself, with nothing to download. If there is no sound, check the device’s mute switch. The lyrics still light up in time even without sound.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p><T t={bi(`Aspek Seni Bahasa dalam ${dokumenKurikulumBM.title} (${dokumenKurikulumBM.publisher}, ${dokumenKurikulumBM.edition}) merangkumi lagu, cerita dan lakonan kanak-kanak yang berunsur nilai murni, dilaksanakan melalui SP kemahiran mendengar, bertutur dan membaca. Lagu, melodi, cerita dan gambar ialah hasil Zalea Studio sendiri, bukan petikan rasmi.`, `The Language Arts aspect in the ${dokumenKurikulumBM.title} (${dokumenKurikulumBM.publisher}, ${dokumenKurikulumBM.edition}) covers children’s songs, stories and acting with good values, taught through listening, speaking and reading SPs. The songs, tunes, stories and pictures are Zalea Studio’s own, not official quotations.`)} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Bilangan persembahan, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Mikrofon dan kamera tidak digunakan. Tiada akaun dan tiada iklan pada halaman ini.', 'The number of shows, best stars and answer counts are kept in this browser on this device only. The microphone and camera are not used. No account and no ads on this page.')} /></p></Fold>
    </GoodToKnow>

    <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
      <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi('Pentas Konsert bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Pilih aktiviti mengikut kesediaan murid, bukan umur semata-mata.', 'Concert Stage is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Stars are game rewards, not an official mastery level (Tahap Penguasaan). Choose activities by how ready the child is, not by age alone.')} /></p>
    </footer>
  </CurriculumShell>;
}
