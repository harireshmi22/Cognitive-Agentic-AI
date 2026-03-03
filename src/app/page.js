"use client";

import { useState, useCallback, useRef } from "react";
import { Sidebar } from "@/components/Sidebar";
import { ChatMessage, TypingIndicator, MessageList } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { Cpu, Menu, X, AlertTriangle, Wifi, ChevronRight } from "lucide-react";

// Model display labels (OpenRouter free models)
const MODEL_LABELS = {
  "qwen/qwen-2.5-72b-instruct:free": { short: "Qwen-72B", color: "#00d4ff" },
  "meta-llama/llama-3.1-8b-instruct:free": { short: "Llama-3.1", color: "#f59e0b" },
  "google/gemma-2-9b-it:free": { short: "Gemma-2", color: "#a855f7" },
  "mistralai/mistral-7b-instruct:free": { short: "Mistral-7B", color: "#10b981" },
};

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [model, setModel] = useState("qwen/qwen-2.5-72b-instruct:free");
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const abortControllerRef = useRef(null);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || isLoading) return;
      setError(null);
      const userMessage = { role: "user", content: text };
      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setIsLoading(true);
      setIsStreaming(false);
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
      abortControllerRef.current = new AbortController();
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: updatedMessages, model }),
          signal: abortControllerRef.current.signal,
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Request failed");
        }
        setIsStreaming(true);
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += decoder.decode(value, { stream: true });
          const snap = accumulated;
          setMessages((prev) => {
            const msgs = [...prev];
            msgs[msgs.length - 1] = { role: "assistant", content: snap };
            return msgs;
          });
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setMessages((prev) => {
            const msgs = [...prev];
            if (msgs[msgs.length - 1]?.content === "") return msgs.slice(0, -1);
            return msgs;
          });
        }
      } finally {
        setIsLoading(false);
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    [messages, isLoading, model]
  );

  const stopStreaming = useCallback(() => { abortControllerRef.current?.abort(); }, []);
  const clearChat = useCallback(() => { setMessages([]); setError(null); }, []);

  const modelInfo = MODEL_LABELS[model] || MODEL_LABELS["qwen/qwen-2.5-72b-instruct:free"];

  return (
    <div className="flex h-screen overflow-hidden circuit-bg" style={{ background: "#020815" }}>
      {/* Scan line effect */}
      <div className="scan-line" />

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Sidebar model={model} onModelChange={(m) => { setModel(m); setSidebarOpen(false); }} />
      </div>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0 relative">

        {/* ── Header ────────────────────────────────────── */}
        <header
          className="shrink-0 flex items-center gap-3 px-4 sm:px-5 h-14"
          style={{
            borderBottom: "1px solid rgba(0,212,255,0.08)",
            background: "rgba(4,12,26,0.95)",
            backdropFilter: "blur(20px)"
          }}
        >
          {/* Mobile menu */}
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl transition-colors"
            style={{ border: "1px solid rgba(0,212,255,0.10)", color: "#334e68" }}
          >
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "#0a1f3c", border: "1px solid rgba(0,212,255,0.25)", boxShadow: "0 0 12px rgba(0,212,255,0.12)" }}>
              <Cpu size={15} style={{ color: "#00d4ff" }} />
            </div>
            <div>
              <div className="font-bold text-sm" style={{ color: "#e0f2fe", letterSpacing: "-0.01em" }}>CognitiveAI</div>
              <div className="font-tech text-[9px] tracking-widest" style={{ color: "#0d2a40" }}>NEURAL INTERFACE</div>
            </div>
          </div>

          {/* Breadcrumb */}
          {messages.length > 0 && (
            <div className="hidden sm:flex items-center gap-1.5 ml-2">
              <ChevronRight size={12} style={{ color: "#0d2040" }} />
              <span className="text-xs" style={{ color: "#1e3a5f" }}>
                {messages.length} {messages.length === 1 ? "message" : "messages"}
              </span>
            </div>
          )}

          {/* Right status */}
          <div className="ml-auto flex items-center gap-2">
            {/* Model badge */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-tech text-[10px] tracking-wider"
              style={{ background: `${modelInfo.color}10`, border: `1px solid ${modelInfo.color}30`, color: modelInfo.color }}
            >
              <span>{modelInfo.short}</span>
            </div>

            {/* Live status */}
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg"
              style={{ background: "rgba(0,212,255,0.04)", border: "1px solid rgba(0,212,255,0.08)" }}
            >
              {isLoading ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#f59e0b" }} />
                  <span className="font-tech text-[10px] tracking-wider" style={{ color: "#f59e0b" }}>PROCESSING</span>
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#00ff88", boxShadow: "0 0 6px #00ff8880" }} />
                  <span className="font-tech text-[10px] tracking-wider hidden sm:block" style={{ color: "#00ff88" }}>READY</span>
                </>
              )}
            </div>
          </div>
        </header>

        {/* ── Ambient glow ──────────────────────────────── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-125 h-125 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)" }} />
          <div className="absolute bottom-1/4 right-1/3 w-72 h-72 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(168,85,247,0.04) 0%, transparent 70%)" }} />
        </div>

        {/* ── Chat area ─────────────────────────────────── */}
        <div className="flex flex-col flex-1 min-h-0 relative" style={{ zIndex: 1 }}>
          {messages.length === 0 ? (
            <WelcomeScreen />
          ) : (
            <MessageList>
              {messages.map((msg, idx) => (
                <ChatMessage
                  key={idx}
                  message={msg}
                  isStreaming={isStreaming && idx === messages.length - 1 && msg.role === "assistant"}
                />
              ))}
              {isLoading && !isStreaming && <TypingIndicator />}
            </MessageList>
          )}

          {/* Error */}
          {error && (
            <div
              className="mx-4 sm:mx-6 mb-2 px-4 py-3 rounded-xl flex items-start gap-2.5 text-sm"
              style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.20)", color: "#fca5a5" }}
            >
              <AlertTriangle size={15} className="shrink-0 mt-0.5" style={{ color: "#ef4444" }} />
              <span className="flex-1 leading-relaxed">{error}</span>
              <button onClick={() => setError(null)} className="shrink-0 hover:opacity-70 transition-opacity">
                <X size={14} />
              </button>
            </div>
          )}

          {/* Input */}
          <ChatInput
            onSend={sendMessage}
            isLoading={isLoading}
            onStop={stopStreaming}
            onClear={clearChat}
            hasMessages={messages.length > 0}
          />
        </div>
      </div>
    </div>
  );
}
