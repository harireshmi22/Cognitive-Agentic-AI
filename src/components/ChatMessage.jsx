"use client";

import { useRef, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, User, Copy, Check, Terminal } from "lucide-react";

// ─── Copy button ───────────────────────────────────────────
function CopyButton({ text }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };
    return (
        <button
            onClick={copy}
            className="flex items-center gap-1 px-2 py-1 rounded font-tech text-[10px] transition-all duration-200"
            style={{
                color: copied ? "#00ff88" : "#334e68",
                background: copied ? "rgba(0,255,136,0.08)" : "rgba(0,0,0,0.3)",
                border: `1px solid ${copied ? "rgba(0,255,136,0.25)" : "rgba(0,212,255,0.10)"}`
            }}
        >
            {copied ? <Check size={10} /> : <Copy size={10} />}
            {copied ? "Copied" : "Copy"}
        </button>
    );
}

// ─── Markdown renderer ─────────────────────────────────────
function MarkdownContent({ content }) {
    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
                code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || "");
                    const codeText = String(children).replace(/\n$/, "");
                    if (!inline && match) {
                        return (
                            <div className="my-3 rounded-xl overflow-hidden"
                                style={{ border: "1px solid rgba(0,212,255,0.15)", background: "#020c18" }}>
                                {/* Code header */}
                                <div className="flex items-center justify-between px-4 py-2 border-b"
                                    style={{ background: "#040f1e", borderColor: "rgba(0,212,255,0.10)" }}>
                                    <div className="flex items-center gap-2">
                                        <Terminal size={11} style={{ color: "#00d4ff" }} />
                                        <span className="font-tech text-[10px] tracking-wider" style={{ color: "#00d4ff" }}>
                                            {match[1].toUpperCase()}
                                        </span>
                                    </div>
                                    <CopyButton text={codeText} />
                                </div>
                                {/* Code body */}
                                <pre className="p-4 overflow-x-auto scrollbar-thin" style={{ margin: 0 }}>
                                    <code className="font-tech text-[12px] leading-relaxed" style={{ color: "#00ff88" }} {...props}>
                                        {codeText}
                                    </code>
                                </pre>
                            </div>
                        );
                    }
                    return (
                        <code
                            className="font-tech text-[12px] px-1.5 py-0.5 rounded"
                            style={{
                                color: "#00d4ff",
                                background: "rgba(0,212,255,0.06)",
                                border: "1px solid rgba(0,212,255,0.12)"
                            }}
                            {...props}
                        >
                            {children}
                        </code>
                    );
                },
                p({ children }) { return <p className="mb-2 last:mb-0 leading-relaxed text-[#bfe9fc]">{children}</p>; },
                ul({ children }) { return <ul className="mb-2 ml-4 list-disc space-y-1">{children}</ul>; },
                ol({ children }) { return <ol className="mb-2 ml-4 list-decimal space-y-1">{children}</ol>; },
                li({ children }) { return <li className="leading-relaxed text-[#bfe9fc]">{children}</li>; },
                h1({ children }) { return <h1 className="text-lg font-bold mb-2" style={{ color: "#e0f2fe" }}>{children}</h1>; },
                h2({ children }) { return <h2 className="text-base font-semibold mb-2" style={{ color: "#e0f2fe" }}>{children}</h2>; },
                h3({ children }) { return <h3 className="text-sm font-semibold mb-1" style={{ color: "#bfe9fc" }}>{children}</h3>; },
                blockquote({ children }) {
                    return (
                        <blockquote className="pl-3 my-2 italic"
                            style={{ borderLeft: "2px solid rgba(0,212,255,0.40)", color: "rgba(0,212,255,0.70)" }}>
                            {children}
                        </blockquote>
                    );
                },
                strong({ children }) { return <strong className="font-semibold" style={{ color: "#e0f2fe" }}>{children}</strong>; },
                a({ href, children }) {
                    return (
                        <a href={href} target="_blank" rel="noopener noreferrer"
                            style={{ color: "#00d4ff" }}
                            className="hover:opacity-80 underline underline-offset-2 transition-opacity">
                            {children}
                        </a>
                    );
                },
                table({ children }) {
                    return (
                        <div className="overflow-x-auto my-3">
                            <table className="text-xs w-full border-collapse" style={{ borderColor: "rgba(0,212,255,0.10)" }}>
                                {children}
                            </table>
                        </div>
                    );
                },
                th({ children }) {
                    return <th className="px-3 py-2 text-left font-tech text-[10px] tracking-wider" style={{ background: "#040f1e", color: "#00d4ff", border: "1px solid rgba(0,212,255,0.10)" }}>{children}</th>;
                },
                td({ children }) {
                    return <td className="px-3 py-2" style={{ color: "#7dd3fc", border: "1px solid rgba(0,212,255,0.07)" }}>{children}</td>;
                },
            }}
        >
            {content}
        </ReactMarkdown>
    );
}

// ─── Timestamp ─────────────────────────────────────────────
function Timestamp() {
    const now = new Date();
    return (
        <span className="font-tech text-[9px] text-[#1e3a5f]">
            {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
    );
}

// ─── Message bubble ─────────────────────────────────────────
export function ChatMessage({ message, isStreaming }) {
    const isUser = message.role === "user";

    return (
        <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"} group items-end`}>
            {/* Avatar */}
            <div className="shrink-0 mb-1">
                {isUser ? (
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{
                            background: "linear-gradient(135deg, #1d4ed8, #0891b2)",
                            boxShadow: "0 0 12px rgba(0,212,255,0.20)"
                        }}>
                        <User size={15} className="text-white" />
                    </div>
                ) : (
                    <div className="relative w-8 h-8">
                        <div className="absolute inset-0 rounded-xl border" style={{ borderColor: "rgba(0,212,255,0.25)" }} />
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#081120" }}>
                            <Bot size={15} style={{ color: "#00d4ff" }} />
                        </div>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className={`flex flex-col gap-1 max-w-[78%] sm:max-w-[72%] ${isUser ? "items-end" : "items-start"}`}>
                {/* Label */}
                <div className={`flex items-center gap-2 px-1 ${isUser ? "flex-row-reverse" : ""}`}>
                    <span className="font-tech text-[10px] tracking-wider" style={{ color: isUser ? "#7dd3fc" : "#00d4ff" }}>
                        {isUser ? "YOU" : "COGNITIVE·AI"}
                    </span>
                    <Timestamp />
                </div>

                {/* Bubble */}
                {isUser ? (
                    <div
                        className="px-4 py-3 rounded-2xl rounded-br-sm text-sm leading-relaxed"
                        style={{
                            background: "linear-gradient(135deg, #1e3a8a, #0c4a6e)",
                            border: "1px solid rgba(0,212,255,0.20)",
                            color: "#e0f2fe",
                            boxShadow: "0 0 16px rgba(0,130,200,0.12)"
                        }}
                    >
                        <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                ) : (
                    <div
                        className="px-4 py-3 rounded-2xl rounded-bl-sm text-sm"
                        style={{
                            background: "#081120",
                            border: "1px solid rgba(0,212,255,0.12)",
                            color: "#bfe9fc",
                        }}
                    >
                        <MarkdownContent content={message.content} />
                        {isStreaming && (
                            <span
                                className="cursor-blink inline-block w-2 h-[14px] rounded-sm ml-0.5"
                                style={{ background: "#00d4ff", opacity: 0.8 }}
                            />
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

// ─── Typing indicator ───────────────────────────────────────
export function TypingIndicator() {
    return (
        <div className="flex gap-3 items-end">
            <div className="relative w-8 h-8 shrink-0">
                <div className="absolute inset-0 rounded-xl border" style={{ borderColor: "rgba(0,212,255,0.25)" }} />
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#081120" }}>
                    <Bot size={15} style={{ color: "#00d4ff" }} />
                </div>
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm" style={{ background: "#081120", border: "1px solid rgba(0,212,255,0.12)" }}>
                <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full animate-bounce"
                            style={{ background: "#00d4ff", animationDelay: `${i * 150}ms` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

// ─── Message list wrapper ───────────────────────────────────
export function MessageList({ children }) {
    const bottomRef = useRef(null);
    useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [children]);
    return (
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-10 py-6 space-y-5 scrollbar-thin">
            <div className="max-w-3xl mx-auto space-y-5">
                {children}
                <div ref={bottomRef} />
            </div>
        </div>
    );
}

