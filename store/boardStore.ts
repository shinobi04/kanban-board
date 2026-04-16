import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Card, Status, BoardStore } from '@/lib/types';
import { STORAGE_KEY } from '@/lib/constants';

const generateId = () => Math.random().toString(36).substring(2, 15);

export const useBoardStore = create<BoardStore>()(
  persist(
    (set, get) => ({
      cards: [],
      searchQuery: '',

      addCard: (title: string, description: string) => {
        const now = Date.now();
        const newCard: Card = {
          id: generateId(),
          title,
          description,
          status: 'pending',
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ cards: [...state.cards, newCard] }));
      },

      updateCard: (id: string, title: string, description: string) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === id
              ? { ...card, title, description, updatedAt: Date.now() }
              : card
          ),
        }));
      },

      deleteCard: (id: string) => {
        set((state) => ({
          cards: state.cards.filter((card) => card.id !== id),
        }));
      },

      moveCard: (id: string, status: Status) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === id ? { ...card, status, updatedAt: Date.now() } : card
          ),
        }));
      },

      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
      },

      getCardsByStatus: (status: Status) => {
        const { cards, searchQuery } = get();
        const filtered = cards.filter((card) => card.status === status);
        if (!searchQuery.trim()) return filtered;
        const query = searchQuery.toLowerCase();
        return filtered.filter(
          (card) =>
            card.title.toLowerCase().includes(query) ||
            card.description.toLowerCase().includes(query)
        );
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
    }
  )
);