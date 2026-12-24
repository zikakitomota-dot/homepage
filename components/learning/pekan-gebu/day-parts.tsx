'use client';

import { useEffect, useRef, useState } from 'react';
import { feelings, type FeelingId } from '@/lib/learning/pekan-gebu';
import { FeelingArt, FluffSvg } from './art';

/** One finished question: right first time or not, and how many wrong turns it took. */
export type Score = (firstTime: boolean, wrong: number) => void;

/** The button to go on; it takes the focus, because the button a child has just used is gone. */
export function Go({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return <button ref={ref} type="button" className="pg-go" onClick={onClick}>{children}</button>;
}
/** The line at the top of each part. New questions take the focus so that they are read out. */
export function Line({ children, focus = true }: { children: React.ReactNode; focus?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (focus) ref.current?.focus({ preventScroll: true }); }, [focus]);
  return <h2 ref={ref} tabIndex={-1} className="pg-line">{children}</h2>;
}

/** Rasa: say how it feels. Every feeling is accepted. */
export function Feel({ line, fluff, next }: { line: string; fluff: number; next: () => void }) {
  const [picked, setPicked] = useState<FeelingId | null>(null);
  return <div className="pg-part">
    <Line>{line}</Line>
    <div className="pg-meet"><FluffSvg fluff={picked ? fluff : fluff - 1} wave={!!picked} mood={picked === 'tenang' ? 'tenang' : 'senang'} className={picked ? 'pg-puff' : undefined} /></div>
    <p className={picked ? 'pg-next' : 'pg-ask'} role="status">{picked ? feelings.find((f) => f.id === picked)!.reply : 'Apa perasaan kamu?'}</p>
    {picked ? <Go onClick={next}>Teruskan</Go> : <div className="pg-choices pg-four">{feelings.map((f) => <button key={f.id} type="button" onClick={() => setPicked(f.id)}><FeelingArt id={f.id} /><span>{f.text}</span></button>)}</div>}
  </div>;
}
