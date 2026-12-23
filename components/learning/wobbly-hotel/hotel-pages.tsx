import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { enName } from '@/lib/learning/names';
import { breakfastRoomPath, breakfastSegments, deskSegments, dokumenInggeris, frontDeskPath, hotelPath, openRooms, rooms, roomServicePath, serviceSegments } from '@/lib/learning/wobbly-hotel';
import { laluanPath } from '@/lib/learning/laluan';
import { bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { HotelMap, HotelParentCorner } from './hotel-map';
import { BreakfastRoomGame } from './breakfast-room-game';
import { FrontDeskGame } from './front-desk-game';
import { RoomServiceGame } from './room-service-game';

const crumb = { path: hotelPath, title: bi('Bahasa Inggeris', 'English') };
const docRef = `${dokumenInggeris.title} (${dokumenInggeris.publisher}, ${dokumenInggeris.edition})`;
const disclaimer = (name: string) => <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
  <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi(`${name} bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Kod Standard Pembelajaran dirujuk kepada ${docRef}; aktiviti, watak dan gambar ialah hasil Zalea Studio sendiri. Kunci dan bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi.`, `${enName(name)} is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Learning-standard codes refer to the ${docRef}; the activities, characters and pictures are Zalea Studio’s own. Keys and stars are game rewards, not an official mastery level (Tahap Penguasaan).`)} /></p>
</footer>;
const parentCorner = <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="wh-parent">
  <h2 id="wh-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
  <div className="mt-6"><HotelParentCorner /></div>
</section>;
const dataFold = <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Kunci, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan pada halaman ini.', 'Keys, best stars and answer counts are kept in this browser on this device only. No account and no ads on this page.')} /></p></Fold>;

const spText: Record<string, { ms: string; en: string }> = {
  '1.2.1': { ms: 'Mengenal perkataan dan nombor yang sudah biasa didengar.', en: 'Recognising familiar words and numbers.' },
  '1.3.1': { ms: 'Meneka maksud perkataan dengan bantuan gambar.', en: 'Working out a word with the help of a picture.' },
  '1.2.2': { ms: 'Memahami arahan yang pendek dan mudah.', en: 'Understanding short, simple instructions.' },
  '2.2.1': { ms: 'Memberi salam, berterima kasih, meminta maaf dan mengucapkan selamat tinggal.', en: 'Greeting, thanking, saying sorry and saying goodbye.' },
  '2.1.1': { ms: 'Bercerita tentang diri dengan ayat pendek.', en: 'Talking about yourself in short phrases.' },
  '2.2.2': { ms: 'Bertanya dan menjawab soalan mudah tentang diri dan rutin harian.', en: 'Asking and answering simple questions about yourself and your day.' },
  '2.4.1': { ms: 'Memberitahu dengan sopan apabila tidak faham.', en: 'Saying politely that you don’t understand.' },
  '3.1.2': { ms: 'Mengenal huruf di awal, tengah dan akhir perkataan.', en: 'Recognising the letters at the start, middle and end of a word.' },
  '3.1.3': { ms: 'Menggabungkan bunyi menjadi perkataan, contohnya j-a-m dan p-l-u-m.', en: 'Blending sounds into words such as j-a-m and p-l-u-m.' },
  '3.1.4': { ms: 'Mencerakinkan perkataan kepada bunyinya.', en: 'Splitting a word into its sounds.' },
  '3.3.1': { ms: 'Memahami perkataan dengan bantuan gambar.', en: 'Working out a word with the help of a picture.' },
  '3.2.1': { ms: 'Mencari masa dan harga pada menu.', en: 'Finding a time and a price on a menu.' },
  '3.2.2': { ms: 'Memahami menu ringkas yang bergambar.', en: 'Understanding a simple menu with pictures.' },
  '1.2.3': { ms: 'Memahami soalan dan pernyataan yang sangat mudah.', en: 'Understanding very simple questions and statements.' },
};

/** Bahasa Inggeris Tahun 1: the Wobbly Hotel world. */
export function HotelPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'The Wobbly Hotel: Bahasa Inggeris Tahun 1', url: SITE_URL + hotelPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', teaches: rooms.map((r) => r.skill.en), hasPart: openRooms.map((r) => ({ '@type': 'LearningResource', name: r.name, url: SITE_URL + r.route })) };
  return <CurriculumShell path={hotelPath} title="The Wobbly Hotel" extraCrumbs={[crumb]} description={bi('Bahasa Inggeris Tahun 1. Tolong Tuppy melayan tetamu hotel.', 'English for Year 1. Help Tuppy look after the hotel guests.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={laluanPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('Kembali ke peta kereta api', 'Back to the train map')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="The Wobbly Hotel"><HotelMap /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apakah enam bilik ini?', 'What are the six rooms?')} />}><p><T t={bi('Empat bilik untuk mendengar, bertutur, membaca dan menulis, serta dua bilik untuk seni bahasa dan tatabahasa, mengikut susunan dokumen kurikulum. Room Service, Front Desk dan Breakfast Room sudah dibuka; bilik lain sedang dibina.', 'Four rooms for listening, speaking, reading and writing, and two for language arts and grammar, as the curriculum document sets them out. Room Service, Front Desk and Breakfast Room are open; the other rooms are being built.')} /></p></Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('The Wobbly Hotel')}
  </CurriculumShell>;
}

/** The hotel's first room: Room Service (1.0 Listening Skill). */
export function RoomServicePage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Room Service', url: SITE_URL + roomServicePath, inLanguage: 'en', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'English listening: familiar words, numbers, simple instructions and questions' };
  return <CurriculumShell path={roomServicePath} title="Room Service" extraCrumbs={[crumb, { path: roomServicePath, title: 'Room Service' }]} description={bi('Dengar permintaan tetamu dalam bahasa Inggeris, kemudian tekan gambar yang betul.', 'Listen to what each guest asks for, then tap the right picture.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Room Service"><RoomServiceGame /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Satu syif ada tiga tetamu dan sembilan permintaan. Tekan Listen untuk dengar semula seberapa kerap yang perlu. Jika salah, anak dengar dan cuba lagi.', 'One shift has three guests and nine requests. Press Listen to hear a request again as often as needed. After a wrong answer, your child listens and tries again.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{serviceSegments.flatMap((s) => s.standards).map((code) => <li key={code}><b>{code}</b> <T t={bi(spText[code].ms, spText[code].en)} /></li>)}</ul></Fold>
      <Fold title={<T t={bi('Suara siapa ini?', 'Whose voice is it?')} />}><p><T t={bi('Suara dijana oleh komputer dengan model Chatterbox (lesen MIT), bukan rakaman orang sebenar.', 'The voice is computer-generated with the Chatterbox model (MIT licence), not a recording of a real person.')} /></p></Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Room Service')}
  </CurriculumShell>;
}

/** Breakfast Room (3.0 Reading Skill). */
export function BreakfastRoomPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Breakfast Room', url: SITE_URL + breakfastRoomPath, inLanguage: 'en', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'English reading: spelling short words, reading an order and finding times and prices on a menu' };
  return <CurriculumShell path={breakfastRoomPath} title="Breakfast Room" extraCrumbs={[crumb, { path: breakfastRoomPath, title: 'Breakfast Room' }]} description={bi('Bina perkataan, baca pesanan tetamu dan cari harga pada menu.', 'Build words, read the guests’ orders and find prices on the menu.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Breakfast Room"><BreakfastRoomGame /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Satu pagi ada tiga bahagian: empat perkataan daripada roti bakar huruf, tiga pesanan tetamu dan empat soalan tentang menu. Minta anak sebut bunyi setiap huruf dengan kuat semasa membina perkataan.', 'One morning has three parts: four words made from letter toast, three guests’ orders and four questions about the menu. Ask your child to say each letter’s sound out loud while building a word.')} /></p></Fold>
      <Fold title={<T t={bi('Bila suara boleh didengar?', 'When can my child hear the words?')} />}><p><T t={bi('Selepas mencuba. Perkataan dan pesanan dibaca kuat selepas anak menjawab, supaya anak membaca dahulu. Soalan menu boleh didengar bila-bila masa.', 'After trying. Words and orders are read aloud once your child has had a go, so that they read first. Menu questions can be heard at any time.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{breakfastSegments.flatMap((s) => s.standards).map((code) => <li key={code}><b>{code}</b> <T t={bi(spText[code].ms, spText[code].en)} /></li>)}</ul></Fold>
      <Fold title={<T t={bi('Suara siapa ini?', 'Whose voice is it?')} />}><p><T t={bi('Suara dijana oleh komputer dengan model Chatterbox (lesen MIT), bukan rakaman orang sebenar.', 'The voice is computer-generated with the Chatterbox model (MIT licence), not a recording of a real person.')} /></p></Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Breakfast Room')}
  </CurriculumShell>;
}

/** Front Desk (2.0 Speaking Skill). */
export function FrontDeskPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Front Desk', url: SITE_URL + frontDeskPath, inLanguage: 'en', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'English speaking: greetings, polite words, talking about yourself and asking simple questions' };
  return <CurriculumShell path={frontDeskPath} title="Front Desk" extraCrumbs={[crumb, { path: frontDeskPath, title: 'Front Desk' }]} description={bi('Pilih ayat yang sesuai untuk tetamu, kemudian sebut dengan kuat.', 'Pick the right thing to say to each guest, then say it out loud.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Front Desk"><FrontDeskGame /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Anak dengar tetamu, pilih jawapan, kemudian sebut ayat itu dengan kuat. Tekan pembesar suara merah untuk dengar setiap pilihan. Ada sebelas perbualan pendek.', 'Your child listens to the guest, picks a reply, then says it out loud. Press a red speaker to hear each choice. There are eleven short talks.')} /></p></Fold>
      <Fold title={<T t={bi('Adakah halaman ini mendengar anak saya?', 'Does this page listen to my child?')} />}><p><T t={bi('Tidak. Mikrofon tidak digunakan dan tiada suara dirakam. Halaman ini tidak boleh menyemak sebutan, jadi duduklah bersama dan dengar anak bercakap. Bintang adalah untuk pilihan jawapan sahaja.', 'No. The microphone is never used and no voice is recorded. The page cannot check pronunciation, so sit together and listen to your child speak. The stars are only for picking the right words.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{deskSegments.flatMap((s) => s.standards).map((code) => <li key={code}><b>{code}</b> <T t={bi(spText[code].ms, spText[code].en)} /></li>)}</ul></Fold>
      <Fold title={<T t={bi('Suara siapa ini?', 'Whose voice is it?')} />}><p><T t={bi('Suara dijana oleh komputer dengan model Chatterbox (lesen MIT), bukan rakaman orang sebenar.', 'The voice is computer-generated with the Chatterbox model (MIT licence), not a recording of a real person.')} /></p></Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Front Desk')}
  </CurriculumShell>;
}
