import React, { useRef, useState, useEffect } from 'react';
import { 
  ChevronDown, 
  Sparkles, 
  Shield, 
  MapPin, 
  TrendingUp, 
  Layers, 
  HelpCircle, 
  Mail, 
  ArrowUpRight,
  Hexagon
} from 'lucide-react';
import AnimatedHeading from './components/AnimatedHeading';
import FadeIn from './components/FadeIn';
import FAQAccordion from './components/FAQAccordion';
import ContactForm from './components/ContactForm';
import Testimonials from './components/Testimonials';
import Roadmap from './components/Roadmap';
import MagneticButton from './components/MagneticButton';
import DriftingParticles from './components/DriftingParticles';
import CursorTrail from './components/CursorTrail';
import VoiceController from './components/VoiceController';
import AnimatedStats from './components/AnimatedStats';
import LocationMap from './components/LocationMap';
import CEOMessage from './components/CEOMessage';
import AmbientAudio from './components/AmbientAudio';
import MagneticTiltCard from './components/MagneticTiltCard';
import HeroNewsletter from './components/HeroNewsletter';
import { missionVisionData, faqList } from './data';

export default function App() {
  const [roadmapSectionFilter, setRoadmapSectionFilter] = useState<'All' | 'Investing' | 'Building' | 'Advisory'>('All');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isMouseInWindow, setIsMouseInWindow] = useState(false);
  const [isHoveringCTA, setIsHoveringCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = window.scrollY / totalScroll;
        setScrollProgress(progress * 100);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsMouseInWindow(true);
    };

    const handleMouseLeave = () => {
      setIsMouseInWindow(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
  
  const storyRef = useRef<HTMLDivElement>(null);
  const roadmapSectionRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const ceoRef = useRef<HTMLDivElement>(null);

  const handleScrollClick = () => {
    storyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavClick = (section: 'story' | 'contact' | 'faq' | 'testimonials' | 'investing' | 'building' | 'advisory') => {
    if (section === 'story') {
      storyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'contact') {
      contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'faq') {
      faqRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'testimonials') {
      testimonialsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (['investing', 'building', 'advisory'].includes(section)) {
      // Map category capitalize
      const capitalized = (section.charAt(0).toUpperCase() + section.slice(1)) as any;
      setRoadmapSectionFilter(capitalized);
      setTimeout(() => {
        roadmapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  const handleVoiceCommand = (command: string): string | null => {
    const cleanCmd = command.toLowerCase().trim();
    if (cleanCmd.includes('roadmap') || cleanCmd.includes('road map')) {
      setRoadmapSectionFilter('All');
      setTimeout(() => {
        roadmapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      return 'Scrolling to Roadmap';
    } else if (cleanCmd.includes('contact') || cleanCmd.includes('message') || cleanCmd.includes('write us') || cleanCmd.includes('email')) {
      contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return 'Scrolling to Contact';
    } else if (cleanCmd.includes('ceo') || cleanCmd.includes('president') || cleanCmd.includes('marcus') || cleanCmd.includes('executive') || cleanCmd.includes('address')) {
      ceoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return 'Scrolling to CEO Address';
    } else if (cleanCmd.includes('story') || cleanCmd.includes('about') || cleanCmd.includes('mission') || cleanCmd.includes('vision')) {
      storyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return 'Scrolling to Our Story';
    } else if (cleanCmd.includes('faq') || cleanCmd.includes('question') || cleanCmd.includes('help') || cleanCmd.includes('support')) {
      faqRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return 'Scrolling to FAQ';
    } else if (cleanCmd.includes('testimonial') || cleanCmd.includes('review') || cleanCmd.includes('partner') || cleanCmd.includes('case study')) {
      testimonialsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return 'Scrolling to Testimonials';
    } else if (cleanCmd.includes('map') || cleanCmd.includes('node') || cleanCmd.includes('location') || cleanCmd.includes('global network')) {
      mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return 'Scrolling to Global Node Network';
    } else if (cleanCmd.includes('top') || cleanCmd.includes('header') || cleanCmd.includes('hero') || cleanCmd.includes('home')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return 'Scrolling to Top';
    } else if (cleanCmd.includes('investing')) {
      setRoadmapSectionFilter('Investing');
      setTimeout(() => {
        roadmapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      return 'Filtering Roadmap to Investing';
    } else if (cleanCmd.includes('building')) {
      setRoadmapSectionFilter('Building');
      setTimeout(() => {
        roadmapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      return 'Filtering Roadmap to Building';
    } else if (cleanCmd.includes('advisory')) {
      setRoadmapSectionFilter('Advisory');
      setTimeout(() => {
        roadmapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      return 'Filtering Roadmap to Advisory';
    }
    return null;
  };

  return (
    <div className="relative w-full min-h-screen bg-black text-white flex flex-col font-sans select-none scroll-smooth overflow-x-hidden">
      
      {/* Scroll Progress Bar Indicator */}
      <div 
        id="scroll-progress-indicator"
        className="fixed top-0 left-0 h-[3px] bg-white z-50 transition-all duration-75 ease-out pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Follow-the-mouse subtle radial spotlight glow */}
      {isMouseInWindow && (
        <>
          {/* Base white spotlight glow */}
          <div 
            id="custom-mouse-glow"
            className="fixed inset-0 pointer-events-none z-[1] transition-opacity duration-500 ease-out"
            style={{
              background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.05), transparent 80%)`,
              opacity: isHoveringCTA ? 0 : 1
            }}
          />
          {/* Blue responsive spotlight glow */}
          <div 
            id="custom-mouse-glow-blue"
            className="fixed inset-0 pointer-events-none z-[1] transition-opacity duration-500 ease-out"
            style={{
              background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.1), transparent 80%)`,
              opacity: isHoveringCTA ? 1 : 0
            }}
          />
        </>
      )}

      {/* Interactive trailing sparks of cursor light */}
      <CursorTrail />
      
      {/* 1. FIXED Ambient Video Canvas (stays as backplate behind all scrolling items) */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <video
          className="w-full h-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Ambient background particles drifting gently */}
        <DriftingParticles />
        {/* Subtle, elegant vignette overlay to focus lower text reading and separate scrolling views */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none z-1" />
      </div>

      {/* 2. FOREGROUND FLOATING PAGE OVERLAYS */}
      <div className="relative z-10 w-full flex flex-col">
        
        {/* ================= HERO SECTION ================= */}
        <section className="relative w-full h-screen flex flex-col justify-between">
          
          {/* Navbar wrapper */}
          <header id="navbar-section" className="w-full px-6 md:px-12 lg:px-16 pt-6">
            <nav className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
              {/* Left: Logo */}
              <div className="text-2xl font-semibold tracking-tight cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                ELLE
              </div>

              {/* Center Links */}
              <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                <button 
                  onClick={() => handleNavClick('story')} 
                  className="text-white hover:text-gray-300 transition-colors duration-200 cursor-pointer"
                >
                  Story
                </button>
                <button 
                  onClick={() => handleNavClick('investing')} 
                  className="text-white hover:text-gray-300 transition-colors duration-200 cursor-pointer"
                >
                  Investing
                </button>
                <button 
                  onClick={() => handleNavClick('building')} 
                  className="text-white hover:text-gray-300 transition-colors duration-200 cursor-pointer"
                >
                  Building
                </button>
                <button 
                  onClick={() => handleNavClick('advisory')} 
                  className="text-white hover:text-gray-300 transition-colors duration-200 cursor-pointer"
                >
                  Advisory
                </button>
              </div>

              {/* Right: Sound toggle and CTA buttons */}
              <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
                <AmbientAudio />
                <MagneticButton 
                  onClick={() => handleNavClick('contact')}
                  onMouseEnter={() => setIsHoveringCTA(true)}
                  onMouseLeave={() => setIsHoveringCTA(false)}
                  className="bg-white text-black px-4 sm:px-6 py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-100 transition-colors duration-200 cursor-pointer shrink-0"
                >
                  Start a Chat
                </MagneticButton>
              </div>
            </nav>
          </header>

          {/* Core Content Box (bottom vertical orientation) */}
          <main className="w-full flex-1 flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-24 md:pb-28 lg:pb-24">
            <div className="w-full lg:grid lg:grid-cols-2 lg:items-end gap-8">
              {/* Hero content details */}
              <div className="flex flex-col items-start max-w-2xl">
                <AnimatedHeading
                  text={'Shaping tomorrow\nwith vision and action.'}
                  className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4 text-white leading-[1.1] tracking-[-0.04em]"
                />

                <FadeIn delayMs={800} durationMs={1000} className="w-full">
                  <p className="text-base md:text-lg text-gray-300 mb-5 leading-relaxed max-w-xl">
                    We back visionaries and craft ventures that define what comes next.
                  </p>
                </FadeIn>

                <FadeIn delayMs={1200} durationMs={1000} className="w-full">
                  <div className="flex flex-wrap gap-4">
                    <MagneticButton 
                      onClick={() => handleNavClick('contact')}
                      onMouseEnter={() => setIsHoveringCTA(true)}
                      onMouseLeave={() => setIsHoveringCTA(false)}
                      className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
                    >
                      Start a Chat
                    </MagneticButton>
                    <MagneticButton 
                      onClick={() => handleNavClick('story')}
                      onMouseEnter={() => setIsHoveringCTA(true)}
                      onMouseLeave={() => setIsHoveringCTA(false)}
                      className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
                    >
                      Explore Now
                    </MagneticButton>
                  </div>
                </FadeIn>

                <FadeIn delayMs={1350} durationMs={1000} className="w-full">
                  <HeroNewsletter />
                </FadeIn>
              </div>

              {/* Tag layout bottom-right */}
              <div className="flex items-end justify-start lg:justify-end mt-8 lg:mt-0">
                <FadeIn delayMs={1400} durationMs={1000}>
                  <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl">
                    <span className="text-lg md:text-xl lg:text-2xl font-light tracking-wide whitespace-nowrap">
                      Investing. Building. Advisory.
                    </span>
                  </div>
                </FadeIn>
              </div>
            </div>
          </main>

          {/* Absolute bottom interactive down arrow indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
            <FadeIn delayMs={1600} durationMs={1000}>
              <button 
                onClick={handleScrollClick}
                className="flex flex-col items-center gap-1.5 cursor-pointer group pointer-events-auto transition-opacity duration-300 opacity-60 hover:opacity-100"
                aria-label="Scroll Down"
              >
                <div className="w-[18px] h-7 rounded-full border border-white/30 flex justify-center pt-1.5">
                  <div className="w-1 h-1.5 bg-white rounded-full animate-scroll-wheel"></div>
                </div>
                <ChevronDown size={14} className="text-gray-400 animate-scroll-float group-hover:text-white transition-colors duration-200" />
              </button>
            </FadeIn>
          </div>
        </section>

        {/* ================= PAGE CONTAINER FOR ADDITIONAL SECTIONS ================= */}
        {/* Backing gradient ensures readability of content flowing above video */}
        <div className="w-full bg-gradient-to-b from-black/20 via-black/85 to-black z-10">

          {/* ================= MISSION & VISION SECTION ================= */}
          <section id="story-section" ref={storyRef} className="w-full px-6 md:px-12 lg:px-16 py-20 md:py-28 max-w-7xl mx-auto border-t border-white/5">
            <div className="space-y-12">
              
              {/* Mono section label heading */}
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400 tracking-widest uppercase">
                  <Sparkles size={12} className="text-gray-400" />
                  <span>01 / Core Pillars</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                  {missionVisionData.title}
                </h2>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed font-light mt-4">
                  {missionVisionData.subtitle}
                </p>
              </div>

              {/* Bento cards side-by-side representing Mission & Vision */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
                {missionVisionData.points.map((point, index) => (
                  <FadeIn
                    key={index}
                    trigger="scroll"
                    delayMs={index * 150}
                    direction="up"
                    className="flex flex-col"
                  >
                    <MagneticTiltCard className="h-full w-full">
                      <div className="liquid-glass border border-white/10 p-8 md:p-10 rounded-2xl flex flex-col justify-between hover:border-white/20 transition-all duration-300 group h-full">
                        <div>
                          {/* Interactive subtle icon frame */}
                          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                            {index === 0 ? <Shield size={20} /> : <Layers size={20} />}
                          </div>
                          
                          <h3 className="text-xl md:text-2xl font-semibold text-white tracking-tight mb-4">
                            {point.title}
                          </h3>
                          <p className="text-sm md:text-base text-gray-300 leading-relaxed font-light leading-7 select-text">
                            {point.description}
                          </p>
                        </div>

                        <div className="mt-8 flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer">
                          <span>Review protocol</span>
                          <ArrowUpRight size={14} />
                        </div>
                      </div>
                    </MagneticTiltCard>
                  </FadeIn>
                ))}
              </div>

            </div>
          </section>

          {/* ================= CEO MESSAGE SECTION ================= */}
          <div ref={ceoRef}>
            <CEOMessage />
          </div>


          {/* ================= COMPANY ROADMAP SECTION ================= */}
          <section id="roadmap-section" ref={roadmapSectionRef} className="w-full px-6 md:px-12 lg:px-16 py-20 md:py-28 max-w-7xl mx-auto border-t border-white/5">
            <div className="space-y-12">
              
              {/* Heading elements */}
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400 tracking-widest uppercase">
                  <Hexagon size={12} className="text-gray-400" />
                  <span>02 / Operational Roadmap</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                  The Venture Timeline
                </h2>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed font-light mt-4">
                  From genesis labs to institutional syndication, explore the milestones defining our active operations across investing, venture building, and sovereign advisory.
                </p>
              </div>

              {/* Timeline layout block */}
              <FadeIn trigger="scroll" direction="up" delayMs={150}>
                <div className="pt-4">
                  <Roadmap />
                </div>
              </FadeIn>

            </div>
          </section>


          {/* ================= TESTIMONIALS SECTION ================= */}
          <section id="testimonials-section" ref={testimonialsRef} className="w-full px-6 md:px-12 lg:px-16 py-20 md:py-28 max-w-7xl mx-auto border-t border-white/5">
            <div className="space-y-12">
              
              {/* Title blocks */}
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400 tracking-widest uppercase">
                  <TrendingUp size={12} className="text-gray-400" />
                  <span>03 / Conviction Metrics</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                  Captains of Industry
                </h2>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed font-light mt-4">
                  Listen to the pioneers, serial founders, and investment groups currently scaling global ecosystems alongside ELLE build models.
                </p>
              </div>

              {/* Animated Interactive Quantitative Stats Counter Grid */}
              <FadeIn trigger="scroll" direction="up" delayMs={100}>
                <div className="pt-4">
                  <AnimatedStats />
                </div>
              </FadeIn>

              {/* Render testimonials list */}
              <FadeIn trigger="scroll" direction="up" delayMs={200}>
                <div className="pt-6">
                  <Testimonials />
                </div>
              </FadeIn>

            </div>
          </section>


          {/* ================= FAQs SECTION ================= */}
          <section id="faq-section" ref={faqRef} className="w-full px-6 md:px-12 lg:px-16 py-20 md:py-28 max-w-7xl mx-auto border-t border-white/5">
            <div className="space-y-12">
              
              {/* Header tags */}
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400 tracking-widest uppercase">
                  <HelpCircle size={12} className="text-gray-400" />
                  <span>04 / System Disclosures</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                  Frequently Asked
                </h2>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed font-light mt-4">
                  Everything you need to digest regarding our venture structures, lead capital allocation thresholds, and partnership arrangements.
                </p>
              </div>

              {/* Dropdowns lists */}
              <FadeIn trigger="scroll" direction="up" delayMs={150}>
                <div className="pt-4 max-w-4xl mx-auto">
                  <FAQAccordion items={faqList} />
                </div>
              </FadeIn>

            </div>
          </section>


          {/* ================= CONTACT FORM AREA ================= */}
          <section id="contact-section" ref={contactRef} className="w-full px-6 md:px-12 lg:px-16 py-20 md:py-28 max-w-7xl mx-auto border-t border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              
              {/* Left-hand support contact brief */}
              <FadeIn trigger="scroll" direction="right" delayMs={100} className="w-full">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400 tracking-widest uppercase">
                      <Mail size={12} className="text-gray-400" />
                      <span>05 / Interactive Hub</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                      Start a Chat
                    </h2>
                    <p className="text-base md:text-lg text-gray-300 leading-relaxed font-light mt-4">
                      Pioneering a venture, structuring investments, or exploring sovereign industry pipelines? Engage our technical advisors immediately.
                    </p>
                  </div>

                  {/* Secure information indicators */}
                  <div className="space-y-4 pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                        <MapPin size={16} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">Global Nodes</h4>
                        <p className="text-xs text-gray-400 mt-0.5">Tokyo • Singapore • Zurich • Palo Alto</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                        <Shield size={16} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">Encrypted Pipeline</h4>
                        <p className="text-xs text-gray-400 mt-0.5">Dual asymmetric cryptography channels enforce end-to-end proposal confidentiality.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Right-hand form elements */}
              <FadeIn trigger="scroll" direction="left" delayMs={200} className="w-full">
                <div>
                  <ContactForm />
                </div>
              </FadeIn>

            </div>

            {/* Global Nodes Location Map Row */}
            <FadeIn trigger="scroll" direction="up" delayMs={150} className="w-full mt-16 md:mt-24">
              <div ref={mapRef} className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400 tracking-widest uppercase">
                  <MapPin size={12} className="text-gray-400" />
                  <span>06 / Global Node Network</span>
                </div>
                <LocationMap />
              </div>
            </FadeIn>

          </section>


          {/* ================= FOOTER ================= */}
          <footer className="w-full bg-black/60 border-t border-white/5 py-12 px-6 md:px-12 lg:px-16 text-gray-500 font-mono text-[11px] md:text-xs">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
              
              {/* Logo copyright */}
              <div className="flex items-center gap-4">
                <span className="text-white font-sans text-lg font-bold tracking-tight">ELLE</span>
                <span>© {new Date().getFullYear()} ELLE Alliance Group. Sovereign system.</span>
              </div>

              {/* Security parameters */}
              <div className="flex flex-wrap justify-center gap-6 text-gray-400">
                <span className="hover:text-white cursor-pointer transition-colors">Terminus</span>
                <span className="hover:text-white cursor-pointer transition-colors">Confidentiality Protocol</span>
                <span className="hover:text-white cursor-pointer transition-colors">SEC Disclosures</span>
                <span className="hover:text-white cursor-pointer transition-colors">Encryption standards</span>
              </div>

              {/* Node Indicators */}
              <div className="text-right flex items-center gap-2 text-gray-400">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                <span>All Nodes Synchronized — UTC</span>
              </div>

            </div>
          </footer>

        </div>

      </div>
      
      {/* Voice Assistant Module */}
      <VoiceController onCommand={handleVoiceCommand} />
    </div>
  );
}
