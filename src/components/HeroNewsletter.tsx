import React, { useState } from 'react';
import { Mail, ArrowRight, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function HeroNewsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    
    // Simulate high-performance secure cryptographic subscription hash
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <div className="w-full mt-10 max-w-md">
      <div className="liquid-glass border border-white/10 rounded-2xl p-5 md:p-6 relative overflow-hidden group hover:border-white/20 transition-all duration-300">
        
        {/* Decorative background grid flare */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.02),transparent_60%)] pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center">
              <Mail className="w-3.5 h-3.5 text-gray-300" />
            </div>
            <span className="text-xs font-mono text-gray-400 tracking-wider uppercase flex items-center gap-1">
              Connect Briefing Channel
              <Sparkles className="w-2.5 h-2.5 text-yellow-400 animate-pulse" />
            </span>
          </div>

          <p className="text-xs text-gray-300 font-light leading-normal select-text">
            Subscribe to our private architectural log and executive intelligence dispatches.
          </p>

          <form onSubmit={handleSubmit} className="relative flex items-center gap-2 mt-2">
            <div className="relative flex-1">
              <input
                type="email"
                required
                value={email}
                placeholder="Enter secure email address"
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                disabled={status === 'success' || status === 'submitting'}
                className="w-full bg-black/40 border border-white/10 focus:border-white/35 rounded-lg px-3.5 py-2 pl-9 text-xs text-white placeholder-gray-500 font-mono focus:outline-none transition-all tracking-wide disabled:opacity-50"
              />
              <Mail className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            <button
              type="submit"
              disabled={status === 'success' || status === 'submitting'}
              className={`p-2 px-4 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 select-none ${
                status === 'success'
                  ? 'bg-emerald-950/30 border border-emerald-500/40 text-emerald-400 cursor-default'
                  : 'bg-white text-black hover:bg-gray-250 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              <AnimatePresence mode="wait">
                {status === 'submitting' ? (
                  <motion.span
                    key="submitting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1"
                  >
                    <span className="w-3 h-3 rounded-full border-2 border-black border-t-transparent animate-spin inline-block" />
                    <span>Transmitting...</span>
                  </motion.span>
                ) : status === 'success' ? (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>SUBSCRIBED</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1"
                  >
                    <span>Secure</span>
                    <ArrowRight className="w-3 h-3" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </form>

          {status === 'error' && (
            <p className="text-[10px] font-mono text-red-400 tracking-wide animate-pulse">
              ! FAILED: Invalid or incomplete gateway address protocol.
            </p>
          )}

          {status === 'success' && (
            <p className="text-[10px] font-mono text-emerald-400 tracking-wide">
              ✓ ENCRYPTED GATEWAY ONLINE. VIP dispatches routing activated.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
