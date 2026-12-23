import { useCallback, useEffect, useRef } from 'react';

/** Short drum taps made in the browser, so they need no recordings. Without Web Audio the games stay silent. */
export function useBeat() {
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => () => { audio.current?.close().catch(() => {}); audio.current = null; }, []);
  return useCallback((pitch = 200) => {
    if (!audio.current) { try { audio.current = new AudioContext(); } catch { return; } }
    const ctx = audio.current, osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime;
    osc.type = 'triangle'; osc.frequency.setValueAtTime(pitch, t); osc.frequency.exponentialRampToValueAtTime(pitch / 2, t + 0.1);
    gain.gain.setValueAtTime(0.22, t); gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(gain).connect(ctx.destination); osc.start(t); osc.stop(t + 0.17);
  }, []);
}
