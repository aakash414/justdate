import { create } from "zustand";
import { Message } from "@/types/supabase/room";

export const LIMIT_MESSAGE = 10;

interface MessageState {
  page: Record<string, number>;
  hasMore: Record<string, boolean>;
  messages: Record<string, Message[]>;
  activeMatchId: string | null;
  setActiveMatch: (matchId: string) => void;
  addMessage: (matchId: string, message: Message) => void;
  setMessages: (matchId: string, messages: Message[], hasMore: boolean) => void;
  nextPage: (matchId: string) => void;
}

export const useMessage = create<MessageState>()((set) => ({
  page: {},
  hasMore: {},
  messages: {},
  activeMatchId: null,
  setActiveMatch: (matchId) => set(() => ({ activeMatchId: matchId })),

  setMessages: (matchId, messages, hasMore) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [matchId]: [...messages, ...(state.messages[matchId] || [])],
      },
      hasMore: {
        ...state.hasMore,
        [matchId]: hasMore,
      },
    })),

  nextPage: (matchId) =>
    set((state) => ({
      page: {
        ...state.page,
        [matchId]: (state.page[matchId] || 1) + 1,
      },
    })),

  addMessage: (matchId, newMessage) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [matchId]: [...(state.messages[matchId] || []), newMessage],
      },
    })),
}));
