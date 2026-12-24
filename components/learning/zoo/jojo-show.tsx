'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { blend, type Pose, type Way } from '@/lib/learning/bangun-zoo';
import { Jojo } from './art';

/** One count of Jojo's show. `n` is the number on screen; the getting-ready counts have none. */
export type Count = { way: Way; pose: Pose; ms: number; n: number; seated: boolean };

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(q.matches);
    update();
    q.addEventListener('change', update);
    return () => q.removeEventListener('change', update);
  }, []);
  return reduced;
}

/** Runs a list of counts: moves Jojo between poses, and taps a soft wooden beat. Stops itself at the end. */
export function useShow<S extends Count>(reduced: boolean) {
  const [at, setAt] = useState<{ step: S; pose: Pose } | null>(null);
  const [running, setRunning] = useState(false);
  const raf = useRef(0);
  const audio = useRef<AudioContext | null>(null);
  const tick = (strong: boolean) => {
    const ctx = audio.current;
    if (!ctx) return;
    const osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime;
    osc.type = 'triangle'; osc.frequency.setValueAtTime(strong ? 660 : 440, t); osc.frequency.exponentialRampToValueAtTime(strong ? 330 : 220, t + 0.09);
    gain.gain.setValueAtTime(0.25, t); gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    osc.connect(gain).connect(ctx.destination); osc.start(t); osc.stop(t + 0.15);
  };
  const stop = useCallback(() => { cancelAnimationFrame(raf.current); setRunning(false); }, []);
  useEffect(() => () => { cancelAnimationFrame(raf.current); audio.current?.close().catch(() => {}); audio.current = null; }, []);
  const start = (steps: S[], opts: { sound?: () => boolean; onEnd?: () => void } = {}) => {
    cancelAnimationFrame(raf.current);
    if (opts.sound && !audio.current) { try { audio.current = new AudioContext(); } catch { /* no sound here: the numbers still count */ } }
    let i = -1, into = 0, before = 0, from = steps[0].pose;
    setRunning(true);
    const frame = (now: number) => {
      // A hidden tab or a slow frame pauses the count instead of skipping ahead.
      into += before ? Math.min(100, now - before) : 0;
      before = now;
      let turned = false;
      if (i < 0 || into >= steps[i].ms) {
        if (i >= 0) { into -= steps[i].ms; from = steps[i].pose; }
        i += 1; turned = true;
        if (i >= steps.length) { setRunning(false); opts.onEnd?.(); return; }
        if (steps[i].way !== steps[Math.max(0, i - 1)].way) from = steps[i].pose;
        if (opts.sound?.()) tick(steps[i].n === 1);
      }
      const step = steps[i], t = Math.min(1, into / (step.ms * 0.6)), ease = t * t * (3 - 2 * t);
      if (reduced) { if (turned) setAt({ step, pose: step.pose }); } else setAt({ step, pose: blend(from, step.pose, ease) });
      raf.current = requestAnimationFrame(frame);
    };
    raf.current = requestAnimationFrame(frame);
  };
  return { at, running, start, stop };
}

/** Jojo doing one way of a movement: moving, or as four numbered still pictures when the device asks for less motion. */
export function JojoShow({ way, seated, pose, now, reduced, pincer }: { way: Way; seated: boolean; pose?: Pose; now?: number; reduced: boolean; pincer: boolean }) {
  const draw = (p: Pose) => <Jojo pose={p} view={way.view} elbow={way.elbow} stool={seated} pincer={pincer} />;
  if (reduced) return <div className="zg-stills" role="img" aria-label={`Jojo: ${way.cue}`}>{way.poses.map((p, i) => <div key={i} className={now === i + 1 ? 'zg-still zg-now' : 'zg-still'}><svg viewBox="0 0 300 300" aria-hidden="true">{draw(p)}</svg><b aria-hidden="true">{i + 1}</b></div>)}</div>;
  return <svg viewBox="0 0 300 300" className="zg-jojo" role="img" aria-label={`Jojo: ${way.cue}`}>{draw(pose ?? way.poses[0])}</svg>;
}
