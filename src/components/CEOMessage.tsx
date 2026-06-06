import React, { useState, useEffect, useRef } from 'react';
import { Quote, Play, Square, Sparkles, Check, FileCheck, Volume2, ShieldAlert } from 'lucide-react';
import FadeIn from './FadeIn';

export default function CEOMessage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [sigStatus, setSigStatus] = useState<'idle' | 'verifying' | 'verified'>('idle');
  const [hashProgress, setHashProgress] = useState('');
  const [utterance, setUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  const ceoName = "Marcus Vance";
  const ceoTitle = "President & Chief Executive Officer";
  const messageText = "The future remains unwritten, belonging entirely to the architectures that navigate complexity with absolute speed and sovereign clarity. At ELLE, we do not merely participate in the next technological era—we engineer the high-performance physical and digital infrastructure pipelines that sustain it. Our commitment is unyielding: to couple high-conviction venture capital with pristine cryptographic defense, creating an ecosystem where intelligence and innovation flow without friction.";

  // Initialize Speech Synthesis Utterance
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const u = new SpeechSynthesisUtterance(messageText);
      
      // Attempt to pick a polished, crisp English male/female voice if available
      const voices = window.speechSynthesis.getVoices();
      const defaultVoice = voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('natural')) ||
                            voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('google')) ||
                            voices.find(v => v.lang.startsWith('en'));
      if (defaultVoice) {
        u.voice = defaultVoice;
      }
      u.rate = 1.0;
      u.pitch = 0.95;

      u.onend = () => {
        setIsPlaying(false);
      };
      u.onerror = () => {
        setIsPlaying(false);
      };

      setUtterance(u);
    }
  }, []);

  // Sync state if voices load late
  useEffect(() => {
    const handleVoicesChanged = () => {
      if (typeof window !== 'undefined' && window.speechSynthesis && !utterance) {
        const u = new SpeechSynthesisUtterance(messageText);
        const voices = window.speechSynthesis.getVoices();
        const defaultVoice = voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('natural')) ||
                              voices.find(v => v.lang.startsWith('en'));
        if (defaultVoice) u.voice = defaultVoice;
        setUtterance(u);
      }
    };
    window.speechSynthesis?.addEventListener('voiceschanged', handleVoicesChanged);
    return () => window.speechSynthesis?.removeEventListener('voiceschanged', handleVoicesChanged);
  }, [utterance]);

  // Audio wave visualizer animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const amp = isPlaying ? 24 : 3; // larger amplitude when speaking

      ctx.beginPath();
      ctx.strokeStyle = isPlaying ? 'rgba(255, 255, 255, 0.7)' : 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1.5;

      for (let x = 0; x < canvas.width; x++) {
        // Multi-sine modulation for smooth liquid organic waves
        const y = canvas.height / 2 +
          Math.sin(x * 0.02 + phase) * amp * 0.6 * Math.sin(x * 0.005 + phase * 0.4) +
          Math.cos(x * 0.012 - phase * 0.8) * amp * 0.4;
        
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += isPlaying ? 0.08 : 0.015;
      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying]);

  // Play / Pause Speech Briefing
  const toggleSpeech = () => {
    if (!window.speechSynthesis) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      window.speechSynthesis.cancel(); // Stop anything current
      if (utterance) {
        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
      }
    }
  };

  // Cryptographic simulated identity validator
  const handleVerifySignature = () => {
    if (sigStatus !== 'idle') return;
    setSigStatus('verifying');

    let count = 0;
    const interval = setInterval(() => {
      const hexChars = '0123456789abcdefABCDEF';
      let simulatedHash = 'SHA256::';
      for (let i = 0; i < 32; i++) {
        simulatedHash += hexChars[Math.floor(Math.random() * hexChars.length)];
      }
      setHashProgress(simulatedHash);
      count++;

      if (count > 20) {
        clearInterval(interval);
        setSigStatus('verified');
        setHashProgress('BLOCK SECURED // MARCUS_VANCE_ID::0x9FF7B7...81E');
      }
    }, 80);
  };

  return (
    <div id="ceo-message-container" className="pt-20 md:pt-28 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pointer-events-auto">
      <FadeIn trigger="scroll" direction="up" delayMs={100}>
        <div className="liquid-glass border border-white/10 rounded-3xl p-8 md:p-12 lg:p-16 relative overflow-hidden group">
          
          {/* Subtle Grid Scanning Effect */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.03),transparent)] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start relative z-10">
            
            {/* Visual Column / Author Metadata Card */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Mono Label */}
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-400 tracking-widest uppercase">
                <Sparkles size={11} className="text-yellow-400 animate-pulse" />
                <span>Executive Counsel Address</span>
              </div>

              {/* Portrait / Emblem Placeholder Frame */}
              <div className="aspect-[4/5] max-w-[280px] w-full rounded-2xl bg-gradient-to-tr from-stone-950 to-neutral-900 border border-white/10 flex flex-col justify-between p-6 relative group/emblem overflow-hidden shadow-2xl">
                
                {/* Floating holographic dots */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_95%,rgba(255,255,255,0.05)_5%)] bg-[size:100%_12px] opacity-20" />
                
                {/* Clean typographic CEO Monogram */}
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl font-medium tracking-wide text-white group-hover/emblem:bg-white group-hover/emblem:text-black transition-all duration-500 shadow-xl select-none">
                  MV
                </div>

                <div className="space-y-1 relative z-10">
                  <h4 className="text-lg font-medium text-white tracking-tight">{ceoName}</h4>
                  <p className="text-xs text-gray-400 font-light">{ceoTitle}</p>
                </div>

                {/* Micro cryptographic address indicator in border */}
                <div className="absolute top-4 right-4 font-mono text-[9px] text-gray-500 tracking-normal">
                  ID//01-ELLE
                </div>
              </div>

              {/* Audio visualizer block */}
              <div className="border border-white/5 bg-black/30 rounded-xl p-4 flex flex-col gap-3 max-w-[280px]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-[10px] font-mono tracking-wider text-gray-300 uppercase">Briefing Audio</span>
                  </div>
                  {isPlaying && (
                    <span className="text-[9px] font-mono text-emerald-400 tracking-widest animate-pulse">LIVE SYNTH</span>
                  )}
                </div>

                {/* Wave Canvas */}
                <canvas 
                  ref={canvasRef} 
                  width={220} 
                  height={40} 
                  className="w-full h-10 bg-black/50 border border-white/5 rounded-md"
                />

                {/* Synthesis Control Button */}
                <button
                  onClick={toggleSpeech}
                  className={`w-full py-2 rounded-lg font-mono text-[10px] font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                    isPlaying 
                      ? 'bg-red-600/20 border border-red-500 text-red-100 hover:bg-red-600/30' 
                      : 'bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Square size={10} className="fill-current" />
                      <span>Stop Briefing</span>
                    </>
                  ) : (
                    <>
                      <Play size={10} className="fill-current" />
                      <span>Synthesize Update</span>
                    </>
                  )}
                </button>
              </div>

            </div>

            {/* Inspiring Statement Message Column */}
            <div className="lg:col-span-8 flex flex-col justify-between h-full lg:min-h-[460px]">
              
              {/* Quote details */}
              <div className="space-y-6 md:space-y-8">
                
                {/* Quote Icon Accent */}
                <div className="inline-flex p-3 bg-white/5 border border-white/10 rounded-xl text-gray-400">
                  <Quote size={28} className="rotate-180 opacity-60" />
                </div>

                {/* Main Quote Statement with pristine editorial font sizing */}
                <blockquote className="text-xl md:text-2xl lg:text-3xl font-light text-gray-100 leading-snug md:leading-relaxed lg:leading-relaxed select-text tracking-tight max-w-4xl">
                  "{messageText}"
                </blockquote>

                {/* Sign-off Signature Accent */}
                <div className="pt-2">
                  <div className="text-xs font-semibold text-white/50 tracking-widest uppercase font-mono">
                    Official Executive Directive
                  </div>
                  <div className="text-xl font-normal text-white tracking-widest mt-1 italic font-serif opacity-80">
                    {ceoName}
                  </div>
                </div>

              </div>

              {/* Identity Protection / Crypto Check Footer Box */}
              <div className="pt-8 md:pt-14 mt-6 border-t border-white/10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-wider">
                      Executive Identity Status
                    </span>
                    <p className="text-xs text-gray-300 font-light flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${sigStatus === 'verified' ? 'bg-emerald-500' : sigStatus === 'verifying' ? 'bg-amber-400' : 'bg-gray-500'} animate-pulse`} />
                      {sigStatus === 'verified' 
                        ? 'Certified digital key verified securely on blockchain ledger.' 
                        : sigStatus === 'verifying' 
                        ? 'Hashing executive transaction certificates...' 
                        : 'Authenticity not yet checked. Execute cryptographic checksum verification below.'}
                    </p>
                    {hashProgress && (
                      <code className="text-[9px] font-mono bg-black/60 border border-white/5 text-gray-400 px-2 py-1 rounded block mt-1 tracking-wider">
                        {hashProgress}
                      </code>
                    )}
                  </div>

                  <button
                    onClick={handleVerifySignature}
                    disabled={sigStatus !== 'idle'}
                    className={`px-4 py-2 border rounded-lg text-xs font-mono font-medium tracking-wider flex items-center gap-2 transition-all cursor-pointer select-none shrink-0 ${
                      sigStatus === 'verified'
                        ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
                        : sigStatus === 'verifying'
                        ? 'bg-amber-950/20 border-amber-500/30 text-amber-400 cursor-wait'
                        : 'bg-white/5 border-white/15 text-white hover:border-white hover:bg-white hover:text-black'
                    }`}
                  >
                    {sigStatus === 'verified' ? (
                      <>
                        <Check size={14} className="text-emerald-400" />
                        <span>Directive Authenticating [100%]</span>
                      </>
                    ) : sigStatus === 'verifying' ? (
                      <>
                        <span className="w-3 h-3 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
                        <span>Verifying Ledger...</span>
                      </>
                    ) : (
                      <>
                        <FileCheck size={14} />
                        <span>Verify Signature</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      </FadeIn>
    </div>
  );
}
