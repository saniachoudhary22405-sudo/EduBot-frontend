// app/chat/page.js
"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { BASE_URL } from "@/lib/api";
import {
    Send,
    Bot,
    User,
    Loader2,
    ArrowLeft,
    Trash2,
    Copy,
    Check,
    Sparkles
} from "lucide-react";
import Link from "next/link";

export default function Chat() {
    const router = useRouter();
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState(null);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        // Check authentication
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
            return;
        }

        // Load chat history from localStorage
        const savedMessages = localStorage.getItem("chatHistory");
        if (savedMessages) {
            setMessages(JSON.parse(savedMessages));
        }

        // Focus input on load
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        // Save messages to localStorage
        if (messages.length > 0) {
            localStorage.setItem("chatHistory", JSON.stringify(messages));
        }

        // Scroll to bottom when new messages arrive
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim() || loading) return;

        const userMessage = input.trim();
        setInput("");
        setLoading(true);

        // Add user message to chat
        const updatedMessages = [...messages, {
            role: "user",
            content: userMessage,
            timestamp: new Date().toISOString()
        }];
        setMessages(updatedMessages);

        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${BASE_URL}/chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ message: userMessage })
            });

            const data = await res.json();

            // Add bot response to chat
            setMessages([
                ...updatedMessages,
                {
                    role: "bot",
                    content: data.reply || "Sorry, I couldn't process that request.",
                    timestamp: new Date().toISOString()
                }
            ]);
        } catch (error) {
            console.error("Chat error:", error);
            setMessages([
                ...updatedMessages,
                {
                    role: "bot",
                    content: "Sorry, there was an error connecting to the AI assistant. Please try again.",
                    timestamp: new Date().toISOString(),
                    isError: true
                }
            ]);
        } finally {
            setLoading(false);
            inputRef.current?.focus();
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const clearChat = () => {
        if (confirm("Are you sure you want to clear all messages?")) {
            setMessages([]);
            localStorage.removeItem("chatHistory");
        }
    };

    const copyToClipboard = (text, index) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const formatTime = (timestamp) => {
        if (!timestamp) return "";
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <Link href="/dashboard">
                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                                </button>
                            </Link>
                            <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center">
                                <Bot className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                                    AI Study Assistant
                                </h1>
                                <p className="text-xs text-gray-500">Here to help you learn</p>
                            </div>
                        </div>
                        {messages.length > 0 && (
                            <button
                                onClick={clearChat}
                                className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                                <span className="text-sm hidden sm:inline">Clear Chat</span>
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {/* Messages Container */}
            <div className="container mx-auto px-4 py-6 max-w-4xl">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col" style={{ height: "calc(100vh - 180px)" }}>
                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                        {messages.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-center">
                                <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-teal-600 rounded-full flex items-center justify-center mb-4">
                                    <Sparkles className="w-10 h-10 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">Welcome to AI Study Assistant!</h3>
                                <p className="text-gray-600 max-w-md">
                                    Ask me anything about your studies. I can help with:
                                </p>
                                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">📚 Homework help</span>
                                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">💡 Concept explanations</span>
                                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">✍️ Writing assistance</span>
                                    <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">🔍 Research guidance</span>
                                </div>
                                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500">Example questions:</p>
                                    <p className="text-sm text-indigo-600 mt-2">"Explain quantum mechanics in simple terms"</p>
                                    <p className="text-sm text-indigo-600">"How do I solve quadratic equations?"</p>
                                    <p className="text-sm text-indigo-600">"Help me write an essay outline"</p>
                                </div>
                            </div>
                        ) : (
                            messages.map((msg, index) => (
                                <div
                                    key={index}
                                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
                                >
                                    <div className={`flex gap-3 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === "user"
                                            ? "bg-indigo-600"
                                            : msg.isError
                                                ? "bg-red-600"
                                                : "bg-gradient-to-r from-green-600 to-teal-600"
                                            }`}>
                                            {msg.role === "user" ? (
                                                <User className="w-4 h-4 text-white" />
                                            ) : (
                                                <Bot className="w-4 h-4 text-white" />
                                            )}
                                        </div>
                                        <div>
                                            <div className={`rounded-lg p-3 ${msg.role === "user"
                                                ? "bg-indigo-600 text-white"
                                                : msg.isError
                                                    ? "bg-red-100 text-red-800"
                                                    : "bg-gray-100 text-gray-800"
                                                }`}>
                                                <p className="whitespace-pre-wrap">{msg.content}</p>
                                            </div>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-xs text-gray-400">
                                                    {formatTime(msg.timestamp)}
                                                </span>
                                                {msg.role === "bot" && !msg.isError && (
                                                    <button
                                                        onClick={() => copyToClipboard(msg.content, index)}
                                                        className="text-gray-400 hover:text-gray-600 transition-colors"
                                                        title="Copy response"
                                                    >
                                                        {copiedIndex === index ? (
                                                            <Check className="w-3 h-3" />
                                                        ) : (
                                                            <Copy className="w-3 h-3" />
                                                        )}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-full flex items-center justify-center">
                                        <Bot className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="bg-gray-100 rounded-lg p-3">
                                        <Loader2 className="w-5 h-5 animate-spin text-gray-500" />
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="border-t border-gray-200 p-4 bg-gray-50">
                        <div className="flex gap-3">
                            <textarea
                                ref={inputRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Ask me anything about your studies..."
                                className="flex-1 resize-none rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                rows="1"
                                style={{ minHeight: "44px", maxHeight: "120px" }}
                                disabled={loading}
                            />
                            <button
                                onClick={sendMessage}
                                disabled={!input.trim() || loading}
                                className="px-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {loading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        <span className="hidden sm:inline">Send</span>
                                    </>
                                )}
                            </button>
                        </div>
                        <p className="text-xs text-gray-400 text-center mt-2">
                            Press Enter to send, Shift+Enter for new line
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
} 