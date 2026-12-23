import { PostRoomPage } from '@/components/learning/wobbly-hotel/hotel-pages';
import { postRoomPath } from '@/lib/learning/wobbly-hotel';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Post Room: English Writing for Year 1 (Tahun 1) | Zalea Studio', description: 'Permainan menulis Bahasa Inggeris Tahun 1 (SK): surih huruf, betulkan huruf besar pada nama, eja perkataan dan susun ayat poskad. Percuma.', path: postRoomPath });
export default function Page() { return <PostRoomPage />; }
