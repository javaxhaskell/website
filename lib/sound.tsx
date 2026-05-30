"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type SoundType = "hover" | "select" | "travel" | "back" | "coin";

type SoundContextValue = {
  muted: boolean;
  toggleMute: () => void;
  play: (type: SoundType, force?: boolean) => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

const BGM_SRC = "/audio/comet-observatory.mp3";
const BGM_VOLUME = 0.32;

function createTone(
  ctx: AudioContext,
  frequency: number,
  duration: number,
  volume = 0.05,
) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + duration);
}

function playCoinChing(ctx: AudioContext) {
  const notes = [988, 1319];
  notes.forEach((frequency, index) => {
    const start = ctx.currentTime + index * 0.055;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.07, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.09);
  });
}

function playEffect(ctx: AudioContext, type: SoundType) {
  switch (type) {
    case "hover":
      createTone(ctx, 1046, 0.05, 0.03);
      break;
    case "select":
      createTone(ctx, 784, 0.06, 0.04);
      setTimeout(() => createTone(ctx, 1175, 0.08, 0.03), 50);
      break;
    case "coin":
      playCoinChing(ctx);
      break;
    case "travel":
      createTone(ctx, 523, 0.12, 0.04);
      setTimeout(() => createTone(ctx, 880, 0.2, 0.035), 100);
      break;
    case "back":
      createTone(ctx, 659, 0.1, 0.035);
      break;
  }
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMuted] = useState(true);
  const ctxRef = useRef<AudioContext | null>(null);
  const bgmRef = useRef<HTMLAudioElement | null>(null);

  const getContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) ctxRef.current = new AudioContext();
    return ctxRef.current;
  }, []);

  const getBgm = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!bgmRef.current) {
      const audio = new Audio(BGM_SRC);
      audio.loop = true;
      audio.volume = BGM_VOLUME;
      audio.preload = "auto";
      bgmRef.current = audio;
    }
    return bgmRef.current;
  }, []);

  useEffect(() => {
    const bgm = getBgm();
    if (!bgm) return;

    if (muted) {
      bgm.pause();
      return;
    }

    void bgm.play().catch(() => {});
  }, [muted, getBgm]);

  useEffect(() => {
    return () => {
      bgmRef.current?.pause();
    };
  }, []);

  const play = useCallback(
    (type: SoundType, force = false) => {
      if (muted && !force) return;
      const ctx = getContext();
      if (!ctx) return;
      if (ctx.state === "suspended") void ctx.resume();
      playEffect(ctx, type);
    },
    [muted, getContext],
  );

  const toggleMute = useCallback(() => setMuted((m) => !m), []);

  const value = useMemo(() => ({ muted, toggleMute, play }), [muted, toggleMute, play]);

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

const FALLBACK: SoundContextValue = {
  muted: true,
  toggleMute: () => {},
  play: () => {},
};

export function useSound() {
  return useContext(SoundContext) ?? FALLBACK;
}
