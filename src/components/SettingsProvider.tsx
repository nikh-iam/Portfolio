'use client';

import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { musicTracks } from '@/data/data';
import { defaultThemeId, themes, type ThemeId } from '@/config/theme';

interface SettingsContextValue {
  autoGrid: boolean;
  musicOn: boolean;
  themeId: ThemeId;
  playInterfaceTone: (variant?: 'click' | 'sector' | 'warp') => void;
  toggleAutoGrid: () => void;
  toggleMusic: () => void;
  setThemeId: (themeId: ThemeId) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

const STORAGE_KEY = 'portfolio_settings';
const DEFAULT_MUSIC_VARS = {
  '--music-energy': '0',
  '--music-bass': '0',
  '--music-mid': '0',
  '--music-treble': '0',
};

function getStoredSettings() {
  if (typeof window === 'undefined') return null;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    return JSON.parse(stored) as Partial<{
      autoGrid: boolean;
      musicOn: boolean;
      themeId: ThemeId;
    }>;
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function applyTheme(themeId: ThemeId, autoGrid: boolean) {
  const theme = themes[themeId];
  const root = document.documentElement;

  // Core colors
  root.style.setProperty('--background', theme.background);
  root.style.setProperty('--foreground', theme.foreground);
  root.style.setProperty('--card', theme.card);
  root.style.setProperty('--card-foreground', theme.foreground);
  root.style.setProperty('--muted', theme.input);
  root.style.setProperty('--muted-foreground', theme.muted);
  root.style.setProperty('--border', theme.border);
  root.style.setProperty('--input', theme.input);
  root.style.setProperty('--primary', theme.primary);
  root.style.setProperty('--secondary', theme.secondary);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--ring', theme.primary);
  root.style.setProperty('--grid-color', theme.grid);

  // Typography tokens
  root.style.setProperty('--text-primary', theme.textPrimary || theme.foreground);
  root.style.setProperty('--text-secondary', theme.textSecondary || theme.muted);
  root.style.setProperty('--text-muted', theme.textMuted || theme.muted);

  // Interactive tokens
  root.style.setProperty(
    '--cursor-hover',
    theme.cursorHover ||
      `rgba(${parseInt(theme.primary.slice(1, 3), 16)}, ${parseInt(theme.primary.slice(3, 5), 16)}, ${parseInt(theme.primary.slice(5, 7), 16)}, 0.6)`
  );

  // Glitter effect tokens
  root.style.setProperty('--glitter-primary', theme.glitterPrimary || theme.primary);
  root.style.setProperty('--glitter-secondary', theme.glitterSecondary || theme.accent);

  // Preloader tokens use the same active theme colors as the app.
  root.style.setProperty('--preloader-background', theme.background);
  root.style.setProperty('--preloader-foreground', theme.foreground);
  root.style.setProperty('--preloader-primary', theme.primary);
  root.style.setProperty('--preloader-secondary', theme.accent);

  // Visual effect tokens
  root.style.setProperty('--grid-line', theme.gridLine || theme.grid);
  root.style.setProperty(
    '--card-glow',
    theme.cardGlow ||
      `rgba(${parseInt(theme.primary.slice(1, 3), 16)}, ${parseInt(theme.primary.slice(3, 5), 16)}, ${parseInt(theme.primary.slice(5, 7), 16)}, 0.15)`
  );
  root.style.setProperty(
    '--button-glow',
    theme.buttonGlow ||
      `rgba(${parseInt(theme.primary.slice(1, 3), 16)}, ${parseInt(theme.primary.slice(3, 5), 16)}, ${parseInt(theme.primary.slice(5, 7), 16)}, 0.3)`
  );

  root.dataset.theme = theme.id;
  root.dataset.gridAnimation = autoGrid ? 'on' : 'off';
}

function resetMusicGridVars() {
  const root = document.documentElement;

  Object.entries(DEFAULT_MUSIC_VARS).forEach(([name, value]) => {
    root.style.setProperty(name, value);
  });
  root.dataset.music = 'off';
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [autoGrid, setAutoGrid] = useState(true);
  const [musicOn, setMusicOn] = useState(false);
  const [themeId, setThemeIdState] = useState<ThemeId>(defaultThemeId as ThemeId);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioAnalyserRef = useRef<{
    context: AudioContext;
    analyser: AnalyserNode;
    source: MediaElementAudioSourceNode;
    data: Uint8Array<ArrayBuffer>;
    frame: number;
    smoothEnergy: number;
    smoothBass: number;
    smoothMid: number;
    smoothTreble: number;
  } | null>(null);
  const synthRef = useRef<{
    context: AudioContext;
    oscillator: OscillatorNode;
    gain: GainNode;
    filter: BiquadFilterNode;
  } | null>(null);
  const toneContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    applyTheme(themeId, autoGrid);
  }, [autoGrid, themeId]);

  useEffect(() => {
    const parsed = getStoredSettings();

    if (typeof parsed?.autoGrid === 'boolean') setAutoGrid(parsed.autoGrid);
    if (typeof parsed?.musicOn === 'boolean') setMusicOn(parsed.musicOn);
    if (parsed?.themeId && themes[parsed.themeId]) setThemeIdState(parsed.themeId);
    setSettingsLoaded(true);
  }, []);

  useEffect(() => {
    if (!settingsLoaded) return;

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ autoGrid, musicOn, themeId }));
  }, [autoGrid, musicOn, settingsLoaded, themeId]);

  useEffect(() => {
    const track = musicTracks[0];

    if (track?.src?.startsWith('synth:')) {
      if (musicOn && !synthRef.current) {
        const context = new AudioContext();
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const filter = context.createBiquadFilter();

        oscillator.type = 'sine';
        oscillator.frequency.value = 174;
        filter.type = 'lowpass';
        filter.frequency.value = 780;
        gain.gain.value = 0.025;

        oscillator.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);
        oscillator.start();
        synthRef.current = { context, oscillator, gain, filter };
      }

      if (!musicOn && synthRef.current) {
        const { context, oscillator, gain } = synthRef.current;
        gain.gain.setTargetAtTime(0, context.currentTime, 0.08);
        window.setTimeout(() => {
          oscillator.stop();
          context.close();
        }, 180);
        synthRef.current = null;
        resetMusicGridVars();
      }

      return () => undefined;
    }

    if (!audioRef.current && track?.src) {
      audioRef.current = new Audio(track.src);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.35;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (musicOn) {
      if (!audioAnalyserRef.current) {
        const context = new AudioContext();
        const analyser = context.createAnalyser();
        const source = context.createMediaElementSource(audio);

        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.82;
        source.connect(analyser);
        analyser.connect(context.destination);

        audioAnalyserRef.current = {
          context,
          analyser,
          source,
          data: new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount)),
          frame: 0,
          smoothEnergy: 0,
          smoothBass: 0,
          smoothMid: 0,
          smoothTreble: 0,
        };
      }

      const analyserState = audioAnalyserRef.current;
      document.documentElement.dataset.music = 'on';

      const updateMusicVars = () => {
        if (!audioAnalyserRef.current || audio.paused || document.hidden) return;

        const now = performance.now();
        const minFrameTime = 1000 / 30; // cap to ~30fps
        if ((audioAnalyserRef.current as any).lastTime && now - (audioAnalyserRef.current as any).lastTime < minFrameTime) {
          (audioAnalyserRef.current as any).frame = window.requestAnimationFrame(updateMusicVars);
          return;
        }
        (audioAnalyserRef.current as any).lastTime = now;

        const { analyser, data } = audioAnalyserRef.current;
        analyser.getByteFrequencyData(data);

        const readBand = (start: number, end: number) => {
          let total = 0;
          const safeEnd = Math.min(end, data.length);

          for (let index = start; index < safeEnd; index += 1) total += data[index];

          return total / Math.max(1, safeEnd - start) / 255;
        };

        const bass = readBand(1, 8);
        const mid = readBand(8, 32);
        const treble = readBand(32, data.length);
        const energy = Math.min(1, bass * 0.52 + mid * 0.34 + treble * 0.22);
        const state = audioAnalyserRef.current;
        const root = document.documentElement;

        state.smoothEnergy = state.smoothEnergy * 0.74 + energy * 0.26;
        state.smoothBass = state.smoothBass * 0.72 + bass * 0.28;
        state.smoothMid = state.smoothMid * 0.78 + mid * 0.22;
        state.smoothTreble = state.smoothTreble * 0.8 + treble * 0.2;

        root.style.setProperty('--music-energy', state.smoothEnergy.toFixed(3));
        root.style.setProperty('--music-bass', state.smoothBass.toFixed(3));
        root.style.setProperty('--music-mid', state.smoothMid.toFixed(3));
        root.style.setProperty('--music-treble', state.smoothTreble.toFixed(3));

        state.frame = window.requestAnimationFrame(updateMusicVars);
      };

      analyserState.context.resume();
      audio
        .play()
        .then(() => {
          if (audioAnalyserRef.current) {
            window.cancelAnimationFrame(audioAnalyserRef.current.frame);
            audioAnalyserRef.current.frame = window.requestAnimationFrame(updateMusicVars);
          }
        })
        .catch(() => {
          resetMusicGridVars();
          setMusicOn(false);
        });
    } else {
      audio.pause();
      if (audioAnalyserRef.current) {
        window.cancelAnimationFrame(audioAnalyserRef.current.frame);
      }
      resetMusicGridVars();
    }

    return () => {
      audio.pause();
      if (audioAnalyserRef.current) {
        window.cancelAnimationFrame(audioAnalyserRef.current.frame);
      }
    };
  }, [musicOn]);

  const value = useMemo<SettingsContextValue>(
    () => ({
      autoGrid,
      musicOn,
      themeId,
      playInterfaceTone: (variant = 'click') => {
        if (!musicOn || typeof window === 'undefined') return;

        const AudioContextClass =
          window.AudioContext ||
          (window as typeof window & { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioContextClass) return;

        const context = toneContextRef.current ?? new AudioContextClass();
        toneContextRef.current = context;

        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const filter = context.createBiquadFilter();
        const now = context.currentTime;
        const settings = {
          click: { frequency: 760, duration: 0.055, gain: 0.026 },
          sector: { frequency: 520, duration: 0.09, gain: 0.032 },
          warp: { frequency: 180, duration: 0.18, gain: 0.04 },
        }[variant];

        oscillator.type = variant === 'warp' ? 'sawtooth' : 'sine';
        oscillator.frequency.setValueAtTime(settings.frequency, now);
        if (variant === 'warp') {
          oscillator.frequency.exponentialRampToValueAtTime(980, now + settings.duration);
        }
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1200, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(settings.gain, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + settings.duration);

        oscillator.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);
        oscillator.start(now);
        oscillator.stop(now + settings.duration + 0.02);
      },
      toggleAutoGrid: () => setAutoGrid((current) => !current),
      toggleMusic: () => setMusicOn((current) => !current),
      setThemeId: setThemeIdState,
    }),
    [autoGrid, musicOn, themeId]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function usePortfolioSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('usePortfolioSettings must be used inside SettingsProvider');
  }
  return context;
}
