import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Mic, Send, Volume2, Sparkles, RotateCcw, Waves } from 'lucide-react';

const NAVY = '#183863';
const GOLD = '#F5A623';

const SUGGESTED_PROMPTS = [
  'Design a 4-bedroom villa under 3200 sq ft',
  'What does a modern kitchen remodel cost?',
  'Show me minimalist facade ideas',
];

const SCRIPT = [
  {
    user: 'Design a 4-bedroom villa under 3200 sq ft',
    ai: 'Here is a 3,180 sq ft concept: an open-plan great room anchored by a double-height entry, a primary suite on the ground floor, and three bedrooms upstairs around a shared lounge. Would you like me to price it for your city?',
  },
  {
    user: 'What does a modern kitchen remodel cost?',
    ai: 'For a premium 240 sq ft kitchen — quartzite counters, custom walnut cabinetry, integrated appliances — estimates run ₹70 L–₹1 Cr depending on finishes. I can generate a line-item breakdown next.',
  },
  {
    user: 'Show me minimalist facade ideas',
    ai: 'Three directions: (1) board-formed concrete with frameless glazing, (2) warm cedar slats over a charcoal stucco base, (3) white brick with deep bronze reveals. Each pairs well with the villa plan above.',
  },
];

function useTypewriter(text, active, speed = 18) {
  const [out, setOut] = useState('');
  useEffect(() => {
    if (!active) return undefined;
    setOut('');
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, active, speed]);
  return out;
}

function AiMessage({ text, animate, onDone }) {
  const typed = useTypewriter(text, animate);
  const done = !animate || typed.length >= text.length;
  useEffect(() => {
    if (done && onDone) onDone();
  }, [done, onDone]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex items-start gap-3"
    >
      <div
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
        style={{ background: NAVY }}
      >
        <Sparkles className="h-4 w-4" style={{ color: GOLD }} />
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-[#f4f4f4] px-4 py-3 text-sm leading-relaxed text-[#393C41] font-['Source_Sans_3']">
        {animate ? typed : text}
        {!done && <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-[#183863] align-middle" />}
      </div>
    </motion.div>
  );
}

export default function AIVoiceAssistantDemo() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const scrollRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [step, setStep] = useState(0);

  const pushExchange = (userText) => {
    const scriptItem = SCRIPT[step % SCRIPT.length];
    const reply = userText === scriptItem.user ? scriptItem.ai : SCRIPT[step % SCRIPT.length].ai;
    setMessages((m) => [...m, { role: 'user', text: userText }]);
    setIsTyping(true);
    setStep((s) => s + 1);
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'ai', text: reply, animate: true }]);
    }, 700);
  };

  const handleSend = (raw) => {
    const text = (raw ?? input).trim();
    if (!text || isTyping) return;
    setInput('');
    pushExchange(text);
  };

  const handleMic = () => {
    if (isListening || isTyping) return;
    setIsListening(true);
    // Simulate voice capture then insert the next scripted prompt
    setTimeout(() => {
      setIsListening(false);
      const next = SCRIPT[step % SCRIPT.length].user;
      setInput(next);
    }, 1800);
  };

  const handleReset = () => {
    setMessages([]);
    setInput('');
    setStep(0);
    setIsTyping(false);
    setIsListening(false);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping]);

  return (
    <section id="voice-assistant" ref={sectionRef} className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        {/* Copy side */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#eee] bg-[#f9f9f9] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C5E62] font-['Source_Sans_3']">
            <Waves className="h-3.5 w-3.5" style={{ color: GOLD }} />
            AI Voice Assistant
          </span>
          <h2 className="mt-6 font-['Playfair_Display'] text-4xl font-extrabold leading-tight text-[#183863] md:text-5xl">
            Talk to your project.
            <span className="block text-[#5C5E62]">It talks back.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#5C5E62] font-['Source_Sans_3']">
            Ask for floor plans, cost ranges, or design directions in plain language. The assistant
            understands construction context and answers with buildable, priced ideas — instantly.
          </p>

          <div className="mt-8 space-y-3">
            {SUGGESTED_PROMPTS.map((p, i) => (
              <motion.button
                key={p}
                type="button"
                onClick={() => handleSend(p)}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="flex w-full items-center justify-between rounded-xl border border-[#eee] bg-white px-5 py-3.5 text-left text-sm font-medium text-[#393C41] shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-colors duration-200 hover:border-[#F5A623] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] font-['Source_Sans_3']"
              >
                <span>“{p}”</span>
                <span
                  className="ml-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                  style={{ background: GOLD, color: NAVY }}
                >
                  {i + 1}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Widget side */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.15 }}
          whileHover={{ y: -4 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[24px] border border-[#e8e8e8] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
            {/* Widget header */}
            <div className="flex items-center justify-between px-6 py-4" style={{ background: NAVY }}>
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full" style={{ background: GOLD }}>
                  <Volume2 className="h-5 w-5" style={{ color: NAVY }} />
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#183863] bg-emerald-400" />
                </div>
                <div>
                  <p className="font-['Playfair_Display'] text-base font-bold text-white">Aria</p>
                  <p className="text-[11px] font-medium tracking-wide text-white/60 font-['Source_Sans_3']">
                    Design &amp; build concierge · Online
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset conversation"
                className="rounded-full p-2 text-white/60 transition-colors duration-200 hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            {/* Chat body */}
            <div ref={scrollRef} className="h-[340px] space-y-4 overflow-y-auto bg-white px-5 py-5">
              {messages.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f4f4f4]">
                    <Mic className="h-6 w-6 text-[#5C5E62]" />
                  </div>
                  <p className="mt-4 max-w-[240px] text-sm leading-relaxed text-[#8E8E8E] font-['Source_Sans_3']">
                    Tap the mic or a suggestion to start a conversation with Aria.
                  </p>
                </div>
              )}
              <AnimatePresence initial={false}>
                {(messages ?? []).map((m, i) =>
                  m.role === 'user' ? (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex justify-end"
                    >
                      <div className="max-w-[85%] rounded-2xl rounded-tr-md px-4 py-3 text-sm font-medium leading-relaxed text-white font-['Source_Sans_3']" style={{ background: NAVY }}>
                        {m.text}
                      </div>
                    </motion.div>
                  ) : (
                    <AiMessage key={i} text={m.text} animate={m.animate} onDone={() => setIsTyping(false)} />
                  )
                )}
              </AnimatePresence>
              {isTyping && messages[messages.length - 1]?.role === 'user' && (
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full" style={{ background: NAVY }}>
                    <Sparkles className="h-4 w-4" style={{ color: GOLD }} />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-[#f4f4f4] px-4 py-3.5">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-[#8E8E8E]"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Listening indicator */}
            <AnimatePresence>
              {isListening && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-[#f0f0f0] bg-[#fdfaf2] px-5 py-3"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5C5E62] font-['Source_Sans_3']">Listening</span>
                    <div className="flex h-5 items-end gap-[3px]">
                      {[0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.8].map((v, i) => (
                        <motion.span
                          key={i}
                          className="w-[3px] rounded-full"
                          style={{ background: GOLD }}
                          animate={{ height: [`${v * 6}px`, `${v * 18}px`, `${v * 6}px`] }}
                          transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.08 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input bar */}
            <div className="flex items-center gap-2 border-t border-[#f0f0f0] bg-white px-4 py-3.5">
              <motion.button
                type="button"
                onClick={handleMic}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Voice input"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.15)] transition-all duration-300"
                style={{ background: isListening ? '#e6b000' : GOLD, color: NAVY }}
              >
                <Mic className={`h-5 w-5 ${isListening ? 'animate-pulse' : ''}`} />
              </motion.button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about plans, costs, styles…"
                className="h-11 flex-1 rounded-full border border-[#e5e5e5] bg-[#fafafa] px-4 text-sm text-[#171A20] placeholder-[#8E8E8E] outline-none transition-colors duration-200 focus:border-[#F5A623] font-['Source_Sans_3']"
              />
              <motion.button
                type="button"
                onClick={() => handleSend()}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition-all duration-300 hover:brightness-110"
                style={{ background: NAVY }}
              >
                <Send className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

          {/* Floating accent chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="absolute -top-4 right-8 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] shadow-[0_4px_12px_rgba(0,0,0,0.18)] font-['Source_Sans_3']"
            style={{ background: GOLD, color: NAVY }}
          >
            Live simulation
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
