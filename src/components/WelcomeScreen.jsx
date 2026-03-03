"use client";

import { Cpu, Zap, Code2, MessageSquare, Layers, Shield, Activity, Radio } from "lucide-react";

const CAPABILITIES = [
    { icon: <Zap size={15} />, label: "Real-time Streaming", desc: "Responses rendered token by token", color: "#00d4ff" },
    { icon: <Code2 size={15} />, label: "Code Intelligence", desc: "Syntax-highlighted code blocks", color: "#00ff88" },
    { icon: <Layers size={15} />, label: "Multi-model", desc: "GPT-4o, GPT-4o Mini, GPT-3.5", color: "#a855f7" },
    { icon: <MessageSquare size={15} />, label: "Context Memory", desc: "Full conversation history retained", color: "#f59e0b" },
    { icon: <Shield size={15} />, label: "Secure Backend", desc: "API key kept server-side only", color: "#10b981" },
    { icon: <Radio size={15} />, label: "Abort Support", desc: "Stop generation mid-stream", color: "#ef4444" },
];

function HexGrid() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
            {[...Array(30)].map((_, i) => (
                <div
                    key={i}
                    className="absolute w-16 h-16 border border-cyan-500/5 rotate-45"
                    style={{
                        left: `${(i % 6) * 18 - 4}%`,
                        top: `${Math.floor(i / 6) * 22 - 5}%`,
                        animationDelay: `${i * 0.15}s`,
                    }}
                />
            ))}
        </div>
    );
}

export function WelcomeScreen() {
    return (
        <div className="relative flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-10 text-center overflow-hidden">
            <HexGrid />

            {/* Glow orbs */}
            <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl float-glow pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl float-glow pointer-events-none" style={{ animationDelay: "3s" }} />

            <div className="relative z-10 flex flex-col items-center max-w-2xl w-full">
                {/* Logo */}
                <div className="relative mb-6">
                    <div className="relative w-24 h-24 rounded-2xl flex items-center justify-center">
                        {/* Outer ring */}
                        <div className="absolute inset-0 rounded-2xl border border-cyan-500/30 border-neon-pulse" />
                        <div className="absolute inset-2 rounded-xl border border-cyan-500/15" />
                        {/* Core */}
                        <div className="w-16 h-16 rounded-xl bg-[#0a1f3c] border border-cyan-500/40 flex items-center justify-center shadow-lg"
                            style={{ boxShadow: "0 0 30px rgba(0,212,255,0.18), 0 0 60px rgba(0,212,255,0.07)" }}>
                            <Cpu size={28} className="text-cyan-400" />
                        </div>
                        {/* Corner accents */}
                        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400/70 rounded-tl-lg" />
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400/70 rounded-tr-lg" />
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-400/70 rounded-bl-lg" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400/70 rounded-br-lg" />
                    </div>
                    {/* Ping */}
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-40" />
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-500 border border-cyan-300/50" />
                    </span>
                </div>

                {/* Heading */}
                <div className="mb-1 font-tech text-xs tracking-[0.3em] text-cyan-500/70 uppercase">System Online · v2.0</div>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
                    <span className="text-white">Cognitive</span>
                    <span className="text-glow-cyan" style={{ color: "#00d4ff" }}>AI</span>
                </h1>
                <p className="text-[#7dd3fc]/70 text-sm sm:text-base max-w-md leading-relaxed mb-8">
                    Next-generation conversational intelligence. Powered by OpenAI GPT — engineered for speed, precision and depth.
                </p>

                {/* Divider */}
                <div className="flex items-center gap-3 w-full max-w-xs mb-8">
                    <div className="flex-1 h-px bg-linear-to-r from-transparent to-cyan-500/30" />
                    <span className="font-tech text-xs text-cyan-600/60 tracking-widest">CAPABILITIES</span>
                    <div className="flex-1 h-px bg-linear-to-l from-transparent to-cyan-500/30" />
                </div>

                {/* Feature grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full">
                    {CAPABILITIES.map((c, i) => (
                        <div
                            key={i}
                            className="group glass glass-hover rounded-xl px-3 py-3 text-left cursor-default transition-all duration-300 hover:-translate-y-0.5"
                            style={{ "--accent": c.color }}
                        >
                            <div className="flex items-center gap-2 mb-1.5">
                                <span style={{ color: c.color }} className="opacity-80 group-hover:opacity-100 transition-opacity">{c.icon}</span>
                                <span className="text-xs font-semibold text-[#e0f2fe]/80">{c.label}</span>
                            </div>
                            <p className="text-[10px] text-[#334e68] leading-relaxed">{c.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Bottom hint */}
                <div className="mt-8 flex items-center gap-2 font-tech text-[11px] text-cyan-800/60">
                    <Activity size={12} className="text-cyan-600/50" />
                    <span>Type a message below or select a suggested prompt to begin</span>
                </div>
            </div>
        </div>
    );
}
