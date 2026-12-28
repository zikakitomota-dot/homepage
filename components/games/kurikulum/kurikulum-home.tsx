import Link from 'next/link';
import type { CSSProperties } from 'react';
import { BookOpen, Lock, Rocket, TrainFront } from 'lucide-react';
import { inApp } from '@/lib/games-app/app-links';
import { laluanPath, openSubjects } from '@/lib/learning/laluan';
import { misiPath } from '@/lib/learning/tahun-2';
import '@/app/games/play/games-play.css';
import './kurikulum-home.css';

// The Malaysia curriculum's front door inside the Zalea Games app, in the same
// style as the app's home screen. The website keeps its own collection pages.

const worldStyle: Record<string, CSSProperties> = {
  bm: { '--sp-band': '#a3361a', '--sp-cover': '#5c1d0d', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  bi: { '--sp-band': '#1f4f8a', '--sp-cover': '#102c4f', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  mat: { '--sp-band': '#ffce00', '--sp-cover': '#8a6a00', '--sp-ink': '#1a1a1a', '--sp-chip': 'rgba(255,255,255,0.4)' } as CSSProperties,
  adm: { '--sp-band': '#1d7a43', '--sp-cover': '#0b3d20', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  pi: { '--sp-band': '#0f6b5c', '--sp-cover': '#083a32', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  pm: { '--sp-band': '#6b2fb3', '--sp-cover': '#35204f', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  pj: { '--sp-band': '#d9611f', '--sp-cover': '#7a3009', '--sp-ink': '#1a1a1a', '--sp-chip': 'rgba(255,255,255,0.4)' } as CSSProperties,
};

const worldText: Record<string, string> = {
  bm: 'Dengar, sebut dan baca',
  bi: 'Dengar, bertutur dan baca',
  mat: 'Nombor, tambah, tolak dan wang',
  adm: 'Alam, seni dan kesihatan',
  pi: 'Adab, wuduk, kisah dan Jawi',
  pm: 'Diri, keluarga, kawan dan Malaysia',
  pj: 'Bangun, bergerak dan tiru Jojo',
};

const laterYears = [3, 4, 5, 6];

export function KurikulumHome() {
  return (
    <main className="zgp" lang="ms">
      <header className="zgp-hello zgk-hello">
        <div className="zgp-wrap">
          <span className="zgk-logo" aria-hidden="true"><BookOpen className="h-9 w-9" /></span>
          <div>
            <h1>Kurikulum Malaysia</h1>
            <p>Pilih tahun dan mula bermain.</p>
          </div>
        </div>
      </header>

      <div className="zgp-wrap">
        <Link href={inApp(laluanPath)} className="zgk-year">
          <span className="zgk-year-num"><span>Tahun</span>1</span>
          <span className="zgk-year-body">
            <span className="zgk-year-title">Naik kereta api!</span>
            <span className="zgk-year-text">Singgah di setiap stesen subjek dan kumpul cop tiket.</span>
            <span className="zgk-track" aria-hidden="true"><i /><i /><i /><i /><TrainFront className="h-6 w-6" /></span>
          </span>
        </Link>

        <Link href={inApp(misiPath)} className="zgk-year zgk-year-two">
          <span className="zgk-year-num"><span>Tahun</span>2</span>
          <span className="zgk-year-body">
            <span className="zgk-year-title">Naik roket!</span>
            <span className="zgk-year-text">Terbang ke planet subjek. Matematik dan Sains sudah dibuka.</span>
            <span className="zgk-track" aria-hidden="true"><i /><i /><i /><i /><Rocket className="h-6 w-6" /></span>
          </span>
        </Link>

        <h2 className="zgk-heading">Dunia Tahun 1</h2>
        <section aria-label="Dunia Tahun 1" className="zgp-grid zgk-worlds">
          {openSubjects.map((subject) => (
            <Link key={subject.id} href={inApp(subject.world!.route)} className="zgp-tile" style={worldStyle[subject.id]}>
              <span className="zgk-world-subject">{subject.name}</span>
              <span className="zgp-tile-title">{subject.world!.name}</span>
              <span className="zgp-tile-text">{worldText[subject.id]}</span>
            </Link>
          ))}
        </section>

        <h2 className="zgk-heading">Tahun lain</h2>
        <ul className="zgk-later" aria-label="Tahun yang akan datang">
          {laterYears.map((year) => (
            <li key={year} className="zgk-locked">
              <Lock className="h-5 w-5" aria-hidden="true" />
              <span className="zgk-locked-year">Tahun {year}</span>
              <span className="zgk-locked-text">Akan datang</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
