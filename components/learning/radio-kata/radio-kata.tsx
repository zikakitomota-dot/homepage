'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { named } from '@/lib/learning/names';
import { CURRICULUM_EVENT, readCurriculumProgress, type CurriculumProgress } from '@/lib/learning/progress';
import { openRadioRooms, radioRooms, type RadioRoom } from '@/lib/learning/radio-kata';
import { bi } from '@/lib/learning/lang';
import { T, useLang } from '../lang';
import { useBeritaProgress } from './bilik-berita-progress';
import type { BeritaProgress } from '@/lib/learning/bilik-berita';
import { posterPath, type PosterProgress } from '@/lib/learning/studio-poster';
import { usePosterProgress } from './studio-poster-progress';
import { konsertPath, type KonsertProgress } from '@/lib/learning/pentas-konsert';
import { useKonsertProgress } from './pentas-konsert-progress';
import './radio-kata.css';

function useCurriculumProgress() {
  const [progress, setProgress] = useState<CurriculumProgress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readCurriculumProgress());
    load();
    window.addEventListener(CURRICULUM_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(CURRICULUM_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}

function sessionsFor(progress: CurriculumProgress | null, room: RadioRoom) {
  return progress && room.activity ? progress.sessions.filter((s) => s.activityId === room.activity!.activityId) : [];
}

type RoomStatus = { title: string; route: string; codes: string; sessions: number; card: { ms: string; en: string }; parent: { ms: string; en: string } } | null;

/** One shape for every open room, whichever progress store it uses. */
function roomStatus(room: RadioRoom, progress: CurriculumProgress | null, berita: BeritaProgress | null, poster: PosterProgress | null, konsert: KonsertProgress | null): RoomStatus {
  if (room.activity) {
    const a = room.activity, done = sessionsFor(progress, room), latest = done.at(-1);
    return { title: a.title, route: a.route, codes: a.learningStandards.map((s) => s.code).join(', '), sessions: done.length,
      card: latest ? { ms: `★ ${done.length} sesi selesai · terkini ${latest.listeningCorrect}/${latest.listeningAttempted} betul`, en: `★ Played ${done.length} ${done.length === 1 ? 'time' : 'times'} · latest ${latest.listeningCorrect}/${latest.listeningAttempted} correct` } : { ms: 'Baharu untuk kamu', en: 'New for you' },
      parent: latest ? { ms: `${done.length} sesi; mendengar terkini ${latest.listeningCorrect}/${latest.listeningAttempted}, bertutur dilatih ${latest.speakingPractised}`, en: `${done.length} ${done.length === 1 ? 'session' : 'sessions'}; latest listening ${latest.listeningCorrect}/${latest.listeningAttempted}, speaking practised ${latest.speakingPractised}` } : { ms: 'Belum dicuba', en: 'Not tried yet' } };
  }
  if (room.game?.route === konsertPath) {
    const g = room.game, n = konsert?.shows ?? 0, best = konsert?.bestStars ?? 0, acted = konsert?.performed ?? 0;
    return { title: g.title, route: g.route, codes: g.codes.join(', '), sessions: n,
      card: n ? { ms: `★ ${n} persembahan · bintang terbaik ${best}`, en: `★ ${n} ${n === 1 ? 'show' : 'shows'} · best ${best} ${best === 1 ? 'star' : 'stars'}` } : { ms: 'Baharu untuk kamu', en: 'New for you' },
      parent: n ? { ms: `${n} persembahan; bintang terbaik ${best}; berlakon ${acted} kali`, en: `${n} ${n === 1 ? 'show' : 'shows'}; best ${best} stars; acted ${acted} ${acted === 1 ? 'time' : 'times'}` } : { ms: 'Belum dicuba', en: 'Not tried yet' } };
  }
  if (room.game?.route === posterPath) {
    const g = room.game, n = poster?.posters ?? 0, best = poster?.bestStars ?? 0;
    return { title: g.title, route: g.route, codes: g.codes.join(', '), sessions: n,
      card: n ? { ms: `★ ${n} poster siap · bintang terbaik ${best}`, en: `★ ${n} ${n === 1 ? 'poster' : 'posters'} · best ${best} ${best === 1 ? 'star' : 'stars'}` } : { ms: 'Baharu untuk kamu', en: 'New for you' },
      parent: n ? { ms: `${n} poster; bintang terbaik ${best}; ${Object.keys(poster!.letters).length} huruf sudah ditekap`, en: `${n} ${n === 1 ? 'poster' : 'posters'}; best ${best} stars; ${Object.keys(poster!.letters).length} letters traced` } : { ms: 'Belum dicuba', en: 'Not tried yet' } };
  }
  if (room.game) {
    const g = room.game, n = berita?.sessions ?? 0;
    return { title: g.title, route: g.route, codes: g.codes.join(', '), sessions: n,
      card: n ? { ms: `★ ${n} siaran selesai · bintang terbaik ${berita!.bestStars}`, en: `★ ${n} ${n === 1 ? 'broadcast' : 'broadcasts'} · best ${berita!.bestStars} ${berita!.bestStars === 1 ? 'star' : 'stars'}` } : { ms: 'Baharu untuk kamu', en: 'New for you' },
      parent: n ? { ms: `${n} siaran; bintang terbaik ${berita!.bestStars}; baca kuat ${berita!.readAloud} kali`, en: `${n} ${n === 1 ? 'broadcast' : 'broadcasts'}; best ${berita!.bestStars} stars; read aloud ${berita!.readAloud} ${berita!.readAloud === 1 ? 'time' : 'times'}` } : { ms: 'Belum dicuba', en: 'Not tried yet' } };
  }
  return null;
}

function Antenna() {
  return <svg className="rk-antenna" viewBox="0 0 200 80" aria-hidden="true">
    <path d="M100 78V20" stroke="#1d2b36" strokeWidth="6" /><path d="M80 78 100 20 120 78" fill="none" stroke="#1d2b36" strokeWidth="4" />
    <circle cx="100" cy="14" r="8" fill="#c2412d" />
    <path className="rk-wave" d="M76 8a34 34 0 0 0 0 20M124 8a34 34 0 0 1 0 20" fill="none" stroke="#c2412d" strokeWidth="3" strokeLinecap="round" />
    <path className="rk-wave rk-wave2" d="M64 0a50 50 0 0 0 0 36M136 0a50 50 0 0 1 0 36" fill="none" stroke="#c2412d" strokeWidth="3" strokeLinecap="round" />
  </svg>;
}

function Dini() {
  return <svg viewBox="0 0 44 44" width="64" height="64" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#a3361a" /><circle cx="22" cy="21" r="11" fill="#e0a57a" /><path d="M10 20c0-11 24-11 24 0-3-4-21-4-24 0z" fill="#2c3338" /><path d="M9 22a13 13 0 0 1 26 0" fill="none" stroke="#1a1a1a" strokeWidth="3" /><rect x="6" y="20" width="6" height="9" rx="3" fill="#1a1a1a" /><rect x="32" y="20" width="6" height="9" rx="3" fill="#1a1a1a" /><circle cx="18" cy="21" r="1.6" fill="#1d2b36" /><circle cx="26" cy="21" r="1.6" fill="#1d2b36" /><path d="M18 26q4 3 8 0" stroke="#1d2b36" strokeWidth="1.6" fill="none" /></svg>;
}

/** The radio station: one room per area of the Bahasa Melayu Tahun 1 curriculum. */
export function RadioKataStation() {
  const progress = useCurriculumProgress();
  const berita = useBeritaProgress();
  const poster = usePosterProgress();
  const konsert = useKonsertProgress();
  const lang = useLang();
  return <div className="rk">
    <div className="rk-dj"><Dini /><p className="rk-say" aria-live="polite"><T t={bi('Hai, saya DJ Dini! Masuk ke bilik yang lampunya menyala dan jom bersiaran.', 'Hi, I’m DJ Dini! Go into a room with its light on and let’s go on air.')} /></p></div>
    <div className="rk-building">
      <Antenna />
      <div className="rk-station">
        <div className="rk-sign"><span className="rk-name"><T t={bi('RADIO KATA · SIARAN KANAK-KANAK', 'WORD RADIO · KIDS’ RADIO')} /></span><span className="rk-count">{lang === 'en' ? `${openRadioRooms} of ${radioRooms.length} rooms open` : `${openRadioRooms} daripada ${radioRooms.length} bilik dibuka`}</span></div>
        <div className="rk-rooms">
          {radioRooms.map((room) => {
            const st = roomStatus(room, progress, berita, poster, konsert);
            if (!st) return <section key={room.id} className="rk-room rk-shut" aria-labelledby={`rk-${room.id}`}>
              <p className="rk-tag"><T t={bi(`BILIK ${room.number}`, `ROOM ${room.number}`)} /> · <T t={room.area} /></p>
              <h2 id={`rk-${room.id}`}><T t={room.name} /></h2>
              <p>{<T t={room.idea} />}</p>
              <p className="rk-soon"><span className="rk-lamp" aria-hidden="true" /><T t={bi('Lampu belum menyala · akan datang', 'Light’s off · coming soon')} /></p>
            </section>;
            return <section key={room.id} className="rk-room rk-open" aria-labelledby={`rk-${room.id}`}>
              <div className="rk-roomtop">
                <p className="rk-tag"><T t={bi(`BILIK ${room.number}`, `ROOM ${room.number}`)} /> · <T t={room.area} /></p>
                <span className="rk-onair"><span className="rk-lamp rk-on" aria-hidden="true" />ON AIR</span>
              </div>
              <h2 id={`rk-${room.id}`}><T t={room.name} /></h2>
              <p>{<T t={room.idea} />}</p>
              <div className="rk-card">
                <h3><T t={named(st.title)} /></h3>
                <p className="rk-sp">{st.codes}</p>
                <p className="rk-status">{!progress || !berita || !poster || !konsert ? '…' : lang === 'en' ? st.card.en : st.card.ms}</p>
                <Link href={st.route} className="rk-go">{st.sessions ? <T t={bi('Main semula', 'Play again')} /> : <T t={bi('Mula', 'Start')} />} <span aria-hidden="true">→</span></Link>
              </div>
            </section>;
          })}
        </div>
      </div>
    </div>
  </div>;
}

/** Parent corner: progress by curriculum area. Same shape on every subject world. */
export function RadioKataParentCorner() {
  const progress = useCurriculumProgress();
  const berita = useBeritaProgress();
  const poster = usePosterProgress();
  const konsert = useKonsertProgress();
  const lang = useLang();
  return <div className="rk rk-parent">
    <table>
      <thead><tr><th scope="col"><T t={bi('Kemahiran', 'Skill area')} /></th><th scope="col"><T t={bi('Aktiviti dan SP', 'Activity and SP codes')} /></th><th scope="col"><T t={bi('Status', 'Status')} /></th></tr></thead>
      <tbody>
        {radioRooms.map((room) => {
          const st = roomStatus(room, progress, berita, poster, konsert);
          return <tr key={room.id}>
            <th scope="row"><T t={room.area} /></th>
            <td>{st ? <><span lang="ms">{st.title}</span> ({st.codes})</> : <T t={bi('Akan datang', 'Coming soon')} />}</td>
            <td>{!st ? '—' : !progress || !berita || !poster || !konsert ? '…' : lang === 'en' ? st.parent.en : st.parent.ms}</td>
          </tr>;
        })}
      </tbody>
    </table>
    <p className="rk-note"><T t={bi('Kemajuan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun, nama atau rakaman suara.', 'Progress is kept in this browser on this device only. No account, name or voice recording.')} /></p>
  </div>;
}
