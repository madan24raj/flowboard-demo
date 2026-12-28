import { useEffect, useRef, useState } from 'react'
import type { Priority, Status, Task } from '../lib/types'
import { COLUMNS, PRIORITY_META } from '../lib/types'

interface Props {
  initial: Task
  isNew: boolean
  onSave: (t: Task) => void
  onDelete: (id: string) => void
  onClose: () => void
}

export default function TaskModal({ initial, isNew, onSave, onDelete, onClose }: Props) {
  const [task, setTask] = useState<Task>(initial)
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
    titleRef.current?.select()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [task])

  const submit = () => {
    if (!task.title.trim()) return
    onSave({ ...task, title: task.title.trim() })
  }

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={isNew ? 'New task' : 'Edit task'}>
        <input
          ref={titleRef}
          className="modal-title"
          placeholder="Task title"
          value={task.title}
          maxLength={140}
          onChange={(e) => setTask({ ...task, title: e.target.value })}
        />
        <textarea
          className="modal-desc"
          placeholder="Add a description…"
          rows={4}
          value={task.description}
          onChange={(e) => setTask({ ...task, description: e.target.value })}
        />
        <div className="modal-fields">
          <label>
            Status
            <select value={task.status} onChange={(e) => setTask({ ...task, status: e.target.value as Status })}>
              {COLUMNS.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </label>
          <label>
            Priority
            <select value={task.priority} onChange={(e) => setTask({ ...task, priority: e.target.value as Priority })}>
              {(Object.keys(PRIORITY_META) as Priority[]).map((p) => (
                <option key={p} value={p}>{PRIORITY_META[p].label}</option>
              ))}
            </select>
          </label>
          <label>
            Label
            <input value={task.label} maxLength={20} onChange={(e) => setTask({ ...task, label: e.target.value })} />
          </label>
        </div>
        <div className="modal-actions">
          {!isNew && (
            <button className="btn danger" onClick={() => onDelete(task.id)}>Delete</button>
          )}
          <span className="spacer" />
          <span className="hint">⌘↵ to save · Esc to close</span>
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={submit} disabled={!task.title.trim()}>
            {isNew ? 'Create task' : 'Save changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
