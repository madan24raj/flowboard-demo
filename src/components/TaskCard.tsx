import type { Task } from '../lib/types'
import { PRIORITY_META } from '../lib/types'

function ageLabel(ts: number) {
  const days = Math.floor((Date.now() - ts) / 86400000)
  if (days <= 0) return 'today'
  if (days === 1) return '1d'
  return `${days}d`
}

export default function TaskCard({ task, onOpen }: { task: Task; onOpen: (t: Task) => void }) {
  const p = PRIORITY_META[task.priority]
  return (
    <article
      className="card"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/task-id', task.id)
        e.dataTransfer.effectAllowed = 'move'
      }}
      onClick={() => onOpen(task)}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(task)}
      aria-label={task.title}
    >
      <div className="card-top">
        <span className="bars" title={`${p.label} priority`} aria-label={`${p.label} priority`}>
          {[1, 2, 3, 4].map((i) => (
            <span key={i} style={{ height: 4 + i * 3, background: i <= p.bars ? p.color : 'var(--border-strong)' }} />
          ))}
        </span>
        <span className="card-id">FLW-{task.id.slice(0, 4).toUpperCase()}</span>
      </div>
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
      <div className="card-meta">
        <span className="chip">{task.label}</span>
        <span className="spacer" />
        <span className="age">{ageLabel(task.createdAt)}</span>
        <span className="avatar" title="Assignee">{task.assignee}</span>
      </div>
    </article>
  )
}
