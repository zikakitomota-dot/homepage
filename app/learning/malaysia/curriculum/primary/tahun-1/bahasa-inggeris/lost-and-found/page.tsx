import { LostAndFoundPage } from '@/components/learning/wobbly-hotel/hotel-pages';
import { lostAndFoundPath } from '@/lib/learning/wobbly-hotel';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Lost and Found: English Grammar for Year 1 (Tahun 1) | Zalea Studio', description: 'Permainan tatabahasa Bahasa Inggeris Tahun 1 (SK): in, on, under, a, an, is, are, my, his, her dan their. Percuma.', path: lostAndFoundPath });
export default function Page() { return <LostAndFoundPage />; }
