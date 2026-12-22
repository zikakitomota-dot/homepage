import { PasarMalamPage } from '@/components/learning/matematik/matematik-pages';
import { pasarMalamPath } from '@/lib/learning/matematik';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Pasar Malam: Wang RM dan Sen, Tahun 1 | Zalea Studio', description: 'Permainan Matematik Tahun 1: kenal dan kira wang, bayar tepat, tukar dan banding ringgit hingga RM10 serta syiling hingga RM1. Percuma.', path: pasarMalamPath });
export default function Page() { return <PasarMalamPage />; }
