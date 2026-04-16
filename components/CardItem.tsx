'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card } from '@/lib/types';
import { GripVertical, Pencil, Trash2 } from 'lucide-react';

interface CardItemProps {
  card: Card;
  onEdit: (card: Card) => void;
  onDelete: (card: Card) => void;
}

export function CardItem({ card, onEdit, onDelete }: CardItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-white border-2 border-blue-500 rounded-lg p-3 shadow-lg opacity-80"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white border border-slate-200 rounded-lg p-3 cursor-pointer transition-all duration-200 hover:shadow-md hover:border-slate-300 group"
      onClick={() => onEdit(card)}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-medium text-slate-900 text-sm line-clamp-2">
          {card.title}
        </h3>
        <button
          {...attributes}
          {...listeners}
          className="opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing p-1 -m-1 hover:bg-slate-100 rounded"
          onClick={(e) => e.stopPropagation()}
          aria-label="Drag card"
        >
          <GripVertical className="w-4 h-4 text-slate-400" />
        </button>
      </div>
      {card.description && (
        <p className="text-slate-500 text-xs mt-1 line-clamp-2">{card.description}</p>
      )}
      <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(card);
          }}
          className="p-1 hover:bg-slate-100 rounded transition-colors"
          aria-label="Edit card"
        >
          <Pencil className="w-3.5 h-3.5 text-slate-500" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(card);
          }}
          className="p-1 hover:bg-red-50 rounded transition-colors"
          aria-label="Delete card"
        >
          <Trash2 className="w-3.5 h-3.5 text-red-500" />
        </button>
      </div>
    </div>
  );
}