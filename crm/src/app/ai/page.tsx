"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, Trash2, LoaderCircle, Sparkles } from "lucide-react";
import { apiRequest } from "@/lib/api";

interface ConversationMessage {
  role: "system" | "user" | "assistant";
  content: string;
  createdAt: string;
}

interface Conversation {
  _id: string;
  title: string;
  messages: ConversationMessage[];
}

export default function AIPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [conversationId, setConversationId] = useState<string>();
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const loadConversations = async () => {
    try {
      const data = await apiRequest<Conversation[]>("/ai/conversations");
      setConversations(data);
    } catch {
      setConversations([]);
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const openConversation = async (id: string) => {
    setConversationId(id);
    const data = await apiRequest<Conversation>(`/ai/conversations/${id}`);
    setMessages(data.messages.filter(message => message.role !== "system"));
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput("");
    setMessages(current => [...current, { role: "user", content: text, createdAt: new Date().toISOString() }]);
    setLoading(true);
    try {
      const data = await apiRequest<{ conversationId: string; answer: string }>(
        "/ai/chat",
        { method: "POST", body: JSON.stringify({ conversationId, message: text }) }
      );
      setConversationId(data.conversationId);
      setMessages(current => [...current, { role: "assistant", content: data.answer, createdAt: new Date().toISOString() }]);
      await loadConversations();
    } catch (error) {
      setMessages(current => [...current, {
        role: "assistant",
        content: error instanceof Error ? `Unable to answer: ${error.message}` : "Unable to answer.",
        createdAt: new Date().toISOString()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const removeConversation = async (id: string) => {
    await apiRequest(`/ai/conversations/${id}`, { method: "DELETE" });
    if (conversationId === id) {
      setConversationId(undefined);
      setMessages([]);
    }
    await loadConversations();
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" /> AI CRM Assistant
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">Ask authorized questions about leads, deals, tasks, and sales performance.</p>
      </div>

      <div className="grid min-h-[620px] grid-cols-1 md:grid-cols-[260px_1fr] overflow-hidden rounded-lg border border-border bg-card">
        <aside className="border-b md:border-b-0 md:border-r border-border p-3">
          <button
            onClick={() => { setConversationId(undefined); setMessages([]); }}
            className="mb-3 w-full rounded-md bg-primary px-3 py-2 text-xs font-semibold text-white"
          >
            New conversation
          </button>
          <div className="max-h-44 md:max-h-[530px] space-y-1 overflow-y-auto">
            {conversations.map(conversation => (
              <div key={conversation._id} className={`group flex items-center rounded-md ${conversationId === conversation._id ? "bg-primary/10" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
                <button onClick={() => openConversation(conversation._id)} className="min-w-0 flex-1 truncate px-3 py-2 text-left text-xs">
                  {conversation.title}
                </button>
                <button onClick={() => removeConversation(conversation._id)} className="mr-2 text-slate-400 opacity-60 hover:text-rose-500" aria-label="Delete conversation">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </aside>

        <section className="flex min-h-[500px] flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.length === 0 && (
              <div className="mx-auto mt-28 max-w-md text-center text-slate-500">
                <Bot className="mx-auto mb-3 h-8 w-8 text-primary" />
                <p className="text-sm font-semibold text-foreground">How can I help your sales team?</p>
                <p className="mt-1 text-xs">Try: “Show my pending follow-ups” or “Which leads need attention?”</p>
              </div>
            )}
            {messages.map((message, index) => (
              <div key={`${message.createdAt}-${index}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] whitespace-pre-wrap rounded-lg px-4 py-3 text-sm ${
                  message.role === "user"
                    ? "bg-primary text-white"
                    : "border border-border bg-slate-50 text-foreground dark:bg-slate-900/50"
                }`}>
                  {message.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <LoaderCircle className="h-4 w-4 animate-spin" /> Analyzing CRM data...
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="border-t border-border p-3">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={event => setInput(event.target.value)}
                onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); } }}
                placeholder="Ask about your CRM..."
                className="h-10 flex-1 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-primary"
              />
              <button onClick={sendMessage} disabled={loading || !input.trim()} className="h-10 w-10 rounded-md bg-primary text-white disabled:opacity-50" aria-label="Send message">
                <Send className="mx-auto h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
