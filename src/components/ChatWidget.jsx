import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ChatWidget() {
    const { token } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem("chat_history");
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error(e);
            }
        }
        return [
            {
                role: "assistant",
                content:
                    "Hi! I'm Pisey, your travel assistant. Ask me about your saved itineraries, packing items, or budget estimates.",
            },
        ];
    });
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [copiedIdx, setCopiedIdx] = useState(null);
    const messagesEndRef = useRef(null);
    const textareaRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
            setTimeout(() => textareaRef.current?.focus(), 100);
        }
    }, [messages, isOpen]);

    useEffect(() => {
        if (!isOpen) return undefined;
        const onKeyDown = (e) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen]);

    useEffect(() => {
        localStorage.setItem("chat_history", JSON.stringify(messages));
    }, [messages]);

    const handleInputResize = () => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = "auto";
            textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
        }
    };

    const handleCopy = async (text, idx) => {
        const value = String(text || "");
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(value);
            } else {
                const ta = document.createElement("textarea");
                ta.value = value;
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
            }
            setCopiedIdx(idx);
            setTimeout(() => setCopiedIdx((current) => (current === idx ? null : current)), 1600);
        } catch (err) {
            console.error("Copy failed:", err);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend(e);
        }
    };

    const handleSend = async (e) => {
        e?.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMsg = { role: "user", content: input.trim() };
        const newMessages = [...messages, userMsg];

        setMessages(newMessages);
        setInput("");
        setIsLoading(true);
        if (textareaRef.current) textareaRef.current.style.height = "auto";

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
                }),
            });

            if (!response.ok) throw new Error("Failed to get response");

            const result = await response.json();

            if (result.status === "success") {
                setMessages((prev) => [...prev, { role: "assistant", content: result.data.reply }]);
            } else {
                setMessages((prev) => [
                    ...prev,
                    { role: "assistant", content: "Sorry, I ran into an error processing your request." },
                ]);
            }
        } catch (error) {
            console.error("Chat error:", error);
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "Network error. Please try again." },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const markdownOverrides = {
        h1: (p) => <h1 className="text-sm font-bold" {...p} />,
        h2: (p) => <h2 className="text-sm font-semibold" {...p} />,
        h3: (p) => <h3 className="text-[13px] font-semibold" {...p} />,
        p: (p) => <p {...p} />,
        strong: (p) => <strong className="font-semibold text-(--color-text-primary)" {...p} />,
        em: (p) => <em className="text-(--color-text-secondary)" {...p} />,
        a: (p) => (
            <a
                className="text-(--color-link-interactive) underline break-all"
                target="_blank"
                rel="noopener noreferrer"
                {...p}
            />
        ),
        ul: (p) => <ul className="list-disc pl-5 flex flex-col gap-1 marker:text-(--color-primary-blue-light)" {...p} />,
        ol: (p) => <ol className="list-decimal pl-5 flex flex-col gap-1 marker:text-(--color-primary-blue-light)" {...p} />,
        li: (p) => <li className="pl-0.5" {...p} />,
        blockquote: (p) => (
            <blockquote className="rounded-md bg-(--color-white-alpha-10) px-3 py-1.5 text-(--color-text-secondary)" {...p} />
        ),
        hr: () => <hr className="border-(--color-border-secondary) my-1" />,
        code: (p) => <code className="bg-white/10 rounded px-1 text-[12px]" {...p} />,
        pre: (p) => <pre className="bg-black/35 rounded-lg p-3 overflow-x-auto my-1" {...p} />,
        table: (p) => <table className="w-full text-[12px] border-collapse my-1 tabular-nums" {...p} />,
        th: (p) => (
            <th
                className="border border-(--color-border-secondary) bg-(--color-bg-secondary) px-2 py-1 text-left font-semibold"
                {...p}
            />
        ),
        td: (p) => <td className="border border-(--color-border-secondary) px-2 py-1 align-top" {...p} />,
    };

    const renderMessageContent = (content) => (
        <div className="flex flex-col gap-1.5">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownOverrides}>
                {String(content || "")}
            </ReactMarkdown>
        </div>
    );

    return (
        <div className="fixed bottom-5 right-5 z-[120] flex flex-col items-end pointer-events-none">
            {/* Chat Window */}
            <div
                aria-hidden={!isOpen}
                className={`pointer-events-auto absolute bottom-16 right-0 origin-bottom-right transition-all duration-200 ease-out ${
                    isOpen
                        ? "opacity-100 scale-100 translate-y-0 visible"
                        : "opacity-0 scale-95 translate-y-2 invisible"
                }`}
            >
                <div className="w-[min(380px,calc(100vw-2.5rem))] h-[min(520px,100dvh-8rem)] flex flex-col overflow-hidden rounded-2xl border border-(--color-border-primary) bg-(--color-bg-secondary) shadow-(--shadow-lg)">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-(--color-border-secondary) bg-(--color-bg-card) px-4 py-3 text-(--color-text-primary)">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--color-primary-blue-subtle) text-(--color-primary-blue-light)">
                                <i className="fi fi-rr-comment-alt flex items-center text-sm" aria-hidden="true" />
                            </span>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold leading-tight">Pisey</span>
                                <span className="text-[11px] text-(--color-text-muted)">Trip assistant</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() =>
                                    setMessages([
                                        { role: "assistant", content: "Chat cleared. How can I help with your trip?" },
                                    ])
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-lg text-(--color-text-muted) transition-colors hover:bg-(--color-white-alpha-10) hover:text-rose-400 cursor-pointer"
                                title="Clear chat"
                                aria-label="Clear chat history"
                            >
                                <i className="fi fi-rr-trash flex items-center text-xs" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="flex h-8 w-8 items-center justify-center rounded-lg text-(--color-text-muted) transition-colors hover:bg-(--color-white-alpha-10) hover:text-(--color-text-primary) cursor-pointer"
                                aria-label="Close Pisey assistant"
                            >
                                <i className="fi fi-rr-cross-small flex items-center text-lg" aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`group/msg flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                                        msg.role === "user"
                                            ? "bg-(--color-primary-blue) text-white rounded-br-sm"
                                            : "border border-(--color-border-secondary) bg-(--color-bg-card) text-(--color-text-primary) rounded-bl-sm"
                                    }`}
                                >
                                    {renderMessageContent(msg.content)}
                                </div>
                                {msg.role === "assistant" && (
                                    <button
                                        type="button"
                                        onClick={() => handleCopy(msg.content, idx)}
                                        title={copiedIdx === idx ? "Copied" : "Copy reply"}
                                        aria-label={copiedIdx === idx ? "Reply copied" : "Copy reply"}
                                        className={`self-center ml-1.5 shrink-0 flex h-6 w-6 items-center justify-center rounded-md transition-opacity cursor-pointer ${
                                            copiedIdx === idx
                                                ? "text-emerald-400 opacity-100"
                                                : "text-(--color-text-muted) opacity-0 group-hover/msg:opacity-100 focus-visible:opacity-100 hover:text-(--color-text-primary)"
                                        }`}
                                    >
                                        <i
                                            className={`flex items-center justify-center leading-none text-xs ${
                                                copiedIdx === idx ? "fi fi-rr-check" : "fi fi-rr-copy"
                                            }`}
                                            aria-hidden="true"
                                        />
                                    </button>
                                )}
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="rounded-2xl rounded-bl-sm border border-(--color-border-secondary) bg-(--color-bg-card) px-4 py-3 text-xs text-(--color-text-muted)">
                                    Thinking…
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form
                        onSubmit={handleSend}
                        className="flex items-end gap-2 border-t border-(--color-border-secondary) bg-(--color-bg-card) p-3"
                    >
                        <textarea
                            ref={textareaRef}
                            value={input}
                            onChange={(e) => {
                                setInput(e.target.value);
                                handleInputResize();
                            }}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask Pisey about your trips…"
                            aria-label="Message Pisey"
                            className="flex-1 max-h-[120px] resize-none overflow-hidden rounded-xl border border-(--color-input-border) bg-(--color-input-bg) px-3.5 py-2.5 text-[13px] text-(--color-text-primary) placeholder:text-(--color-input-placeholder) outline-none transition-colors focus:border-(--color-primary-blue-light)"
                            disabled={isLoading}
                            rows={1}
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isLoading}
                            aria-label="Send message"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--color-primary-blue) text-white transition-colors hover:bg-(--color-primary-blue-hover) disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                        >
                            <i className="fi fi-rr-paper-plane flex items-center text-sm" aria-hidden="true" />
                        </button>
                    </form>
                </div>
            </div>

            {/* Quiet, grounded toggle pill */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? "Close Pisey assistant" : "Open Pisey trip assistant"}
                aria-expanded={isOpen}
                className={`pointer-events-auto flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium shadow-(--shadow-md) transition-colors cursor-pointer ${
                    isOpen
                        ? "border-(--color-border-primary) bg-(--color-bg-card) text-(--color-text-primary)"
                        : "border-(--color-border-primary) bg-(--color-bg-card) text-(--color-text-primary) hover:border-(--color-primary-blue-light)"
                }`}
            >
                <i
                    className={`fi flex items-center text-sm ${
                        isOpen ? "fi-rr-cross-small text-(--color-text-secondary)" : "fi-rr-comment-alt text-(--color-primary-blue-light)"
                    }`}
                    aria-hidden="true"
                />
                <span>{isOpen ? "Close" : "Ask Pisey"}</span>
            </button>
        </div>
    );
}
