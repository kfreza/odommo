"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Droplet, RotateCcw, SendHorizontal, SquarePen, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { useChat } from "../hooks/useChat";

const MAX_LENGTH = 500; // the server has the same limit

const SUGGESTIONS = [
  "Who can donate blood?",
  "How do I prepare for donating?",
  "What should I do after donating?",
  "রক্ত দিলে কি শরীর দুর্বল হয়?",
];

const Bubble = ({ role, children }: { role: "user" | "assistant"; children: string }) => (
  <p className={cn("cs_chat_bubble", role === "user" ? "cs_chat_bubble_user" : "cs_chat_bubble_assistant")}>
    {children}
  </p>
);

type ChatPanelProps = {
  chat: ReturnType<typeof useChat>;
  onClose: () => void;
};

export const ChatPanel = ({ chat, onClose }: ChatPanelProps) => {
  const { messages, ask, isPending, errorMessage, retry, clear } = chat;
  const [question, setQuestion] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Keep the newest message in view
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, isPending, errorMessage]);

  const send = (text: string) => {
    if (!text.trim() || isPending) return;
    ask(text);
    setQuestion("");
    inputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(question);
  };

  const handleInputKey = (event: KeyboardEvent) => {
    // Enter sends, Shift+Enter makes a new line. While a Bangla keyboard is composing, Enter only picks the word.
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send(question);
    }
  };

  return (
    <section
      role="dialog"
      aria-label="Blood donation assistant"
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="cs_chat_panel"
    >
      <header className="flex items-center gap-3 bg-(--cs_primary_color) px-4 py-3 text-white">
        <Droplet className="size-6 shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 className="font-heading font-semibold text-white">Odommo assistant</h2>
          <p className="text-xs text-red-100">Ask about blood donation, in Bangla or English</p>
        </div>
        {messages.length > 0 && (
          <button type="button" onClick={clear} className="cs_chat_header_btn" aria-label="New chat" title="New chat">
            <SquarePen className="size-4" />
          </button>
        )}
        <button type="button" onClick={onClose} className="cs_chat_header_btn" aria-label="Close chat" title="Close">
          <X className="size-5" />
        </button>
      </header>

      <div ref={listRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
        <Bubble role="assistant">
          Hello! I can answer questions about donating blood and using Odommo. What would you like to know?
        </Bubble>
        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((item) => (
              <button key={item} type="button" onClick={() => send(item)} className="cs_btn_small py-2 text-left whitespace-normal">
                {item}
              </button>
            ))}
          </div>
        )}
        {messages.map((message, index) => (
          <Bubble key={index} role={message.role}>
            {message.content}
          </Bubble>
        ))}
        {isPending && (
          <p className="cs_chat_bubble cs_chat_bubble_assistant flex gap-1" role="status">
            <span className="sr-only">The assistant is typing</span>
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                className="size-2 animate-bounce rounded-full bg-(--cs_body_color) motion-reduce:animate-none"
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
          </p>
        )}
        {errorMessage && !isPending && (
          <div role="alert" className="text-sm">
            <p className="text-destructive">{errorMessage}</p>
            <button type="button" onClick={retry} className="cs_btn_small mt-2">
              <RotateCcw className="size-3.5" /> Try again
            </button>
          </div>
        )}
      </div>

      <form method="post" onSubmit={handleSubmit} className="border-t border-(--cs_border_color) p-3">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={handleInputKey}
            maxLength={MAX_LENGTH}
            rows={1}
            placeholder="Type your question"
            aria-label="Your question"
            className="field-sizing-content max-h-28 min-h-11 flex-1 resize-none rounded-xl border border-input px-3.5 py-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          <button
            type="submit"
            disabled={isPending || !question.trim()}
            className="cs_btn cs_btn_style_1 size-11 shrink-0 p-0"
            aria-label="Send"
          >
            <SendHorizontal className="size-4" />
          </button>
        </div>
        <p className="mt-2 text-xs">
          AI can make mistakes. For advice about your own health, talk to a doctor. Please do not share personal details.
        </p>
      </form>
    </section>
  );
};
