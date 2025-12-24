'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface SoundEffects {
    playHover: () => void;
    playClick: () => void;
    playTransition: () => void;
    playSuccess: () => void;
    toggleMute: () => void;
    isMuted: boolean;
}

export function useSoundEffects(): SoundEffects {
    const [isMuted, setIsMuted] = useState(false);
    const audioContextRef = useRef<AudioContext | null>(null);

    // Initialize AudioContext lazily
    const getContext = useCallback(() => {
        if (typeof window === 'undefined') return null;
        if (!audioContextRef.current) {
            const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
            if (AudioCtx) {
                audioContextRef.current = new AudioCtx();
            }
        }
        return audioContextRef.current;
    }, []);

    const playHover = useCallback(() => {
        if (isMuted) return;
        const ctx = getContext();
        if (!ctx) return;

        // High frequency distinct "tick"
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05);

        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

        osc.start();
        osc.stop(ctx.currentTime + 0.05);
    }, [getContext, isMuted]);

    const playClick = useCallback(() => {
        if (isMuted) return;
        const ctx = getContext();
        if (!ctx) return;

        // Satisfying "pop" / "thud"
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.1);

        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

        osc.start();
        osc.stop(ctx.currentTime + 0.1);
    }, [getContext, isMuted]);

    const playTransition = useCallback(() => {
        if (isMuted) return;
        const ctx = getContext();
        if (!ctx) return;

        // Airy "whoosh" using noise buffer (simulated with multiple oscillators for simplicity)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(100, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(400, ctx.currentTime + 0.3);

        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);

        osc.start();
        osc.stop(ctx.currentTime + 0.3);
    }, [getContext, isMuted]);

    const playSuccess = useCallback(() => {
        if (isMuted) return;
        const ctx = getContext();
        if (!ctx) return;

        // Nice major chord arp
        [440, 554.37, 659.25].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);

            const start = ctx.currentTime + i * 0.05;
            osc.frequency.setValueAtTime(freq, start);
            gain.gain.setValueAtTime(0.05, start);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);

            osc.start(start);
            osc.stop(start + 0.3);
        });
    }, [getContext, isMuted]);

    const toggleMute = useCallback(() => {
        setIsMuted(prev => !prev);
    }, []);

    return { playHover, playClick, playTransition, playSuccess, toggleMute, isMuted };
}
