"use client";

import { Cpu, Zap, Bot, KeyRound, Layers, ChevronRight, Terminal, Flame, Star, Sparkles } from "lucide-react";

const MODELS = [
    {
        id: "qwen/qwen-2.5-72b-instruct:free",
        label: "Qwen 2.5 72B",
        badge: "BEST",
        desc: "Top-rated free model, 72B params",
        icon: <Star size={14} />,
        accent: "#00d4ff",
        tokens: "128K ctx",
    },
    {
        id: "meta-llama/llama-3.1-8b-instruct:free",
        label: "Llama 3.1 8B",
        badge: "FAST",
        desc: "Meta's fast & capable Llama 3.1",
        icon: <Zap size={14} />,
        accent: "#f59e0b",
        tokens: "131K ctx",
    },
    {
        id: "google/gemma-2-9b-it:free",
        label: "Gemma 2 9B",
        badge: "FREE",
        desc: "Google's Gemma 2 instruction model",
        icon: <Sparkles size={14} />,
        accent: "#a855f7",
        tokens: "8K ctx",
    },
    {
        id: "mistralai/mistral-7b-instruct:free",
        label: "Mistral 7B",
        badge: "LIGHT",
        desc: "Efficient & reliable instruction model",
        icon: <Flame size={14} />,
        accent: "#10b981",
        tokens: "32K ctx",
    },
];

function SidebarSection({ title, children }) {
    return (
        <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-3 rounded-full bg-cyan-500/70" />
                <span className="font-tech text-[10px] tracking-[0.2em] text-cyan-600/80 uppercase">{title}</span>
            </div>
            {children}
        </div>
    );
}

export function Sidebar({ model, onModelChange }) {
    return (
        <aside className="hidden lg:flex flex-col w-72 border-r bg-[#040c1a]/95 backdrop-blur-xl shrink-0 h-screen"
            style={{ borderColor: "rgba(0,212,255,0.10)" }}>

            {/* Top logo bar */}
            <div className="px-5 py-5 border-b" style={{ borderColor: "rgba(0,212,255,0.08)" }}>
                <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-xl border border-cyan-500/30" />
                        <div className="w-8 h-8 rounded-lg bg-[#0a1f3c] flex items-center justify-center"
                            style={{ boxShadow: "0 0 16px rgba(0,212,255,0.2)" }}>
                            <Cpu size={16} className="text-cyan-400" />
                        </div>
                    </div>
                    <div>
                        <div className="font-bold text-[#e0f2fe] text-base leading-none tracking-tight">CognitiveAI</div>
                        <div className="font-tech text-[10px] text-cyan-600/70 mt-0.5 tracking-wider">NEURAL INTERFACE v2.0</div>
                    </div>
                </div>

                {/* Status bar */}
                <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#081120] border" style={{ borderColor: "rgba(0,212,255,0.08)" }}>
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-50" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                    </span>
                    <span className="font-tech text-[10px] text-green-400/80 tracking-wider">SYSTEM ONLINE</span>
                    <span className="ml-auto font-tech text-[10px] text-cyan-900">OpenRouter API</span>
                </div>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1 scrollbar-thin">

                <SidebarSection title="AI Model">
                    <div className="space-y-2">
                        {MODELS.map((m) => {
                            const active = model === m.id;
                            return (
                                <button
                                    key={m.id}
                                    onClick={() => onModelChange(m.id)}
                                    className={`w-full group text-left px-3 py-3 rounded-xl border transition-all duration-200
                    ${active
                                            ? "bg-[#0a1f3c] border-cyan-500/30"
                                            : "bg-transparent border-transparent hover:bg-[#081120] hover:border-cyan-500/10"
                                        }`}
                                    style={active ? { boxShadow: `0 0 16px ${m.accent}18` } : {}}
                                >
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="flex items-center gap-2">
                                            <span style={{ color: active ? m.accent : "#334e68" }} className="transition-colors">{m.icon}</span>
                                            <span className={`text-sm font-semibold ${active ? "text-[#e0f2fe]" : "text-[#334e68] group-hover:text-[#7dd3fc]"} transition-colors`}>
                                                {m.label}
                                            </span>
                                        </div>
                                        <span
                                            className="font-tech text-[9px] px-1.5 py-0.5 rounded tracking-widest"
                                            style={{
                                                color: active ? m.accent : "#1e3a5f",
                                                background: active ? `${m.accent}18` : "#081120",
                                                border: `1px solid ${active ? m.accent + "40" : "#0d2040"}`
                                            }}
                                        >
                                            {m.badge}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] text-[#1e3a5f] group-hover:text-[#334e68] transition-colors">{m.desc}</span>
                                        <span className="font-tech text-[9px] text-[#1e3a5f]">{m.tokens}</span>
                                    </div>
                                    {active && (
                                        <div className="mt-2 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, ${m.accent}60, transparent)` }} />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </SidebarSection>

                <SidebarSection title="Quick Commands">
                    <div className="space-y-1">
                        {[
                            { label: "Explain this concept" },
                            { label: "Debug my code" },
                            { label: "Write a function" },
                            { label: "Summarize text" },
                        ].map((cmd, i) => (
                            <button
                                key={i}
                                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-[11px] text-[#334e68] hover:text-cyan-400 hover:bg-[#081120] border border-transparent hover:border-cyan-500/10 transition-all duration-150"
                            >
                                <Terminal size={10} className="shrink-0 opacity-50" />
                                {cmd.label}
                                <ChevronRight size={10} className="ml-auto opacity-30" />
                            </button>
                        ))}
                    </div>
                </SidebarSection>
            </div>

            {/* Bottom API key card */}
            <div className="px-4 pb-5">
                <div className="rounded-xl border p-4 bg-[#081120]" style={{ borderColor: "rgba(0,212,255,0.10)" }}>
                    <div className="flex items-center gap-2 mb-2">
                        <KeyRound size={12} className="text-cyan-600" />
                        <span className="font-tech text-[10px] tracking-widest text-cyan-700 uppercase">OpenRouter Config</span>
                    </div>
                    <p className="text-[11px] text-[#1e3a5f] leading-relaxed mb-3">
                        Set{" "}<code className="text-cyan-700 bg-[#040c1a] px-1 py-0.5 rounded font-tech">OPENROUTER_API_KEY</code>{" "}
                        in{" "}<code className="text-cyan-700 bg-[#040c1a] px-1 py-0.5 rounded font-tech">.env.local</code>
                    </p>
                    <a
                        href="https://openrouter.ai/keys"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-[11px] font-semibold text-cyan-500 border transition-all duration-200 hover:text-cyan-300 hover:bg-cyan-500/5"
                        style={{ borderColor: "rgba(0,212,255,0.20)" }}
                    >
                        <Layers size={11} />
                        Get Free API Key →
                    </a>
                </div>
            </div>
        </aside>
    );
}

// ── end of file ──
