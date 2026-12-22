import { FrontDeskPage } from '@/components/learning/wobbly-hotel/hotel-pages';
import { frontDeskPath } from '@/lib/learning/wobbly-hotel';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Front Desk: English Speaking for Year 1 (Tahun 1) | Zalea Studio', description: 'Permainan bertutur Bahasa Inggeris Tahun 1 (SK): sapaan, kata sopan, bercerita tentang diri dan bertanya soalan mudah kepada tetamu hotel. Percuma.', path: frontDeskPath });
export default function Page() { return <FrontDeskPage />; }
