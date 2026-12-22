"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

const SUGGESTIONS = [
  "Which category is an old phone charger?",
  "How is plastic recycled?",
  "How do I request a pickup?",
  "Give me tips to reduce waste",
];

export function Chat() {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, loading]);

  async function send(text) {
    const question = text.trim();
    if (!question || loading) return;
    const next = [...messages, { role: "user", text: question }];
    setMessages(next);
    setDraft("");
    setError("");
    setLoading(true);
    try {
      const { reply } = await api("/ai/chat", { method: "POST", body: { messages: next.slice(-12) } });
      setMessages([...next, { role: "model", text: reply }]);
    } catch (err) {
      // Put the question back so it can be sent again.
      setMessages(messages);
      setDraft(question);
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold">Waste assistant</h1>
        <p className="text-sm text-muted-foreground">Ask about waste categories, recycling and pickups. Answers are AI generated.</p>
      </div>
      <div role="log" aria-live="polite" className="flex h-[26rem] flex-col gap-3 overflow-y-auto rounded-xl border bg-muted/30 p-4 text-sm">
        {!messages.length && (
          <div className="m-auto flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => <Button key={s} variant="outline" size="sm" onClick={() => send(s)}>{s}</Button>)}
          </div>
        )}
        {messages.map((m, i) => (
          <p key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2 ${m.role === "user" ? "self-end bg-primary text-primary-foreground" : "self-start border bg-card"}`}>
            <span className="sr-only">{m.role === "user" ? "You: " : "Assistant: "}</span>{m.text}
          </p>
        ))}
        {loading && <p className="animate-pulse self-start rounded-2xl border bg-card px-4 py-2 text-muted-foreground">Thinking…</p>}
        <div ref={end} />
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className="flex gap-2">
        <input aria-label="Your question" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={1000}
          placeholder="Type your question…" className="min-w-0 flex-1 rounded-lg border bg-background px-3 py-2 text-sm" />
        <Button type="submit" disabled={loading || !draft.trim()}>Send</Button>
      </form>
    </>
  );
}
