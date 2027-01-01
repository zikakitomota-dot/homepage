import Link from 'next/link';
import type { CSSProperties } from 'react';
import { BookOpen, Lock, Rocket, TrainFront } from 'lucide-react';
import { inApp } from '@/lib/games-app/app-links';
import { LangSwitch, T } from '@/components/learning/lang';
import { bi, type Bi } from '@/lib/learning/lang';
import { laluanPath, openSubjects } from '@/lib/learning/laluan';
import { misiPath } from '@/lib/learning/tahun-2';
import { selamPath } from '@/lib/learning/tahun-3';
import { Submarine } from '@/components/learning/tahun-3/sea-art';
import '@/app/games/play/games-play.css';
import './kurikulum-home.css';

// The Malaysia curriculum's front door inside the Zalea Games app, in the same
// style as the app's home screen, with the same BM / EN switch as every other
// curriculum page. The website keeps its own collection pages.

const worldStyle: Record<string, CSSProperties> = {
  bm: { '--sp-band': '#a3361a', '--sp-cover': '#5c1d0d', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  bi: { '--sp-band': '#1f4f8a', '--sp-cover': '#102c4f', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  mat: { '--sp-band': '#ffce00', '--sp-cover': '#8a6a00', '--sp-ink': '#1a1a1a', '--sp-chip': 'rgba(255,255,255,0.4)' } as CSSProperties,
  adm: { '--sp-band': '#1d7a43', '--sp-cover': '#0b3d20', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  pi: { '--sp-band': '#0f6b5c', '--sp-cover': '#083a32', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  pm: { '--sp-band': '#6b2fb3', '--sp-cover': '#35204f', '--sp-ink': '#ffffff', '--sp-chip': 'rgba(0,0,0,0.18)' } as CSSProperties,
  pj: { '--sp-band': '#d9611f', '--sp-cover': '#7a3009', '--sp-ink': '#1a1a1a', '--sp-chip': 'rgba(255,255,255,0.4)' } as CSSProperties,
};

const worldText: Record<string, Bi> = {
  bm: bi('Dengar, sebut dan baca', 'Listen, say and read'),
  bi: bi('Dengar, bertutur dan baca', 'Listen, speak and read'),
  mat: bi('Nombor, tambah, tolak dan wang', 'Numbers, adding, taking away and money'),
  adm: bi('Alam, seni dan kesihatan', 'Nature, art and health'),
  pi: bi('Adab, wuduk, kisah dan Jawi', 'Manners, wuduk, stories and Jawi'),
  pm: bi('Diri, keluarga, kawan dan Malaysia', 'Me, family, friends and Malaysia'),
  pj: bi('Bangun, bergerak dan tiru Jojo', 'Get up, move and copy Jojo'),
};

const say = (ms: string, en: string) => <T t={bi(ms, en)} />;
const laterYears = [4, 5, 6];

export function KurikulumHome() {
  return (
    <main className="zgp" lang="ms" data-curriculum-main="">
      <header className="zgp-hello zgk-hello">
        <div className="zgp-wrap">
          <span className="zgk-logo" aria-hidden="true"><BookOpen className="h-9 w-9" /></span>
          <div className="zgk-title">
            <h1>{say('Kurikulum Malaysia', 'Malaysia Curriculum')}</h1>
            <p>{say('Pilih tahun dan mula bermain.', 'Pick a year and start playing.')}</p>
          </div>
          <LangSwitch />
        </div>
      </header>

      <div className="zgp-wrap">
        <Link href={inApp(laluanPath)} className="zgk-year">
          <span className="zgk-year-num"><span>{say('Tahun', 'Year')}</span>1</span>
          <span className="zgk-year-body">
            <span className="zgk-year-title">{say('Naik kereta api!', 'Catch the train!')}</span>
            <span className="zgk-year-text">{say('Singgah di setiap stesen subjek dan kumpul cop tiket.', 'Stop at every subject station and collect ticket stamps.')}</span>
            <span className="zgk-track" aria-hidden="true"><i /><i /><i /><i /><TrainFront className="h-6 w-6" /></span>
          </span>
        </Link>

        <Link href={inApp(misiPath)} className="zgk-year zgk-year-two">
          <span className="zgk-year-num"><span>{say('Tahun', 'Year')}</span>2</span>
          <span className="zgk-year-body">
            <span className="zgk-year-title">{say('Naik roket!', 'Ride the rocket!')}</span>
            <span className="zgk-year-text">{say('Terbang ke planet subjek. Semua tujuh planet sudah dibuka.', 'Fly to the subject planets. All seven are open.')}</span>
            <span className="zgk-track" aria-hidden="true"><i /><i /><i /><i /><Rocket className="h-6 w-6" /></span>
          </span>
        </Link>

        <Link href={inApp(selamPath)} className="zgk-year zgk-year-three">
          <span className="zgk-year-num"><span>{say('Tahun', 'Year')}</span>3</span>
          <span className="zgk-year-body">
            <span className="zgk-year-title">{say('Naik kapal selam!', 'Ride the submarine!')}</span>
            <span className="zgk-year-text">{say('Selam ke dasar laut. Matematik dan Sains sudah dibuka.', 'Dive to the sea bed. Mathematics and Science are open.')}</span>
            <span className="zgk-track" aria-hidden="true"><i /><i /><i /><i /><Submarine /></span>
          </span>
        </Link>

        <h2 id="zgk-worlds" className="zgk-heading">{say('Dunia Tahun 1', 'Year 1 worlds')}</h2>
        <section aria-labelledby="zgk-worlds" className="zgp-grid zgk-worlds">
          {openSubjects.map((subject) => (
            <Link key={subject.id} href={inApp(subject.world!.route)} className="zgp-tile" style={worldStyle[subject.id]}>
              <span className="zgk-world-subject">{say(subject.name, subject.nameEn)}</span>
              <span className="zgp-tile-title">{say(subject.world!.name, subject.world!.nameEn)}</span>
              <span className="zgp-tile-text"><T t={worldText[subject.id]} /></span>
            </Link>
          ))}
        </section>

        <h2 id="zgk-later" className="zgk-heading">{say('Tahun lain', 'Other years')}</h2>
        <ul className="zgk-later" aria-labelledby="zgk-later">
          {laterYears.map((year) => (
            <li key={year} className="zgk-locked">
              <Lock className="h-5 w-5" aria-hidden="true" />
              <span className="zgk-locked-year">{say(`Tahun ${year}`, `Year ${year}`)}</span>
              <span className="zgk-locked-text">{say('Akan datang', 'Coming soon')}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
