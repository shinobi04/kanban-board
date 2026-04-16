'use client';

import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Card, Status } from '@/lib/types';
import { STATUS_LABELS, COLUMN_BG } from '@/lib/constants';
import { CardItem } from './CardItem';

interface ColumnProps {
  status: Status;
  cards: Card[];
  onEditCard: (card: Card) => void;
  onDeleteCard: (card: Card) => void;
}

export function Column({
  status,
  cards,
  onEditCard,
  onDeleteCard,
}: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      className={`flex flex-col w-full md:w-80 md:min-w-80 rounded-xl ${COLUMN_BG[status]} ${
        isOver ? 'ring-2 ring-blue-400 ring-inset' : ''
      }`}
    >
      <div className="flex items-center justify-between p-4 pb-2">
        <h2 className="font-semibold text-slate-700">
          {STATUS_LABELS[status]}
          <span className="ml-2 text-slate-400 text-sm font-normal">
            {cards.length}
          </span>
        </h2>
      </div>
      <div
        ref={setNodeRef}
        className="flex-1 p-3 pt-0 space-y-2 overflow-y-auto max-h-[calc(100vh-220px)]"
      >
        <SortableContext
          items={cards.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {cards.map((card) => (
            <CardItem
              key={card.id}
              card={card}
              onEdit={onEditCard}
              onDelete={onDeleteCard}
            />
          ))}
        </SortableContext>
        {cards.length === 0 && (
          <div className="text-center py-8 text-slate-400 text-sm">
            No cards
          </div>
        )}
      </div>
    </div>
  );
}