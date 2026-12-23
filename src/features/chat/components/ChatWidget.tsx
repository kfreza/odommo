"use client";

import { useRef, useState } from "react";
import { MessageCircleQuestion } from "lucide-react";
import { useChat } from "../hooks/useChat";
import { ChatPanel } from "./ChatPanel";

// Floating button in the corner that opens the assistant. Closing keeps the conversation.
export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const chat = useChat();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <>
      {isOpen && <ChatPanel chat={chat} onClose={close} />}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close the assistant" : "Ask about blood donation"}
        className="cs_chat_button"
      >
        <MessageCircleQuestion className="size-6" />
      </button>
    </>
  );
};
