import { create } from "zustand";
import { Message } from "@/types/supabase/room";

export const LIMIT_MESSAGE = 10;

interface MessageState {
  page: Record<string, number>;
  hasMore: Record<string, boolean>;
  messages: Record<string, Message[]>;
  activeRoomId: string | null;
  setActiveRoom: (roomId: string) => void;
  addMessage: (roomId: string, message: Message) => void;
  setMessages: (roomId: string, messages: Message[], hasMore: boolean) => void;
  nextPage: (roomId: string) => void;
}

export const useMessage = create<MessageState>()((set) => ({
  page: {},
  hasMore: {},
  messages: {},
  activeRoomId: null,
  setActiveRoom: (roomId) => set(() => ({ activeRoomId: roomId })),

  setMessages: (roomId, messages, hasMore) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [roomId]: [...messages, ...(state.messages[roomId] || [])],
      },
      hasMore: {
        ...state.hasMore,
        [roomId]: hasMore,
      },
    })),

  nextPage: (roomId) =>
    set((state) => ({
      page: {
        ...state.page,
        [roomId]: (state.page[roomId] || 1) + 1,
      },
    })),

  addMessage: (roomId, newMessage) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [roomId]: [...(state.messages[roomId] || []), newMessage],
      },
    })),
}));
