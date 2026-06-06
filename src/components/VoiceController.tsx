import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Sparkles, X, HelpCircle, ArrowUpRight } from 'lucide-react';

interface VoiceControllerProps {
  onCommand: (command: string) => string | null;
}

export default function VoiceController({ onCommand }: VoiceControllerProps) {
  const [isSupported, setIsSupported] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [statusMessage, setStatusMessage] = useState('Voice Commands: Off');
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Check SpeechRecognition browser support
    const SpeechRecognitionClass =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      setIsSupported(false);
      setStatusMessage('Speech not supported in current browser');
      return;
    }

    const rec = new SpeechRecognitionClass();
    rec.continuous = false; // Stop listening after command detected
    rec.interimResults = false;
    rec.lang = 'en-US';

    rec.onstart = () => {
      setIsListening(true);
      setStatusMessage('Listening for commands...');
      setTranscript('');
    };

    rec.onerror = (event: any) => {
      console.error('Speech recognition error:', event);
      setIsListening(false);
      if (event.error === 'not-allowed') {
        setStatusMessage('Microphone permission blocked');
      } else {
        setStatusMessage(`Error: ${event.error}`);
      }
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      setStatusMessage(`Received: "${result}"`);

      // Send to master command logic
      const actionResult = onCommand(result);
      if (actionResult) {
        setLastAction(actionResult);
        setStatusMessage(`Executed: "${actionResult}"`);
        // Visual flash of success, then reset to default listening invitation after some delay
        setTimeout(() => {
          setLastAction(null);
          setStatusMessage('Active. Say another command.');
        }, 5000);
      } else {
        setStatusMessage(`Unknown: "${result}". Try again!`);
      }
    };

    recognitionRef.current = rec;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // ignore
        }
      }
    };
  }, [onCommand]);

  const toggleListening = () => {
    if (!isSupported) return;

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      try {
        recognitionRef.current?.start();
      } catch (err) {
        console.error('Failed to start speech recognition:', err);
      }
    }
  };

  if (!isSupported) {
    return (
      <div 
        id="voice-unsupported-banner"
        className="fixed bottom-6 right-6 z-50 p-3 rounded-xl border border-white/10 bg-black/80 backdrop-blur-xl text-xs text-gray-400 max-w-xs transition-all pointer-events-none"
      >
        <span className="font-semibold text-white block mb-1">Voice Assistant</span>
        Speech recognition is only supported in modern browsers like Chrome.
      </div>
    );
  }

  return (
    <div 
      id="voice-control-container"
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowHelp(false);
      }}
    >
      {/* Expanded Controls Panel */}
      {(isHovered || isListening || showHelp) && (
        <div 
          id="voice-panel"
          className="p-4 rounded-xl border border-white/20 bg-black/70 backdrop-blur-xl max-w-sm w-72 text-sm shadow-2xl transition-all duration-300 transform animate-fade-in text-white/90"
        >
          <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5 font-medium text-xs tracking-wider uppercase text-white/80">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
              <span>Immersive Voice Command</span>
            </div>
            <button 
              onClick={() => setShowHelp(!showHelp)}
              title="Show Voice Guides" 
              className="text-white/40 hover:text-white transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 mb-3">
            {/* Listening Visualizer */}
            {isListening && (
              <div className="flex items-center gap-1 my-2 h-4 justify-center">
                <span className="w-1 bg-white/80 rounded animate-bounce [animation-delay:0.1s] h-3"></span>
                <span className="w-1 bg-white/80 rounded animate-bounce [animation-delay:0.2s] h-4"></span>
                <span className="w-1 bg-white/80 rounded animate-bounce [animation-delay:0.3s] h-2"></span>
                <span className="w-1 bg-white/80 rounded animate-bounce [animation-delay:0.4s] h-5"></span>
                <span className="w-1 bg-white/80 rounded animate-bounce [animation-delay:0.5s] h-3"></span>
              </div>
            )}

            <div className={`text-xs px-2.5 py-1.5 rounded text-center transition-all ${
              lastAction ? 'bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 font-medium' : 'bg-white/5 text-white/70'
            }`}>
              {statusMessage}
            </div>
          </div>

          {/* List of custom helpful commands */}
          {(showHelp || !transcript) && (
            <div className="text-[11px] text-white/40 space-y-1 py-1 border-t border-white/5 mt-2">
              <span className="font-semibold text-white/60 block py-0.5">Try Saying:</span>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="flex items-center gap-1 hover:text-white/80 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-white/40" />
                  <span>"Go to Roadmap"</span>
                </div>
                <div className="flex items-center gap-1 hover:text-white/80 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-white/40" />
                  <span>"Contact Us"</span>
                </div>
                <div className="flex items-center gap-1 hover:text-white/80 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-white/40" />
                  <span>"Our Story"</span>
                </div>
                <div className="flex items-center gap-1 hover:text-white/80 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-white/40" />
                  <span>"FAQ Help"</span>
                </div>
                <div className="flex items-center gap-1 hover:text-white/80 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-white/40" />
                  <span>"CEO Address"</span>
                </div>
                <div className="flex items-center gap-1 hover:text-white/80 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-white/40" />
                  <span>"Go to Top"</span>
                </div>
                <div className="flex items-center gap-1 hover:text-white/80 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-white/40" />
                  <span>"Investing"</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        id="voice-trigger-btn"
        onClick={toggleListening}
        className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all duration-300 relative shadow-lg cursor-pointer ${
          isListening 
            ? 'bg-red-600/20 border-red-500 text-red-400 scale-105' 
            : 'liquid-glass border-white/20 text-white hover:border-white/40 hover:scale-105'
        }`}
      >
        {isListening ? (
          <>
            {/* Pulse rings */}
            <span className="absolute inset-0 rounded-full border border-red-500/60 animate-ping opacity-75 pointer-events-none" />
            <span className="absolute inset-2 rounded-full border border-red-500/40 animate-ping opacity-40 pointer-events-none [animation-delay:0.5s]" />
            <Mic className="w-5 h-5 relative z-10" />
          </>
        ) : (
          <>
            {/* Subtle idle breathing pulse Ring */}
            <span className="absolute inset-0 rounded-full bg-white/2 border border-white/10 animate-pulse pointer-events-none" />
            <Mic className="w-5 h-5 relative z-10" />
          </>
        )}
      </button>
    </div>
  );
}
