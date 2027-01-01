'use client';

// Every sound in the Painted Carousel is made here in the browser: no recordings and nothing to download.
// Each call plays straight away, or `at` seconds from now; stop() silences anything still to come.
import { useEffect, useMemo, useRef } from 'react';

export type CarouselSounds = ReturnType<typeof makeSounds>;

function makeSounds() {
  let audio: AudioContext | null = null;
  let out: GainNode | null = null;
  let timers: ReturnType<typeof setTimeout>[] = [];
  const ready = () => {
    try {
      audio ??= new AudioContext();
      if (audio.state === 'suspended') void audio.resume();
      if (!out) { out = audio.createGain(); out.gain.value = 0.9; out.connect(audio.destination); }
      return { audio, out };
    } catch { return null; /* no sound here: every game also shows its sounds */ }
  };
  const tone = (hz: number, at = 0, seconds = 0.9, loud = 0.2, type: OscillatorType = 'sine', endHz = hz) => {
    const now = ready(); if (!now) return;
    const voice = now.audio.createOscillator(), volume = now.audio.createGain(), from = now.audio.currentTime + at;
    voice.type = type; voice.frequency.setValueAtTime(hz, from); if (endHz !== hz) voice.frequency.exponentialRampToValueAtTime(endHz, from + seconds * 0.6);
    volume.gain.setValueAtTime(0.0001, from); volume.gain.linearRampToValueAtTime(loud, from + 0.008); volume.gain.exponentialRampToValueAtTime(0.001, from + seconds);
    voice.connect(volume).connect(now.out); voice.start(from); voice.stop(from + seconds + 0.02);
  };
  return {
    later: (run: () => void, ms: number) => { timers.push(setTimeout(run, ms)); },
    stop: () => { timers.forEach(clearTimeout); timers = []; out?.disconnect(); out = null; },
    close: () => { timers.forEach(clearTimeout); timers = []; void audio?.close().catch(() => undefined); audio = null; out = null; },
    bell: (hz: number, at = 0) => { tone(hz, at, 1.3, 0.2); tone(hz * 2.76, at, 0.45, 0.04); },
    drum: (at = 0) => tone(170, at, 0.34, 0.5, 'sine', 55),
    sticks: (at = 0) => { tone(1150, at, 0.07, 0.22, 'triangle'); tone(1750, at, 0.04, 0.1, 'triangle'); },
    hum: (hz: number, at = 0) => tone(hz, at, 0.42, 0.12, 'triangle'),
    harp: (hz: number, at = 0) => tone(hz, at, 0.55, 0.08),
  };
}

export function useCarouselSounds() {
  const sounds = useMemo(() => makeSounds(), []);
  const kept = useRef(sounds);
  useEffect(() => { const made = kept.current; return () => made.close(); }, []);
  return sounds;
}
