import { useEffect, useMemo, useRef, useState } from 'react'
import type { Priority, Status, Task } from './lib/types'
import { COLUMNS, PRIORITY_META, SEED_TASKS, uid } from './lib/types'
import TaskCard from './components/TaskCard'
import TaskModal from './components/TaskModal'

const STORAGE_KEY = 'flowboard.tasks.v1'

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Task[]
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    /* fall through to seed */
  }
  return SEED_TASKS
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [query, setQuery] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all')
  const [editing, setEditing] = useState<{ task: Task; isNew: boolean } | null>(null)
  const [dropTarget, setDropTarget] = useState<Status | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const newTask = (status: Status = 'backlog') =>
    setEditing({
      isNew: true,
      task: { id: uid(), title: '', description: '', status, priority: 'medium', label: 'Engineering', assignee: 'MR', createdAt: Date.now() },
    })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      if (e.key === '/' && !typing) {
        e.preventDefault()
        searchRef.current?.focus()
      }
      if ((e.key === 'n' || e.key === 'N') && !typing && !editing) {
        e.preventDefault()
        newTask()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tasks.filter(
      (t) =>
        (priorityFilter === 'all' || t.priority === priorityFilter) &&
        (!q || t.title.toLowerCase().includes(q) || t.label.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)),
    )
  }, [tasks, query, priorityFilter])

  const doneCount = tasks.filter((t) => t.status === 'done').length
  const progress = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

  const save = (task: Task) => {
    setTasks((prev) => {
      const exists = prev.some((t) => t.id === task.id)
      return exists ? prev.map((t) => (t.id === task.id ? task : t)) : [task, ...prev]
    })
    setEditing(null)
    setToast(editing?.isNew ? 'Task created' : 'Changes saved')
  }

  const remove = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    setEditing(null)
    setToast('Task deleted')
  }

  const onDrop = (status: Status) => (e: React.DragEvent) => {
    e.preventDefault()
    setDropTarget(null)
    const id = e.dataTransfer.getData('text/task-id')
    if (!id) return
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">F</span> Flowboard</div>
        <nav>
          <a className="nav-item active" href="#">▦ Board</a>
          <a className="nav-item" href="#" onClick={(e) => { e.preventDefault(); searchRef.current?.focus() }}>⌕ Search <kbd>/</kbd></a>
          <a className="nav-item" href="#" onClick={(e) => { e.preventDefault(); newTask() }}>＋ New task <kbd>N</kbd></a>
        </nav>
        <div className="side-section">Progress</div>
        <div className="progress-card">
          <div className="progress-head"><span>{doneCount} of {tasks.length} done</span><strong>{progress}%</strong></div>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
          <button className="reset" onClick={() => { setTasks(SEED_TASKS); setToast('Board reset to sample data') }}>
            Reset sample data
          </button>
        </div>
        <div className="side-foot">
          <span className="avatar lg">MR</span>
          <div><strong>Madan Raj</strong><small>Product Engineer</small></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Sprint board</h1>
            <p>Drag cards between columns. Everything persists across reloads.</p>
          </div>
          <div className="top-actions">
            <div className="search">
              <span>⌕</span>
              <input ref={searchRef} placeholder="Search tasks…  ( / )" value={query} onChange={(e) => setQuery(e.target.value)} />
              {query && <button aria-label="Clear search" onClick={() => setQuery('')}>×</button>}
            </div>
            <select aria-label="Filter by priority" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value as 'all' | Priority)}>
              <option value="all">All priorities</option>
              {(Object.keys(PRIORITY_META) as Priority[]).map((p) => (
                <option key={p} value={p}>{PRIORITY_META[p].label}</option>
              ))}
            </select>
            <button className="btn primary" onClick={() => newTask()}>＋ New task</button>
          </div>
        </header>

        <section className="board">
          {COLUMNS.map((col) => {
            const colTasks = visible.filter((t) => t.status === col.id)
            return (
              <div
                key={col.id}
                className={`column ${dropTarget === col.id ? 'drop' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDropTarget(col.id) }}
                onDragLeave={() => setDropTarget(null)}
                onDrop={onDrop(col.id)}
              >
                <div className="col-head">
                  <span className="dot" style={{ background: col.dot }} />
                  <h2>{col.title}</h2>
                  <span className="count">{colTasks.length}</span>
                  <span className="spacer" />
                  <button className="icon-btn" aria-label={`Add task to ${col.title}`} onClick={() => newTask(col.id)}>＋</button>
                </div>
                <div className="col-body">
                  {colTasks.map((t) => (
                    <TaskCard key={t.id} task={t} onOpen={(task) => setEditing({ task, isNew: false })} />
                  ))}
                  {colTasks.length === 0 && (
                    <div className="empty">
                      {query || priorityFilter !== 'all' ? 'No tasks match your filters.' : 'Nothing here yet. Drop a card or add one.'}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </section>
      </main>

      {editing && (
        <TaskModal initial={editing.task} isNew={editing.isNew} onSave={save} onDelete={remove} onClose={() => setEditing(null)} />
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}
