"use client";

import { useState } from "react";
import { sendMessage } from "@/src/services/api";
import Message from "./Message";
import ChatInput from "./ChatInput";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "👋 Hello! I'm your AI Career Assistant. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = input;

    setInput("");
    setLoading(true);

    try {
      const data = await sendMessage(currentMessage);
       
      console.log("Response:", data);

      setMessages((prev) => [
        ...prev,
        
        {
          role: "assistant",
          text: data.reply,
          
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[600px] flex-col">
      {/* Chat Messages */}

      <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
        {messages.map((message, index) => (
          <Message key={index} role={message.role} text={message.text} />
        ))}

        {loading && (
          <div className="flex justify-start mb-4">
            <div className="rounded-2xl bg-white border shadow-md px-4 py-3">
              <span className="animate-pulse">🤖 Thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}

      <ChatInput
        input={input}
        setInput={setInput}
        handleSend={handleSend}
        loading={loading}
      />
    </div>
  );
}
