import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BottomNav from "../components/BottomNav";
import { colors, radius, shadows, fontFamily, pageVariants } from "../design/tokens";

/* ── Icons ── */
const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22,2 15,22 11,13 2,9 22,2" />
  </svg>
);
const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={colors.orange} stroke="none">
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" />
  </svg>
);

interface Message { id: string; role: "user" | "ai"; text: string; time: string; }

const INITIAL_MESSAGES: Message[] = [
  {
    id: "m0",
    role: "ai",
    text: "Hey! I'm your TourGo AI travel companion 🏍️\n\nAsk me anything — best routes, hidden spots, ideal seasons, packing tips, or let me plan an entire itinerary for you.",
    time: now(),
  },
];

const RESPONSES: Record<string, string> = {
  coorg: "Coorg is best visited between October and March. Take the NH-75 from Bangalore — gorgeous ghats section after Mysore. Plan for 2 nights minimum. Grab filter coffee at Tata Coffee estate! ☕",
  spiti: "Spiti is accessible June to October only. Manali-Spiti route is more scenic; Shimla-Spiti is easier. Altitude acclimatization is critical — don't rush. Rohtang permit required. 🏔️",
  hampi: "Hampi is great year-round except July-Aug (monsoon). The Hospet road from Bangalore via NH-50 is excellent for motorcycles. 2 days minimum to see major ruins. Try the local Udupi meals! 🛕",
  gokarna: "Gokarna from Bangalore: NH-48 to Hubli then NH-167B. Gorgeous coastal stretch post-Kumta. November–February is peak season. Om Beach and Half Moon Beach are highlights. 🏖️",
  default: "That sounds like a great destination! I'd recommend planning your route with fuel stops every 150km, checking road conditions beforehand, and always carrying a basic toolkit. Want a detailed itinerary? 🗺️",
};

function now() {
  return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}

function getResponse(query: string): string {
  const q = query.toLowerCase();
  for (const [key, val] of Object.entries(RESPONSES)) {
    if (q.includes(key)) return val;
  }
  return RESPONSES.default;
}

const SUGGESTIONS = ["Plan Coorg trip", "Best time for Spiti", "Hampi 2-day itinerary", "Coastal Karnataka route"];

/**
 * AIAssistantPage — conversational travel AI interface.
 */
const AIAssistantPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", text: text.trim(), time: now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: "ai", text: getResponse(text), time: now() };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <motion.div
      key="ai-page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ height: "100vh", backgroundColor: colors.bg, display: "flex", flexDirection: "column" }}
    >
      {/* Header */}
      <div
        style={{
          padding: "52px 20px 16px",
          backgroundColor: colors.bg,
          borderBottom: `1px solid ${colors.border}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "40px", height: "40px", borderRadius: radius.full,
            backgroundColor: colors.blue, display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <SparkleIcon />
          </div>
          <div>
            <h1 style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "1.125rem", color: colors.textPrimary }}>
              TourGo AI
            </h1>
            <p style={{ fontFamily: fontFamily.sans, fontSize: "0.75rem", color: "#22c55e" }}>
              Online — Ready to plan
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  maxWidth: "80%",
                  padding: "10px 14px",
                  borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  backgroundColor: msg.role === "user" ? colors.blue : "rgba(255,255,255,0.7)",
                  color: msg.role === "user" ? "#fff" : colors.textPrimary,
                  backdropFilter: "blur(8px)",
                  border: msg.role === "ai" ? `1px solid ${colors.border}` : "none",
                  boxShadow: shadows.sm,
                }}
              >
                <p style={{ fontFamily: fontFamily.sans, fontSize: "0.875rem", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                  {msg.text}
                </p>
                <p style={{ fontFamily: fontFamily.sans, fontSize: "0.65rem", color: msg.role === "user" ? "rgba(255,255,255,0.6)" : colors.textMuted, marginTop: "4px", textAlign: "right" }}>
                  {msg.time}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ display: "flex", justifyContent: "flex-start" }}
            >
              <div style={{ padding: "12px 16px", borderRadius: "18px 18px 18px 4px", backgroundColor: "rgba(255,255,255,0.7)", border: `1px solid ${colors.border}`, display: "flex", gap: "4px", alignItems: "center" }}>
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [-2, 2, -2] }}
                    transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                    style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: colors.textMuted }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div style={{ padding: "8px 20px 0", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "8px", scrollbarWidth: "none" }}>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => sendMessage(s)}
              style={{
                flexShrink: 0, padding: "6px 14px", borderRadius: radius.full,
                border: `1.5px solid ${colors.border}`, backgroundColor: colors.surface,
                fontFamily: fontFamily.sans, fontWeight: 500, fontSize: "0.78rem",
                color: colors.textSecondary, cursor: "pointer", backdropFilter: "blur(8px)",
                whiteSpace: "nowrap",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input bar */}
      <div
        style={{
          padding: "12px 20px 88px",
          borderTop: `1px solid ${colors.border}`,
          backgroundColor: colors.bg,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
          <input
            id="ai-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
            placeholder="Ask anything about your trip…"
            style={{
              flex: 1, padding: "0.8125rem 1rem",
              backgroundColor: colors.surface, border: `1.5px solid ${colors.border}`,
              borderRadius: radius.full, fontFamily: fontFamily.sans, fontSize: "0.875rem",
              color: colors.textPrimary, backdropFilter: "blur(8px)",
            }}
          />
          <motion.button
            id="ai-send"
            whileTap={{ scale: 0.9 }}
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            style={{
              width: "46px", height: "46px", borderRadius: radius.full,
              backgroundColor: input.trim() ? colors.blue : colors.bgDark,
              border: "none", display: "flex", alignItems: "center", justifyContent: "center",
              color: input.trim() ? "#fff" : colors.textMuted, cursor: input.trim() ? "pointer" : "not-allowed",
              flexShrink: 0, transition: "background-color 0.2s ease",
            }}
          >
            <SendIcon />
          </motion.button>
        </div>
      </div>

      <BottomNav />
    </motion.div>
  );
};

export default AIAssistantPage;
