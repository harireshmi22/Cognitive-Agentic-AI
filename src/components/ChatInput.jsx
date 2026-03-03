"use client";

import { useState, useRef, useCallback } from "react";
import { Send, Square, Trash2, Zap, Code2, Brain, MessageSquare, Keyboard } from "lucide-react";

const PROMPTS = [
    { icon: <Zap size={12} />, text: "Explain quantum computing", color: "#00d4ff" },
    { icon: <Code2 size={12} />, text: "Write a Python REST API", color: "#00ff88" },
    { icon: <Brain size={12} />, text: "How does neural network work?", color: "#a855f7" },
    { icon: <MessageSquare size={12} />, text: "Best practices for React apps", color: "#f59e0b" },
];

export function ChatInput({ onSend, isLoading, onStop, onClear, hasMessages }) {
    const [input, setInput] = useState("");
    const textareaRef = useRef(null);
    const charLimit = 4000;

    const handleSubmit = useCallback(
        (e) => {
            e?.preventDefault();
            const trimmed = input.trim();
            if (!trimmed || isLoading) return;
            onSend(trimmed);
            setInput("");
            if (textareaRef.current) textareaRef.current.style.height = "auto";
        },
        [input, isLoading, onSend]
    );

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(); }
    };

    const handleChange = (e) => {
        if (e.target.value.length > charLimit) return;
        setInput(e.target.value);
        const el = textareaRef.current;
        if (el) { el.style.height = "auto"; el.style.height = Math.min(el.scrollHeight, 180) + "px"; }
    };

    const charPct = (input.length / charLimit) * 100;
    const charWarning = input.length > charLimit * 0.85;

    return (
        <div
            className="shrink-0 px-4 sm:px-6 pt-3 pb-4"
            style={{ borderTop: "1px solid rgba(0,212,255,0.08)", background: "rgba(4,12,26,0.92)", backdropFilter: "blur(20px)" }}
        >
            {/* Suggested prompts */}
            {!hasMessages && (
                <div className="flex flex-wrap gap-2 mb-3 justify-center max-w-3xl mx-auto">
                    {PROMPTS.map((p, i) => (
                        <button
                            key={i}
                            onClick={() => { setInput(p.text); textareaRef.current?.focus(); }}
                            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all duration-200"
                            style={{
                                color: "#334e68",
                                background: "rgba(0,212,255,0.04)",
                                border: "1px solid rgba(0,212,255,0.10)",
                            }}
                            onMouseEnter={e => { e.currentTarget.style.color = p.color; e.currentTarget.style.borderColor = p.color + "40"; e.currentTarget.style.background = p.color + "0a"; }}
                            onMouseLeave={e => { e.currentTarget.style.color = "#334e68"; e.currentTarget.style.borderColor = "rgba(0,212,255,0.10)"; e.currentTarget.style.background = "rgba(0,212,255,0.04)"; }}
                        >
                            <span style={{ color: p.color }}>{p.icon}</span>
                            {p.text}
                        </button>
                    ))}
                </div>
            )}

            {/* Input row */}
            <div className="flex items-end gap-2 max-w-3xl mx-auto">
                {/* Clear */}
                {hasMessages && (
                    <button
                        onClick={onClear}
                        disabled={isLoading}
                        title="Clear chat"
                        className="shrink-0 w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200 disabled:opacity-30"
                        style={{ border: "1px solid rgba(0,212,255,0.10)", background: "transparent", color: "#1e3a5f" }}
                        onMouseEnter={e => { e.currentTarget.style.color = "#ef4444"; e.currentTarget.style.borderColor = "rgba(239,68,68,0.30)"; }}
                        onMouseLeave={e => { e.currentTarget.style.color = "#1e3a5f"; e.currentTarget.style.borderColor = "rgba(0,212,255,0.10)"; }}
                    >
                        <Trash2 size={15} />
                    </button>
                )}

                {/* Textarea wrapper */}
                <div
                    className="flex-1 relative rounded-2xl transition-all duration-200 input-neon"
                    style={{ border: "1px solid rgba(0,212,255,0.15)", background: "#081120" }}
                >
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask anything… (Shift+Enter for new line)"
                        rows={1}
                        className="w-full px-4 py-3 pr-12 bg-transparent text-sm resize-none outline-none leading-relaxed"
                        style={{ color: "#e0f2fe", caretColor: "#00d4ff" }}
                    />
                    {/* Char counter */}
                    {input.length > 0 && (
                        <div className="absolute bottom-2.5 right-3 font-tech text-[9px]" style={{ color: charWarning ? "#f59e0b" : "#1e3a5f" }}>
                            {input.length}/{charLimit}
                        </div>
                    )}
                    {/* Progress bar */}
                    {input.length > 0 && (
                        <div className="absolute bottom-0 left-4 right-4 h-px rounded-full overflow-hidden" style={{ background: "rgba(0,212,255,0.05)" }}>
                            <div
                                className="h-full rounded-full transition-all duration-200"
                                style={{
                                    width: `${charPct}%`,
                                    background: charWarning ? "#f59e0b" : "#00d4ff",
                                    opacity: 0.5
                                }}
                            />
                        </div>
                    )}
                </div>

                {/* Send / Stop */}
                {isLoading ? (
                    <button
                        onClick={onStop}
                        title="Stop generating"
                        className="shrink-0 w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200"
                        style={{ background: "rgba(239,68,68,0.10)", border: "1px solid rgba(239,68,68,0.25)", color: "#ef4444" }}
                        onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.18)"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "rgba(239,68,68,0.10)"; }}
                    >
                        <Square size={14} fill="currentColor" />
                    </button>
                ) : (
                    <button
                        onClick={handleSubmit}
                        disabled={!input.trim()}
                        title="Send (Enter)"
                        className="shrink-0 w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200 disabled:opacity-25 disabled:cursor-not-allowed"
                        style={{
                            background: input.trim() ? "linear-gradient(135deg, #0891b2, #1d4ed8)" : "#081120",
                            border: `1px solid ${input.trim() ? "rgba(0,212,255,0.40)" : "rgba(0,212,255,0.10)"}`,
                            boxShadow: input.trim() ? "0 0 16px rgba(0,212,255,0.18)" : "none",
                            color: "white"
                        }}
                    >
                        <Send size={15} />
                    </button>
                )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-center gap-3 mt-2.5 max-w-3xl mx-auto">
                <div className="flex items-center gap-1">
                    <Keyboard size={10} style={{ color: "#0d2040" }} />
                    <span className="font-tech text-[10px]" style={{ color: "#0d2040" }}>Enter to send · Shift+Enter for newline</span>
                </div>
                <span className="font-tech text-[10px]" style={{ color: "#0d2040" }}>· AI may produce errors, verify outputs</span>
            </div>
        </div>
    );
}
