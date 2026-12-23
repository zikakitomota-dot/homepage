import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { enName } from '@/lib/learning/names';
import { breakfastRoomPath, breakfastSegments, deskSegments, dokumenInggeris, frontDeskPath, hotelPath, lostAndFoundPath, lostSegments, musicRoomPath, musicSegments, postRoomPath, postSegments, rooms, roomServicePath, serviceSegments } from '@/lib/learning/wobbly-hotel';
import { laluanPath } from '@/lib/learning/laluan';
import { bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { HotelMap, HotelParentCorner } from './hotel-map';
import { BreakfastRoomGame } from './breakfast-room-game';
import { FrontDeskGame } from './front-desk-game';
import { LostAndFoundGame } from './lost-and-found-game';
import { MusicRoomGame } from './music-room-game';
import { PostRoomGame } from './post-room-game';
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
  '4.1.2': { ms: 'Membentuk huruf besar dan kecil mengikut arah yang betul (surihan dengan jari sahaja).', en: 'Forming big and small letters in the right direction (finger tracing only).' },
  '4.2.1': { ms: 'Menggunakan huruf besar pada nama orang dan tempat.', en: 'Using capital letters in the names of people and places.' },
  '4.2.2': { ms: 'Mengeja perkataan yang kerap digunakan.', en: 'Spelling common words.' },
  '4.2.3': { ms: 'Menyusun perkataan mudah menjadi mesej pendek.', en: 'Putting simple words together to make a short message.' },
  '4.3.3': { ms: 'Memberi maklumat ringkas tentang diri pada poskad (pilih perkataan, kemudian salin di atas kertas).', en: 'Giving simple facts about yourself on a postcard (choose the words, then copy them on paper).' },
  'Arts 1': { ms: 'Menamakan benda dalam cerita bergambar.', en: 'Naming things in a picture story.' },
  'Arts 2': { ms: 'Memberi reaksi terhadap cerita dengan wajah atau satu perkataan.', en: 'Reacting to a story with a face or one word.' },
  'Arts 3': { ms: 'Menyatakan suka atau tidak suka akan cerita.', en: 'Saying whether you like a story.' },
  'Arts 4': { ms: 'Memberi respons kepada cerita pendek tentang kegiatan harian.', en: 'Responding to a short story about everyday life.' },
  'Arts 5': { ms: 'Membuat gerakan mengikut rap yang mudah.', en: 'Doing the actions to a simple chant.' },
  'Awareness 1': { ms: 'Is dan are dalam ayat penyata.', en: 'Is and are in statements.' },
  'Awareness 6': { ms: 'My, his, her dan their.', en: 'My, his, her and their.' },
  'Awareness 7': { ms: 'In, on dan under.', en: 'In, on and under.' },
  'Awareness 8': { ms: 'Perkataan untuk saiz dan warna.', en: 'Words for sizes and colours.' },
  'Awareness 9': { ms: 'Memilih a atau an.', en: 'Choosing a or an.' },
  'Awareness 11': { ms: 'Menjawab soalan Where.', en: 'Answering questions with Where.' },
  '1.2.3': { ms: 'Memahami soalan dan pernyataan yang sangat mudah.', en: 'Understanding very simple questions and statements.' },
};

/** Bahasa Inggeris Tahun 1: the Wobbly Hotel world. */
export function HotelPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'The Wobbly Hotel: Bahasa Inggeris Tahun 1', url: SITE_URL + hotelPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', teaches: rooms.map((r) => r.skill.en), hasPart: rooms.map((r) => ({ '@type': 'LearningResource', name: r.name, url: SITE_URL + r.route })) };
  return <CurriculumShell path={hotelPath} title="The Wobbly Hotel" extraCrumbs={[crumb]} description={bi('Bahasa Inggeris Tahun 1. Tolong Tuppy melayan tetamu hotel.', 'English for Year 1. Help Tuppy look after the hotel guests.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={laluanPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('Kembali ke peta kereta api', 'Back to the train map')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="The Wobbly Hotel"><HotelMap /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apakah enam bilik ini?', 'What are the six rooms?')} />}><p><T t={bi('Empat bilik untuk mendengar, bertutur, membaca dan menulis, serta dua bilik untuk seni bahasa dan tatabahasa, mengikut susunan dokumen kurikulum. Setiap bilik memberi satu kunci.', 'Four rooms for listening, speaking, reading and writing, and two for language arts and grammar, as the curriculum document sets them out. Each room gives one key.')} /></p></Fold>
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

/** Post Room. */
export function PostRoomPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Post Room', url: SITE_URL + postRoomPath, inLanguage: 'en', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'English writing: tracing letters, capital letters in names, spelling common words and simple messages' };
  return <CurriculumShell path={postRoomPath} title="Post Room" extraCrumbs={[crumb, { path: postRoomPath, title: 'Post Room' }]} description={bi('Surih huruf, betulkan nama pada sampul surat dan buat poskad.', 'Trace letters, fix the names on the envelopes and make a postcard.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Post Room"><PostRoomGame /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Sebelas tugas pendek: surih tiga huruf dengan jari, betulkan dua sampul surat, taip tiga perkataan dan susun dua mesej. Akhir sekali, anak membuat poskad sendiri.', 'Eleven short jobs: trace three letters with a finger, fix two envelopes, type three words and build two messages. Last, your child makes a postcard of their own.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang tidak dinilai?', 'What is not assessed?')} />}><p><T t={bi('Tulisan tangan sebenar. Skrin tidak dapat menilai cara memegang pensel, postur atau kekemasan tulisan (4.1.1 tidak diliputi). Menyurih hanya melatih bentuk dan arah huruf. Poskad terakhir tidak diberi markah.', 'Real handwriting. A screen cannot judge pencil grip, posture or neatness (4.1.1 is not covered). Tracing only practises the shape and direction of a letter. The last postcard is not scored.')} /></p></Fold>
      <Fold title={<T t={bi('Boleh sambung di atas kertas?', 'Can we carry on with paper?')} />}><p><T t={bi('Boleh, dan digalakkan. Minta anak menyalin poskad terakhir dengan pensel dan menulis namanya sendiri. Halaman ini tidak meminta atau menyimpan nama anak.', 'Yes, please do. Ask your child to copy the last postcard with a pencil and add their own name. This page never asks for or keeps your child’s name.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{postSegments.flatMap((s) => s.standards).map((code) => <li key={code}><b>{code}</b> <T t={bi(spText[code].ms, spText[code].en)} /></li>)}</ul></Fold>
      <Fold title={<T t={bi('Suara siapa ini?', 'Whose voice is it?')} />}><p><T t={bi('Suara dijana oleh komputer dengan model Chatterbox (lesen MIT), bukan rakaman orang sebenar.', 'The voice is computer-generated with the Chatterbox model (MIT licence), not a recording of a real person.')} /></p></Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Post Room')}
  </CurriculumShell>;
}

/** Music Room. */
export function MusicRoomPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Music Room', url: SITE_URL + musicRoomPath, inLanguage: 'en', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'English action chants and short picture stories' };
  return <CurriculumShell path={musicRoomPath} title="Music Room" extraCrumbs={[crumb, { path: musicRoomPath, title: 'Music Room' }]} description={bi('Ikut rentak, buat gerakan dan baca cerita bergambar pendek.', 'Follow the beat, do the moves and read a short picture story.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Music Room"><MusicRoomGame /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Cari gerakan bagi setiap baris rap, kemudian bangun dan buat semuanya bersama Tuppy. Selepas itu, baca cerita empat halaman, namakan benda dan susun gambarnya.', 'Find the move for each line of the chant, then stand up and do it all with Tuppy. After that, read a four-page story, name things and put its pictures in order.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang tidak dinilai?', 'What is not assessed?')} />}><p><T t={bi('Gerakan badan, sebutan dan nyanyian. Halaman ini tidak melihat atau mendengar anak, jadi bergeraklah bersama. Soalan sama ada anak suka cerita itu tiada jawapan salah dan jawapannya tidak disimpan.', 'Movement, pronunciation and singing. The page cannot see or hear your child, so join in. There is no wrong answer to whether your child likes the story, and the answer is not kept.')} /></p></Fold>
      <Fold title={<T t={bi('Siapa menulis rap dan cerita ini?', 'Who wrote the chants and stories?')} />}><p><T t={bi('Semuanya ditulis oleh Zalea Studio. Ada dua rap dan dua cerita; main sekali lagi untuk pasangan yang lain.', 'Zalea Studio wrote them all. There are two chants and two stories; play again for the other pair.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{musicSegments.flatMap((s) => s.standards).map((code) => <li key={code}><b>{code}</b> <T t={bi(spText[code].ms, spText[code].en)} /></li>)}</ul><p><T t={bi('Dokumen memberi senarai kandungan bernombor untuk bahagian ini, bukan kod SP. Nombor di sini merujuk kepada senarai itu.', 'For this part the document gives a numbered list of content, not SP codes. The numbers here refer to that list.')} /></p></Fold>
      <Fold title={<T t={bi('Suara siapa ini?', 'Whose voice is it?')} />}><p><T t={bi('Suara dijana oleh komputer dengan model Chatterbox (lesen MIT), bukan rakaman orang sebenar.', 'The voice is computer-generated with the Chatterbox model (MIT licence), not a recording of a real person.')} /></p></Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Music Room')}
  </CurriculumShell>;
}

/** Lost and Found. */
export function LostAndFoundPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Lost and Found', url: SITE_URL + lostAndFoundPath, inLanguage: 'en', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'English grammar: in, on and under; a and an; is and are; sizes and colours; my, his, her and their' };
  return <CurriculumShell path={lostAndFoundPath} title="Lost and Found" extraCrumbs={[crumb, { path: lostAndFoundPath, title: 'Lost and Found' }]} description={bi('Cari barang yang hilang, buat labelnya dan pulangkan kepada pemiliknya.', 'Find the lost things, make their tags and give them back.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Lost and Found"><LostAndFoundGame /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Suluh lampu untuk mencari barang, pusing perkataan pada mesin label, kemudian beri setiap barang kepada pemiliknya. Mesin itu membuat apa sahaja yang tertulis pada label, walaupun lucu.', 'Shine a torch to find things, turn the words on the tag machine, then give each thing to its owner. The machine makes whatever the tag says, however silly.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang tidak dinilai?', 'What is not assessed?')} />}><p><T t={bi('Hanya sebahagian senarai tatabahasa dilatih di sini. Ayat nafi, kata ganti nama objek, bentuk (shapes) serta soalan Who, When, Why dan How tidak diliputi di bilik ini. Our, your dan its juga belum ada.', 'Only part of the grammar list is practised here. Negatives, object pronouns, shapes and questions with Who, When, Why and How are not covered in this room. Nor are our, your and its.')} /></p></Fold>
      <Fold title={<T t={bi('Bagaimana hendak bantu di rumah?', 'How can I help at home?')} />}><p><T t={bi('Sorok sesuatu dan tanya “Where is it?”. Anak menjawab dengan in, on atau under.', 'Hide something and ask “Where is it?”. Your child answers with in, on or under.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{lostSegments.flatMap((s) => s.standards).map((code) => <li key={code}><b>{code}</b> <T t={bi(spText[code].ms, spText[code].en)} /></li>)}</ul><p><T t={bi('Dokumen memberi senarai kandungan bernombor untuk bahagian ini, bukan kod SP. Nombor di sini merujuk kepada senarai itu.', 'For this part the document gives a numbered list of content, not SP codes. The numbers here refer to that list.')} /></p></Fold>
      <Fold title={<T t={bi('Suara siapa ini?', 'Whose voice is it?')} />}><p><T t={bi('Suara dijana oleh komputer dengan model Chatterbox (lesen MIT), bukan rakaman orang sebenar.', 'The voice is computer-generated with the Chatterbox model (MIT licence), not a recording of a real person.')} /></p></Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Lost and Found')}
  </CurriculumShell>;
}
