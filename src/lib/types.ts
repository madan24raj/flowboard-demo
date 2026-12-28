export type Status = 'backlog' | 'in-progress' | 'in-review' | 'done'
export type Priority = 'low' | 'medium' | 'high' | 'urgent'

export interface Task {
  id: string
  title: string
  description: string
  status: Status
  priority: Priority
  label: string
  assignee: string
  createdAt: number
}

export const COLUMNS: { id: Status; title: string; dot: string }[] = [
  { id: 'backlog', title: 'Backlog', dot: '#8b8fa3' },
  { id: 'in-progress', title: 'In Progress', dot: '#f2c94c' },
  { id: 'in-review', title: 'In Review', dot: '#5e6ad2' },
  { id: 'done', title: 'Done', dot: '#4cb782' },
]

export const PRIORITY_META: Record<Priority, { label: string; bars: number; color: string }> = {
  low: { label: 'Low', bars: 1, color: '#8b8fa3' },
  medium: { label: 'Medium', bars: 2, color: '#f2c94c' },
  high: { label: 'High', bars: 3, color: '#f2994a' },
  urgent: { label: 'Urgent', bars: 4, color: '#eb5757' },
}

const now = Date.now()
export const SEED_TASKS: Task[] = [
  { id: 't1', title: 'Design empty states for every list view', description: 'Illustration, copy and a primary action for boards, search results and filters with no matches.', status: 'backlog', priority: 'medium', label: 'Design', assignee: 'MR', createdAt: now - 86400000 * 6 },
  { id: 't2', title: 'Add keyboard shortcut help overlay', description: 'Press ? anywhere to see shortcuts. Focus trap inside the overlay, Esc to close.', status: 'backlog', priority: 'low', label: 'UX', assignee: 'MR', createdAt: now - 86400000 * 5 },
  { id: 't3', title: 'Drag and drop between columns with optimistic state', description: 'HTML5 drag events, drop indicator, and persistence to localStorage so a reload keeps the board intact.', status: 'in-progress', priority: 'urgent', label: 'Engineering', assignee: 'MR', createdAt: now - 86400000 * 4 },
  { id: 't4', title: 'Command palette search across tasks', description: 'Fuzzy match on title and label, arrow-key navigation, Enter to open the task editor.', status: 'in-progress', priority: 'high', label: 'Engineering', assignee: 'MR', createdAt: now - 86400000 * 3 },
  { id: 't5', title: 'Responsive pass at 390px', description: 'Sidebar collapses, columns scroll horizontally with snap, tap targets at least 40px.', status: 'in-review', priority: 'high', label: 'Design', assignee: 'MR', createdAt: now - 86400000 * 2 },
  { id: 't6', title: 'Persist board state across reloads', description: 'Versioned localStorage schema with a seed fallback and a reset action in settings.', status: 'done', priority: 'medium', label: 'Engineering', assignee: 'MR', createdAt: now - 86400000 },
  { id: 't7', title: 'Priority bars and label chips on cards', description: 'Signal-dense cards: priority, label, assignee avatar and age, without clutter.', status: 'done', priority: 'low', label: 'Design', assignee: 'MR', createdAt: now - 43200000 },
]

export const uid = () => Math.random().toString(36).slice(2, 10)
