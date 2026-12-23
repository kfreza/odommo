import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { getErrorMessage } from "@/lib/api-client";
import { askAssistant, type ChatMessage } from "../chat.api";

// The conversation lives in memory only: it is gone after a reload and never stored
export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const { mutate, isPending, error, reset } = useMutation({
    mutationFn: askAssistant,
    onSuccess: (reply) => setMessages((current) => [...current, { role: "assistant", content: reply }]),
  });

  const ask = (question: string) => {
    const content = question.trim();
    if (!content || isPending) return;
    // After a failed question the new one takes its place, so two questions never follow each other
    const answered = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;
    const next: ChatMessage[] = [...answered, { role: "user", content }];
    setMessages(next);
    mutate(next);
  };

  return {
    messages,
    ask,
    isPending,
    errorMessage: error ? getErrorMessage(error) : null,
    retry: () => mutate(messages),
    clear: () => {
      setMessages([]);
      reset();
    },
  };
};
