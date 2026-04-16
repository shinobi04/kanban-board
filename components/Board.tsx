'use client';

import { useState, useCallback } from 'react';
import { useHydrated } from '@/hooks/useHydrated';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCorners,
  DragOverlay,
} from '@dnd-kit/core';
import { Card, Status } from '@/lib/types';
import { Plus } from 'lucide-react';
import { STATUSES } from '@/lib/constants';
import { useBoardStore } from '@/store/boardStore';
import { Column } from './Column';
import { CardItem } from './CardItem';
import { CardModal } from './CardModal';
import { DeleteModal } from './DeleteModal';
import { SearchBar } from './SearchBar';

export function Board() {
  const hydrated = useHydrated();

  if (!hydrated) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="text-slate-400">Loading...</div>
      </div>
    );
  }

  return <BoardInner />;
}

function BoardInner() {
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [deletingCard, setDeletingCard] = useState<Card | null>(null);
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const {
    moveCard,
    getCardsByStatus,
    updateCard,
    addCard,
    deleteCard,
  } = useBoardStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 0,
        tolerance: 3,
      },
    })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { active } = event;
    const card = [...STATUSES.flatMap(getCardsByStatus)].find(
      (c) => c.id === active.id
    );
    if (card) setActiveCard(card);
  }, [getCardsByStatus]);

  const handleDragOver = useCallback((_event: DragOverEvent) => {
    // Placeholder for future cross-column reordering
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;
    const allCards = STATUSES.flatMap(getCardsByStatus);

    // Find which column the card was dropped into
    let newStatus: Status | undefined;

    if (STATUSES.includes(overId as Status)) {
      newStatus = overId as Status;
    } else {
      // Check if dropped on another card
      const targetCard = allCards.find((c) => c.id === overId);
      if (targetCard) {
        newStatus = targetCard.status;
      }
    }

    if (newStatus) {
      const card = allCards.find((c) => c.id === activeId);
      if (card && card.status !== newStatus) {
        moveCard(activeId, newStatus);
      }
    }
  }, [getCardsByStatus, moveCard]);

  const handleAddCard = () => {
    setEditingCard(null);
    setIsModalOpen(true);
  };

  const handleEditCard = (card: Card) => {
    setEditingCard(card);
    setIsModalOpen(true);
  };

  const handleDeleteCard = (card: Card) => {
    setDeletingCard(card);
    setIsDeleteModalOpen(true);
  };

  const handleSaveCard = (title: string, description: string) => {
    if (editingCard) {
      updateCard(editingCard.id, title, description);
    } else {
      addCard(title, description);
    }
    setIsModalOpen(false);
    setEditingCard(null);
  };

  const handleConfirmDelete = () => {
    if (deletingCard) {
      deleteCard(deletingCard.id);
    }
    setIsDeleteModalOpen(false);
    setDeletingCard(null);
  };

  const allCards = STATUSES.flatMap(getCardsByStatus);

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 py-3 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleAddCard}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer font-medium text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Card
          </button>
          <h1 className="text-xl font-bold text-slate-900">Kanban Board</h1>
        </div>
        <SearchBar />
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 flex flex-col md:flex-row gap-4 p-4 overflow-y-auto md:overflow-visible">
          {STATUSES.map((status) => (
            <Column
              key={status}
              status={status}
              cards={getCardsByStatus(status)}
              onEditCard={handleEditCard}
              onDeleteCard={handleDeleteCard}
            />
          ))}
        </div>

        <DragOverlay>
          {activeCard && (
            <CardItem
              card={activeCard}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          )}
        </DragOverlay>
      </DndContext>

      <CardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCard}
        card={editingCard}
      />

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        cardTitle={deletingCard?.title || ''}
      />
    </div>
  );
}