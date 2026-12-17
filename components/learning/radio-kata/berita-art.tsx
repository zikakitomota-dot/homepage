import type { WordId } from '@/lib/learning/bilik-berita';

const ink = '#1d2b36';
const s = { stroke: ink, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

const pictures: Record<WordId, React.ReactNode> = {
  bola: <><circle cx="40" cy="40" r="26" fill="#ffce00" {...s} /><path d="M14 40h52M40 14c-12 14-12 38 0 52M40 14c12 14 12 38 0 52" fill="none" {...s} /></>,
  buku: <><path d="M12 22c10-4 20-4 28 2v38c-8-6-18-6-28-2z" fill="#7cc36b" {...s} /><path d="M68 22c-10-4-20-4-28 2v38c8-6 18-6 28-2z" fill="#a8dba0" {...s} /></>,
  baju: <path d="M28 14l-16 10 6 14 8-4v32h28V34l8 4 6-14-16-10c-2 6-6 9-12 9s-10-3-12-9z" fill="#4aa8d8" {...s} />,
  topi: <><path d="M22 48c0-20 8-30 18-30s18 10 18 30z" fill="#c2412d" {...s} /><path d="M10 50h60c0 6-10 8-30 8s-30-2-30-8z" fill="#e2664f" {...s} /></>,
  roti: <><path d="M12 36c0-12 12-18 28-18s28 6 28 18c0 4-2 6-6 6v18H18V42c-4 0-6-2-6-6z" fill="#e8b46a" {...s} /><path d="M30 30l4 8M42 28l4 8" fill="none" {...s} /></>,
  meja: <><path d="M8 30h64v8H8z" fill="#b5793f" {...s} /><path d="M16 38v28M64 38v28M16 52h48" fill="none" {...s} /></>,
  susu: <><path d="M26 24l6-10h16l6 10v44H26z" fill="#fff" {...s} /><path d="M26 40h28v14H26z" fill="#4aa8d8" {...s} /><path d="M32 14h16" {...s} /></>,
  labu: <><path d="M40 22c-20 0-30 10-30 22s10 22 30 22 30-10 30-22-10-22-30-22z" fill="#f08c2e" {...s} /><path d="M40 22c-8 8-8 36 0 44M40 22c8 8 8 36 0 44M40 22c0-6 2-10 6-12" fill="none" {...s} /></>,
  ikan: <><path d="M12 40c10-14 30-18 44-6l12-10v32l-12-10c-14 12-34 8-44-6z" fill="#4aa8d8" {...s} /><circle cx="26" cy="38" r="3" fill={ink} /></>,
  bulan: <><rect x="6" y="6" width="68" height="68" rx="12" fill="#1d2b36" /><path d="M48 16a24 24 0 1 0 0 48 18 18 0 1 1 0-48z" fill="#ffe27a" stroke="#ffe27a" strokeWidth="2" /></>,
  rumah: <><path d="M12 38L40 14l28 24" fill="none" {...s} /><path d="M18 34v32h44V34" fill="#f6d28b" {...s} /><path d="M34 66V48h12v18" fill="#c2412d" {...s} /><path d="M10 40L40 14l30 26" fill="none" stroke="#c2412d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></>,
  payung: <><path d="M8 40a32 26 0 0 1 64 0c-5-4-11-4-16 0-5-4-11-4-16 0-5-4-11-4-16 0-5-4-11-4-16 0z" fill="#ffce00" {...s} /><path d="M40 14v6M40 40v22c0 6 8 6 8 0" fill="none" {...s} /></>,
};

export function WordPicture({ id, size = 96 }: { id: WordId; size?: number }) {
  return <svg viewBox="0 0 80 80" width={size} height={size} aria-hidden="true">{pictures[id]}</svg>;
}

/** The newsreader's desk microphone, used in the game header. */
export function DeskMic() {
  return <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect x="14" y="4" width="12" height="20" rx="6" fill="#c2412d" stroke={ink} strokeWidth="2.5" /><path d="M9 18a11 11 0 0 0 22 0M20 29v6M13 36h14" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" /></svg>;
}
