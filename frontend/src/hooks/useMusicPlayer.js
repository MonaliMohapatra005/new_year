import { useEffect, useRef, useState, useCallback } from 'react';

const MELODIES = {
  'festive-chimes': [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 783.99],
  'romantic-piano': [440.0, 523.25, 659.25, 587.33, 523.25, 493.88, 440.0, 392.0],
  'starlight-ambient': [329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63, 293.66],
  'celebration-bells': [587.33, 739.99, 880.0, 1174.66, 880.0, 739.99, 659.25, 880.0],
};

export function useMusicPlayer(trackId = 'festive-chimes') {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);
  const stepRef = useRef(0);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const playNote = useCallback((freq) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = trackId === 'romantic-piano' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 1.45);
    } catch {
      // Ignore audio context errors on restricted browsers
    }
  }, [trackId]);

  const start = useCallback(() => {
    if (trackId === 'none') return;
    const notes = MELODIES[trackId] || MELODIES['festive-chimes'];
    if (intervalRef.current) clearInterval(intervalRef.current);

    playNote(notes[stepRef.current % notes.length]);
    stepRef.current += 1;

    intervalRef.current = setInterval(() => {
      playNote(notes[stepRef.current % notes.length]);
      stepRef.current += 1;
    }, 900);

    setIsPlaying(true);
  }, [trackId, playNote]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      stop();
    } else {
      start();
    }
  }, [isPlaying, start, stop]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return { isPlaying, start, stop, toggle };
}

