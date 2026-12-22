import { useCallback, useEffect, useRef, useState } from 'react';

type Sound = 'idle' | 'playing' | 'heard' | 'error';

/** Plays clips one after another; a new list replaces the one that is playing. */
export function useClips() {
  const player = useRef<HTMLAudioElement | null>(null);
  const turn = useRef(0);
  const [sound, setSound] = useState<Sound>('idle');
  const stop = useCallback(() => {
    turn.current += 1;
    const a = player.current;
    if (a) { a.onended = null; a.onerror = null; a.pause(); }
  }, []);
  const play = useCallback((paths: string[]) => {
    stop();
    const mine = turn.current;
    // One player for the whole game: phones allow sound on it once the child has tapped.
    const a = (player.current ??= new Audio());
    const fail = () => { if (turn.current === mine) setSound('error'); };
    const from = (i: number) => {
      if (turn.current !== mine) return;
      if (i === paths.length) { setSound('heard'); return; }
      a.onended = () => from(i + 1);
      a.onerror = fail;
      a.src = paths[i];
      a.play().catch(fail);
    };
    setSound('playing');
    from(0);
  }, [stop]);
  useEffect(() => stop, [stop]);
  return { sound, play, stop, reset: useCallback(() => setSound('idle'), []) };
}
