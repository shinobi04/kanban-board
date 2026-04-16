import { Status } from './types';

export const STATUSES: Status[] = ['pending', 'in-progress', 'completed'];

export const STATUS_LABELS: Record<Status, string> = {
  'pending': 'Pending',
  'in-progress': 'In Progress',
  'completed': 'Completed',
};

export const STATUS_COLORS: Record<Status, string> = {
  'pending': 'bg-slate-100 border-slate-300 text-slate-700',
  'in-progress': 'bg-amber-50 border-amber-300 text-amber-700',
  'completed': 'bg-emerald-50 border-emerald-300 text-emerald-700',
};

export const COLUMN_BG: Record<Status, string> = {
  'pending': 'bg-slate-50',
  'in-progress': 'bg-amber-50/30',
  'completed': 'bg-emerald-50/30',
};

export const STORAGE_KEY = 'kanban-board';