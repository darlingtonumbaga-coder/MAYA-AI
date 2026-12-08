"use client";
import { useState } from "react";

const MODES = [
  { id: "general", label: "💬 General" },
  { id: "money", label: "💰 Money" },
  { id: "business", label: "🏢 Business" },
  { id: "safari", label: "🦁 Safari Clients" },
  { id: "seo", label: "📈 SEO" },
  { id: "ads", label: "📢 Advertise" },
];

export default function Home() {
  const [mode, setMode] = useState("general");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: "assistant", content: "Hi! I'm Maya AI 💜 Your free AI for Business, Money, Safari & SEO. Pick a mode above and ask me anything!" }
  ]);
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: `[Mode: ${mode}] ${input}` };
    setMessages(p => [...p, { role: "user", content: input }]);
    setInput(""); setLoading(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: [...messages, userMsg] }) });
      const data = await res.json();
      setMessages(p => [...p, { role: "assistant", content: data.reply || "Sorry, try again" }]);
    } catch { setMessages(p => [...p, { role: "assistant", content: "Connection error, try again!" }]); }
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 16, fontFamily: "sans-serif", minHeight: "100vh", background: "#fdf4ff" }}>
      <div style={{ textAlign: "center", padding: "24px 0 12px" }}>
        <h1 style={{ fontSize: 42, margin: 0 }}>💜 Maya AI</h1>
        <p style={{ color: "#666" }}>Free AI for Business • Money • Safari • SEO • Ads</p>
        <a href="https://wa.me/254700000000?text=Hi, I want to advertise my business on Maya AI" style={{ display: "inline-block", background: "#16a34a", color: "white", padding: "10px 18px", borderRadius: 999, textDecoration: "none", fontWeight: "bold" }}>📢 Advertise Your Business</a>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 12 }}>
        {MODES.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)} style={{ padding: "8px 14px", borderRadius: 999, border: "none", cursor: "pointer", background: mode === m.id ? "#9333ea" : "white", color: mode === m.id ? "white" : "#333", boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>{m.label}</button>
        ))}
      </div>

      <div style={{ background: "white", borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.1)", height: 480, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ alignSelf: m.role === "user" ? "flex-end" : "flex-start", background: m.role === "user" ? "#9333ea" : "#f3e8ff", color: m.role === "user" ? "white" : "#111", padding: "10px 12px", borderRadius: 12, maxWidth: "85%", fontSize: 14, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{m.content}</div>
          ))}
          {loading && <div style={{ fontSize: 13, color: "#666" }}>Maya is typing...</div>}
        </div>
        <div style={{ display: "flex", gap: 8, padding: 10, borderTop: "1px solid #eee" }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Ask Maya anything..." style={{ flex: 1, padding: "10px 12px", borderRadius: 999, border: "1px solid #ddd", outline: "none" }} />
          <button onClick={send} style={{ background: "#9333ea", color: "white", border: "none", borderRadius: 999, padding: "10px 18px", cursor: "pointer", fontWeight: "bold" }}>Send</button>
        </div>
      </div>
      <p style={{ textAlign: "center", fontSize: 12, color: "#999", marginTop: 12 }}>Maya AI • Made in Kenya 🇰🇪 • Free to use</p>
    </div>
  );
}
