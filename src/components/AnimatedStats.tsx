import React, { useState, useEffect, useRef } from 'react';
import { Shield, TrendingUp, Cpu, Globe } from 'lucide-react';

interface StatItemProps {
  label: string;
  targetValue: number;
  prefix?: string;
  suffix?: string;
  duration?: number; // ms
  icon: React.ReactNode;
  description: string;
}

function CounterStat({ label, targetValue, prefix = '', suffix = '', duration = 2000, icon, description }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          if (elementRef.current) {
            observer.unobserve(elementRef.current);
          }
        }
      },
      { threshold: 0.1 }
    );

    const cachedRef = elementRef.current;
    if (cachedRef) {
      observer.observe(cachedRef);
    }

    return () => {
      if (cachedRef) {
        observer.unobserve(cachedRef);
      }
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Quartic out easing function for beautiful decelerating count
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.floor(easeProgress * targetValue);
      setCount(currentVal);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(targetValue);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, targetValue, duration]);

  return (
    <div 
      ref={elementRef}
      className="liquid-glass border border-white/10 p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-white/20 transition-all duration-300 relative group overflow-hidden"
    >
      {/* Absolute faint top-right background glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.02] rounded-full blur-2xl group-hover:bg-white/[0.04] transition-colors" />

      <div>
        {/* Header Icon Frame */}
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center text-white/70 mb-5 group-hover:bg-white group-hover:text-black transition-all duration-300">
          {icon}
        </div>

        {/* Dynamic Number Display */}
        <div className="text-3xl md:text-4xl font-normal text-white tracking-tight mb-2 flex items-baseline">
          <span className="text-white/60 font-light text-2xl mr-0.5">{prefix}</span>
          <span className="font-sans font-medium">{count === targetValue ? targetValue : count}</span>
          <span className="text-white/80 font-semibold text-xl ml-0.5">{suffix}</span>
        </div>

        {/* Labels & Details */}
        <h4 className="text-sm font-semibold text-white/95 uppercase tracking-wider mb-1">
          {label}
        </h4>
        <p className="text-xs text-gray-400 font-light leading-relaxed">
          {description}
        </p>
      </div>

      {/* Decorative interactive animated active line slider */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-white w-0 group-hover:w-full transition-all duration-500 ease-out" />
    </div>
  );
}

export default function AnimatedStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full pointer-events-auto">
      <CounterStat
        label="Venture Portfolio"
        targetValue={18}
        suffix="+"
        icon={<Cpu size={16} />}
        description="High-conviction projects actively built and syndicating capital."
      />
      <CounterStat
        label="Secured Deals"
        targetValue={280}
        prefix="$"
        suffix="M"
        icon={<TrendingUp size={16} />}
        description="Capitalized across pre-seed foundry structures to Series A leads."
      />
      <CounterStat
        label="Global Nodes"
        targetValue={4}
        icon={<Globe size={16} />}
        description="Sovereign coordination centers in Tokyo, SG, Zurich & Palo Alto."
      />
      <CounterStat
        label="Network CONFIDENTIALITY"
        targetValue={99}
        suffix=".9%"
        icon={<Shield size={16} />}
        description="Encrypted quantum-safe transmission protocol tunnels."
      />
    </div>
  );
}
