import Link from 'next/link';
import { bi } from '@/lib/learning/lang';
import { laluanPath } from '@/lib/learning/laluan';
import { misiPath } from '@/lib/learning/tahun-2';
import { selamPath } from '@/lib/learning/tahun-3';
import { T } from './lang';
import { Rocket } from './tahun-2/planet-art';
import { Submarine } from './tahun-3/sea-art';
import './back-link.css';

const Train = () => <svg viewBox="0 0 80 80" aria-hidden="true"><path d="M26 66L18 77M54 66L62 77" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" /><rect x="14" y="6" width="52" height="60" rx="15" fill="#d8402a" stroke="#1a1a1a" strokeWidth="4" /><rect x="23" y="18" width="34" height="21" rx="6" fill="#bfe6f2" stroke="#1a1a1a" strokeWidth="4" /><circle cx="27" cy="53" r="5.5" fill="#ffd45c" /><circle cx="53" cy="53" r="5.5" fill="#ffd45c" /></svg>;
const hubs = {
  roket: { href: misiPath, text: bi('Kembali ke roket', 'Back to the rocket'), art: <Rocket /> },
  selam: { href: selamPath, text: bi('Kembali ke laut', 'Back to the sea'), art: <Submarine /> },
  laluan: { href: laluanPath, text: bi('Kembali ke Tahun 1', 'Back to Year 1'), art: <Train /> },
};

/** The way back from a subject's world to its year's hub: the rocket for Tahun 2, the sea for Tahun 3, the train map for Tahun 1. */
export function BackLink({ to }: { to: keyof typeof hubs }) {
  const { href, text, art } = hubs[to];
  return <p className="mx-auto max-w-5xl px-4 pb-4 pt-6 sm:px-6"><Link href={href} className={`back-link back-${to}`}>
    <svg viewBox="0 0 16 16" className="back-arrow" aria-hidden="true"><path d="M10 2.5L4.5 8L10 13.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <span className="back-art">{art}</span><T t={text} />
  </Link></p>;
}
