export type Status = 'pending' | 'in-progress' | 'completed';

export interface Card {
  id: string;
  title: string;
  description: string;
  status: Status;
  createdAt: number;
  updatedAt: number;
}

export interface BoardState {
  cards: Card[];
  searchQuery: string;
}

export interface BoardStore extends BoardState {
  addCard: (title: string, description: string) => void;
  updateCard: (id: string, title: string, description: string) => void;
  deleteCard: (id: string) => void;
  moveCard: (id: string, status: Status) => void;
  setSearchQuery: (query: string) => void;
  getCardsByStatus: (status: Status) => Card[];
}