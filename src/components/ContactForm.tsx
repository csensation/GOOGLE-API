import React, { useState, useRef, useEffect } from 'react';
import { Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [activeTab, setActiveTab] = useState<'message' | 'chat'>('message');

  // Secure Message Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Investing');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Live Chat simulation states
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{ sender: 'user' | 'elle'; text: string; time: string }[]>([
    {
      sender: 'elle',
      text: "Welcome to ELLE. I am your automated advisory partner. Are you looking to discuss capital investments, venture building support, or enterprise-scale partner advisory?",
      time: 'Just now'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    // Simulating secure transmission API pipeline
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1200);
  };

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [...prev, { sender: 'user', text: userText, time: timeString }]);
    setChatInput('');
    setIsTyping(true);

    // Dynamic responses depending on context keywords
    setTimeout(() => {
      let reply = "I have recorded your interest. Our partners regularly monitor deep-tech inquiries. Would you like to schedule an introductory video call or log your official deck?";
      const msg = userText.toLowerCase();

      if (msg.includes('invest') || msg.includes('funding') || msg.includes('capital') || msg.includes('money')) {
        reply = "Regarding Investments: We back Pre-Seed models to Series A. I can prioritize your submission directly to our Capital Syndicate Committee. Please fill out our secure Message tab with your deck link.";
      } else if (msg.includes('build') || msg.includes('engineering') || msg.includes('product') || msg.includes('craft')) {
        reply = "Regarding Venture Building: We deploy on-demand product squads. If you are starting from a raw concept, our foundry team can rapidly design a launch solution. Let's arrange a dedicated technical scoping session.";
      } else if (msg.includes('advisory') || msg.includes('enterprise') || msg.includes('partner')) {
        reply = "Regarding Advisory: Our sovereign advisory network directly integrates pioneering products into institutional enterprise chains. Please specify your vertical so we can match you with the correct sector director.";
      }

      setMessages((prev) => [...prev, { sender: 'elle', text: reply, time: timeString }]);
      setIsTyping(false);
    }, 1500);
  };

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="w-full liquid-glass border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col pointer-events-auto">
      {/* Tab Header Selector */}
      <div className="flex border-b border-white/10 bg-black/40">
        <button
          onClick={() => setActiveTab('message')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-medium border-b-2 transition-all cursor-pointer ${
            activeTab === 'message'
              ? 'border-white text-white bg-white/5'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Send size={16} />
          <span>Secure Message</span>
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-medium border-b-2 transition-all cursor-pointer ${
            activeTab === 'chat'
              ? 'border-white text-white bg-white/5'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <MessageSquare size={16} />
          <span>Live Chat Advisor</span>
        </button>
      </div>

      {/* Tab Body Contents */}
      <div className="p-6 md:p-8 bg-black/25 flex-1 min-h-[400px] flex flex-col justify-between">
        {activeTab === 'message' ? (
          /* SECTION 1: SECURE EMAIL FORM */
          <form onSubmit={handleMessageSubmit} className="space-y-5 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-gray-600"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Direct Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-gray-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Inquiry Focus</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Investing', 'Building', 'Advisory'].map((scope) => (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => setSubject(scope)}
                      className={`py-2 text-xs rounded-md font-medium border cursor-pointer transition-all ${
                        subject === scope
                          ? 'bg-white border-white text-black'
                          : 'bg-black/40 border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      {scope}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Core Proposal / Message</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about the venture, timeline, and how ELLE can build value..."
                  className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-gray-600 resize-none"
                />
              </div>
            </div>

            <div className="pt-4 mt-auto">
              {isSubmitted ? (
                <div className="flex items-center gap-3 bg-white/5 border border-white/20 rounded-xl p-4 text-white">
                  <CheckCircle2 className="text-white shrink-0 animate-bounce" size={20} />
                  <div>
                    <p className="text-sm font-semibold">Transmission Successful</p>
                    <p className="text-xs text-gray-400">Our senior engineering and investment partners will contact you shortly.</p>
                  </div>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white hover:bg-gray-100 disabled:opacity-50 text-black py-3.5 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Transmit Secure Proposal</span>
                      <Send size={14} />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        ) : (
          /* SECTION 2: LIVE SIMULATED INTERACTIVE CHAT */
          <div className="flex-1 flex flex-col justify-between h-[360px]">
            {/* Scrollable messages container */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 select-text">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-white text-black rounded-tr-none'
                        : 'bg-white/5 border border-white/10 text-white rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-gray-500 mt-1 px-1">{msg.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col items-start mr-auto max-w-[80%]">
                  <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-2xl rounded-tl-none text-sm text-gray-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Input field */}
            <form onSubmit={handleChatSend} className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about investing, building, advisory, etc..."
                className="flex-1 bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-gray-600"
              />
              <button
                type="submit"
                className="bg-white text-black p-3 rounded-lg hover:bg-gray-100 transition-all cursor-pointer flex items-center justify-center shrink-0"
                aria-label="Send Message"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
