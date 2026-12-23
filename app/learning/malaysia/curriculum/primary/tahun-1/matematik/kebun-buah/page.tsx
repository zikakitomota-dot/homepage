import { KebunBuahPage } from '@/components/learning/matematik/matematik-pages';
import { kebunBuahPath } from '@/lib/learning/matematik';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Kebun Buah: Gundal dan Piktograf, Tahun 1 | Zalea Studio', description: 'Permainan Matematik Tahun 1: kira buah dengan gundal, buat piktograf dan baca petunjuk 1 atau 10. Percuma, tanpa akaun.', path: kebunBuahPath });
export default function Page() { return <KebunBuahPage />; }
