import { publicApiClient, type ApiResponse } from "@/lib/api-client";

export type ChatMessage = { role: "user" | "assistant"; content: string };

// The server allows 20 messages; older ones are dropped, starting from a question
const MAX_HISTORY = 19;

export const askAssistant = async (messages: ChatMessage[]) => {
  const recent = messages.slice(-MAX_HISTORY);
  const history = recent.slice(recent.findIndex((message) => message.role === "user"));
  const response = await publicApiClient.post<ApiResponse<{ reply: string }>>("/chat", { messages: history });
  return response.data.data.reply;
};
