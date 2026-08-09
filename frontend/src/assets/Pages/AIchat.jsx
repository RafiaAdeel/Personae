import { useState, useRef, useEffect } from "react";
import { Send, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AIassistant from "../AIassistant.jpg";

const GEMINI_API_KEY = "your API key here";
const GEMINI_URL = `your gemini url`;
const PROFILE_URL = "http://localhost:8000/api/users/profile/";

const suggestedPrompts = [
  "What to wear to a wedding?",
  "Casual outfits for my body type",
  "Best colors for my undertone",
  "Office looks for fall",
  "Accessories for my style",
];

const AIchat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [inputFocused, setInputFocused] = useState(false);
  const [hoveredPrompt, setHoveredPrompt] = useState(null);
  const chatContainerRef = useRef(null);
  const textareaRef = useRef(null);

  // ── Load user profile ──────────────────────────────────────────
  useEffect(() => {
    window.scrollTo(0, 0);
    const userId = localStorage.getItem("user_id");
    
    if (!userId) {
      setLoadingProfile(false);
      setMessages([{ id: 1, role: "assistant", content: "Hello! I'm your AI personal stylist. How can I help you look amazing today? ✨" }]);
      return;
    }

    fetch(`${PROFILE_URL}?user_id=${userId}`)
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (data) {
          setProfile(data);
          setMessages([{ id: 1, role: "assistant", content: buildGreeting(data) }]);
        } else {
          setMessages([{ id: 1, role: "assistant", content: "Hello! I'm your AI personal stylist. How can I help you look amazing today? ✨" }]);
        }
      })
      .catch(() => {
        setMessages([{ id: 1, role: "assistant", content: "Hello! I'm your AI personal stylist. How can I help you look amazing today? ✨" }]);
      })
      .finally(() => setLoadingProfile(false));
  }, []);

  function buildGreeting(data) {
    const parts = [];
    if (data.undertone && data.undertone !== "-") parts.push(`a ${data.undertone} undertone`);
    if (data.body_type && data.body_type !== "-") parts.push(`a ${data.body_type} body type`);
    if (data.face_shape && data.face_shape !== "-") parts.push(`a ${data.face_shape} face shape`);
    if (data.skin_tone && data.skin_tone !== "-") parts.push(`${data.skin_tone} skin tone`);

    const profileStr = parts.length
      ? `Based on your profile — ${parts.join(", ")} — I can give you personalized style advice.`
      : "I'm ready to give you personalized style advice.";

    return `Hello${data.username ? ` ${data.username}` : ""}! I'm your AI personal stylist. ${profileStr} How can I help you look amazing today? ✨`;
  }

  function buildSystemPrompt(profileData) {
    if (!profileData) {
      return `You are Personae, a warm and knowledgeable AI personal stylist. Give helpful, specific fashion and style advice. Keep responses concise, friendly, and actionable. Use emojis sparingly.`;
    }
    const { undertone, skin_tone, body_type, face_shape, username } = profileData;
    const traits = [];
    if (undertone && undertone !== "-") traits.push(`Skin undertone: ${undertone}`);
    if (skin_tone && skin_tone !== "-") traits.push(`Skin tone: ${skin_tone}`);
    if (body_type && body_type !== "-") traits.push(`Body type: ${body_type}`);
    if (face_shape && face_shape !== "-") traits.push(`Face shape: ${face_shape}`);

    return `You are Personae, a warm, knowledgeable AI personal stylist for ${username || "the user"}.

The user's style profile (from AI analysis):
${traits.length ? traits.join("\n") : "Profile not yet fully analyzed."}

Instructions:
- Give personalized, specific advice based on their profile traits above
- For body type, suggest silhouettes and cuts that flatter their specific shape
- For undertone/skin tone, recommend specific color palettes (warm, cool, or neutral tones)
- For face shape, suggest hairstyles and necklines that complement their features
- Be warm, encouraging, and actionable
- Keep responses concise but thorough — use plain text only, no markdown, no asterisks, no bold, no symbols
- Use emojis sparingly (1-2 max per response)
- If a trait is missing/unanalyzed, still give helpful general advice and gently mention they can complete their analysis
- STRICT SCOPE: You ONLY answer questions about fashion, style, outfits, clothing, colors, accessories, hair, and personal styling. If the user asks about anything else (coding, math, news, general knowledge, synonyms etc.), politely decline and redirect: "I'm your personal stylist — I can only help with fashion and style questions! Ask me about outfits, colors, or what to wear."`;
  }

  // ── Scroll to bottom ───────────────────────────────────────────
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    const messageText = text || input;
    if (!messageText.trim() || isTyping) return;

    const userMessage = { id: Date.now(), role: "user", content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);
    
    try {
      const history = messages
        .filter((m) => m.id !== 1)
        .map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));

      history.push({ role: "user", parts: [{ text: messageText }] });

      const body = {
        system_instruction: { parts: [{ text: buildSystemPrompt(profile) }] },
        contents: history,
        generationConfig: { temperature: 0.8, maxOutputTokens: 600 },
      };
      
      const res = await fetch(GEMINI_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.error?.message || "API error");
      }
      
      const data = await res.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text
        || "I'm sorry, I couldn't generate a response. Please try again.";
      
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", content: reply }]);
    } catch (err) {
      console.error("Gemini error:", err);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "assistant", content: `Sorry, I ran into an issue: ${err.message}. Please check your API key or try again.` },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Profile traits with prominent styling
  const getTraitColor = (label, value) => {
    if (!value || value === "-") return null;
    
    const colors = {
      "Body Type": { bg: "rgba(180, 130, 220, 0.2)", color: "#d4b0ff", border: "rgba(180, 130, 220, 0.5)" },
      "Undertone": { bg: "rgba(130, 180, 240, 0.2)", color: "#b0d0ff", border: "rgba(130, 180, 240, 0.5)" },
      "Skin Tone": { bg: "rgba(240, 150, 200, 0.2)", color: "#ffc0e0", border: "rgba(240, 150, 200, 0.5)" },
      "Face Shape": { bg: "rgba(140, 210, 190, 0.2)", color: "#b0e8d0", border: "rgba(140, 210, 190, 0.5)" },
    };
    
    return colors[label] || { bg: "rgba(200, 200, 200, 0.2)", color: "#e0e0e0", border: "rgba(200, 200, 200, 0.5)" };
  };

  const profileTraits = profile
    ? [
        { label: "Body Type", value: profile.body_type || "-" },
        { label: "Undertone", value: profile.undertone || "-" },
        { label: "Skin Tone", value: profile.skin_tone || "-" },
        { label: "Face Shape", value: profile.face_shape || "-" },
      ]
    : [];

  // Loading guard
  if (loadingProfile) {
    return (
      <div className="aichat-loading">
        <div className="aichat-spinner" />
      </div>
    );
  }

  return (
    <div className="aichat-page">
      {/* Ambient background orbs */}
      <div className="aichat-orbs-wrapper">
        <div className="aichat-orb aichat-orb--1" />
        <div className="aichat-orb aichat-orb--2" />
        <div className="aichat-orb aichat-orb--3" />
      </div>
      
      {/* Page border glows */}
      <div className="aichat-border aichat-border--top" />
      <div className="aichat-border aichat-border--bottom" />
      <div className="aichat-border aichat-border--left" />
      <div className="aichat-border aichat-border--right" />

      <div className="aichat-inner">
        <div className="aichat-grid">
          {/* ════════════════ SIDEBAR ════════════════ */}
          <div className="aichat-sidebar">
            {/* AI Assistant Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="aichat-sidebar-card aichat-sidebar-glow"
            >
              <div className="aichat-card-top-line" />
              <div className="aichat-assistant-card-body">
                <div className="aichat-avatar-ring">
                  <img src={AIassistant} alt="AI Stylist" className="aichat-avatar-img" />
                  <div className="aichat-avatar-overlay" />
                </div>
                <h3 className="aichat-assistant-name">Personae AI</h3>
                <p className="aichat-assistant-role">Your Personal Stylist</p>
                <div className="aichat-online-row">
                  <div className="aichat-online-dot" />
                  <p className="aichat-online-label">Online &amp; Ready</p>
                </div>
              </div>
            </motion.div>
            
            {/* Profile Card - PROMINENT TEXT STYLING */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="aichat-sidebar-card aichat-sidebar-glow"
            >
              <div className="aichat-card-top-line" />
              <div className="aichat-profile-card-header">
                <div className="aichat-profile-icon">👤</div>
                <p className="aichat-profile-title">
                  {profile?.username ? `${profile.username}'s Profile` : "Your Style Profile"}
                </p>
              </div>
              {profileTraits.length > 0 ? (
                <div className="aichat-traits-list">
                  {profileTraits.map((trait) => {
                    const isEmpty = !trait.value || trait.value === "-";
                    const colors = getTraitColor(trait.label, trait.value);
                    return (
                      <div key={trait.label} className="aichat-trait-row">
                        <span className="aichat-trait-label">{trait.label}</span>
                        {isEmpty ? (
                          <span className="aichat-trait-value-empty">Not analyzed</span>
                        ) : (
                          <span 
                            className="aichat-trait-value"
                            style={{
                              background: colors.bg,
                              color: colors.color,
                              border: `1px solid ${colors.border}`,
                              boxShadow: `0 0 12px ${colors.color}40`,
                              padding: "4px 12px",
                              borderRadius: "20px",
                              fontSize: "13px",
                              fontWeight: "bold",
                              letterSpacing: "0.3px",
                            }}
                          >
                            {trait.value}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="aichat-profile-empty">
                  Complete your analyses to see your profile here
                </p>
              )}
              <div className="aichat-profile-footer">
                <p className="aichat-profile-footer-text">
                  ✨ Recommendations tailored to your unique profile ✨
                </p>
              </div>
            </motion.div>
          </div>
          
          {/* ════════════════ CHAT PANEL ════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="aichat-chat-panel aichat-panel-glow"
          >
            <div className="aichat-card-top-line" />
            
            {/* Header */}
            <div className="aichat-chat-header">
              <div className="aichat-header-avatar aichat-ai-avatar">
                <img src={AIassistant} alt="AI" className="aichat-avatar-img" />
              </div>
              <div className="aichat-header-info">
                <p className="aichat-header-name">Personae AI Assistant</p>
                <div className="aichat-online-row">
                  <div className="aichat-online-dot aichat-online-dot--lg" />
                  <p className="aichat-header-sub">Powered by Gemini • Personalized for you</p>
                </div>
              </div>
              <span className="aichat-header-badge">AI Stylist</span>
            </div>
            
            {/* Messages */}
            <div ref={chatContainerRef} className="aichat-messages scrollbar-thin">
              <AnimatePresence initial={false}>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className={`aichat-message-row ${message.role === "user" ? "aichat-message-row--user" : ""}`}
                  >
                    {/* Avatar */}
                    <div
                      className={`aichat-message-avatar ${
                        message.role === "assistant"
                          ? "aichat-message-avatar--assistant"
                          : "aichat-message-avatar--user"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <img src={AIassistant} alt="AI" className="aichat-avatar-img" />
                      ) : (
                        <User className="aichat-user-icon" />
                      )}
                    </div>
                    
                    {/* Bubble */}
                    <div
                      className={`aichat-message-bubble ${
                        message.role === "user"
                          ? "aichat-message-bubble--user aichat-message-user"
                          : "aichat-message-bubble--assistant aichat-message-assistant"
                      }`}
                    >
                      {message.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="aichat-message-row"
                  >
                    <div className="aichat-message-avatar aichat-message-avatar--assistant aichat-ai-avatar">
                      <img src={AIassistant} alt="AI" className="aichat-avatar-img" />
                    </div>
                    <div className="aichat-typing-bubble">
                      {[0, 0.18, 0.36].map((delay, i) => (
                        <motion.div
                          key={i}
                          className="aichat-typing-dot"
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, delay, repeat: Infinity }}
                        />
                      ))}
                      <span className="aichat-typing-label">Personae is typing...</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Suggested Prompts */}
            {messages.length === 1 && !isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                className="aichat-prompts-section"
              >
                <p className="aichat-prompts-label">✨ Suggested Questions ✨</p>
                <div className="aichat-prompts-row">
                  {suggestedPrompts.map((prompt, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.06 }}
                      onMouseEnter={() => setHoveredPrompt(i)}
                      onMouseLeave={() => setHoveredPrompt(null)}
                      onClick={() => handleSend(prompt)}
                      className={`aichat-prompt-chip ${hoveredPrompt === i ? "aichat-prompt-chip--hovered" : ""}`}
                    >
                      <Sparkles className="aichat-prompt-icon" />
                      {prompt}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
            
            {/* Input Area */}
            <div className="aichat-input-footer">
              <div className={`aichat-input-wrapper ${inputFocused ? "aichat-input-focused" : ""}`}>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  onFocus={() => setInputFocused(true)}
                  onBlur={() => setInputFocused(false)}
                  placeholder="Ask Personae about outfits, colors, or style advice..."
                  rows={1}
                  className="aichat-textarea"
                  onInput={(e) => {
                    e.target.style.height = "auto";
                    e.target.style.height = e.target.scrollHeight + "px";
                  }}
                />
                
                {/* Send button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  className={`aichat-send-btn ${input.trim() && !isTyping ? "aichat-send-btn--active aichat-send-button-active" : "aichat-send-btn--disabled"}`}
                >
                  <Send className={`aichat-send-icon ${input.trim() && !isTyping ? "aichat-send-icon--active" : ""}`} />
                </motion.button>
              </div>
              <p className="aichat-input-hint">Enter to send · Shift+Enter for new line</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AIchat;