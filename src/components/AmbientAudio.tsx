import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);

  // Stop sound and release Audio Context on unmount
  useEffect(() => {
    return () => {
      cleanUpAudio();
    };
  }, []);

  const cleanUpAudio = () => {
    try {
      oscillatorsRef.current.forEach(osc => {
        try { osc.stop(); } catch (e) {}
      });
      oscillatorsRef.current = [];

      if (lfoRef.current) {
        try { lfoRef.current.stop(); } catch (e) {}
        lfoRef.current = null;
      }

      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    } catch (err) {
      console.warn('Audio cleanup issue:', err);
    }
  };

  const startSynthesizing = () => {
    try {
      // 1. Create AudioContext (safely handling cross-browser prefixed API)
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // 2. High-performance Master Gain for faded organic envelope transition
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      // Beautiful smooth fade-in envelope
      masterGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2.0);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // 3. Low-pass filter to make it a warm, dark, analog space pad
      const biquadFilter = ctx.createBiquadFilter();
      biquadFilter.type = 'lowpass';
      biquadFilter.frequency.setValueAtTime(260, ctx.currentTime);
      biquadFilter.Q.setValueAtTime(1.2, ctx.currentTime);
      biquadFilter.connect(masterGain);

      // 4. Ambient LFO (Low Frequency Oscillator) to modulate filter sweep over time
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime); // 1 sweep every ~12.5 seconds

      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(120, ctx.currentTime); // Swings filter frequency +/- 120Hz

      lfo.connect(lfoGain);
      lfoGain.connect(biquadFilter.frequency);
      lfo.start();
      lfoRef.current = lfo;

      // 5. Build open ethereal C Maj 9/11 chord using stacked oscillators
      // Notes: C2 (Bass Drone), C3 (Deep Core), G3 (Stable Fifth), D4 (Floating 9th), F#4 (Lydian Color)
      const stack = [65.41, 130.81, 196.00, 293.66, 369.99]; 
      const waveTypes: OscillatorType[] = ['triangle', 'sine', 'sine', 'triangle', 'sine'];

      oscillatorsRef.current = stack.map((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = waveTypes[idx];
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Add subtle detuning for beautiful lush chorus effect
        const detuneValue = (idx - 2) * 4; // -8, -4, 0, 4, 8 cents
        osc.detune.setValueAtTime(detuneValue, ctx.currentTime);

        // Sub-envelope nodes to distribute gain and blend oscillators perfectly
        const subGain = ctx.createGain();
        const baseVolume = idx === 0 ? 0.35 : idx === 1 ? 0.25 : 0.15;
        subGain.gain.setValueAtTime(baseVolume, ctx.currentTime);

        osc.connect(subGain);
        subGain.connect(biquadFilter);
        osc.start();
        return osc;
      });

    } catch (err) {
      console.error('Failed to start ambient audio engine:', err);
    }
  };

  const toggleSound = async () => {
    if (isPlaying) {
      // Fade out volume before closing context
      if (gainNodeRef.current && audioCtxRef.current) {
        const curTime = audioCtxRef.current.currentTime;
        gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, curTime);
        gainNodeRef.current.gain.linearRampToValueAtTime(0, curTime + 0.8);
      }
      setTimeout(() => {
        cleanUpAudio();
      }, 850);
      setIsPlaying(false);
    } else {
      startSynthesizing();
      setIsPlaying(true);
    }
  };

  return (
    <button
      id="global-ambient-audio-toggle"
      onClick={toggleSound}
      title={isPlaying ? "Mute ambient soundtrack" : "Enable ambient soundtrack"}
      className="p-1.5 px-3.5 rounded-lg border border-white/10 hover:border-white/30 hover:bg-white/5 bg-white/2 backdrop-blur-md text-gray-300 hover:text-white transition-all flex items-center gap-2 text-xs font-mono font-medium relative overflow-hidden shrink-0 cursor-pointer group"
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isPlaying ? (
          <Volume2 size={14} className="text-white relative z-10" />
        ) : (
          <VolumeX size={14} className="text-gray-400 relative z-10" />
        )}
      </div>

      <span className="relative z-10 hidden sm:inline select-none">
        {isPlaying ? 'SOUND: ACTIVE' : 'SOUND: OFF'}
      </span>

      {/* Decorative tiny equalizer bar graphics when playing */}
      {isPlaying && (
        <div className="flex gap-0.5 items-end h-3 z-10 ml-0.5">
          <span className="w-[1.5px] bg-white rounded-full animate-pulse" style={{ height: '70%', animationDuration: '0.8s' }} />
          <span className="w-[1.5px] bg-white rounded-full animate-pulse" style={{ height: '100%', animationDuration: '0.5s' }} />
          <span className="w-[1.5px] bg-white rounded-full animate-pulse" style={{ height: '40%', animationDuration: '1.2s' }} />
        </div>
      )}
    </button>
  );
}
