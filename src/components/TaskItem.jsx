import { useState } from "react";

const PRIORITY_STYLES = {
  High: "text-rust border-rust/40 bg-rust/5",
  Medium: "text-amber border-amber/40 bg-amber/5",
  Low: "text-sage border-sage/50 bg-sage/10",
};

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function saveEdit() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.title) {
      onEdit(task.id, { title: trimmed });
    }
    setIsEditing(false);
  }

  function cancelEdit() {
    setDraft(task.title);
    setIsEditing(false);
  }

  return (
    <li className="group flex items-start gap-3 py-3 px-1 border-b border-border/70 last:border-b-0">
      {/* Stamp-style checkbox */}
      <button
        onClick={() => onToggle(task.id, task.completed)}
        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
        className={`relative mt-0.5 shrink-0 w-5 h-5 rounded-[4px] border-2 transition-all duration-150 flex items-center justify-center ${
          task.completed
            ? "bg-forest border-forest rotate-[-6deg]"
            : "border-ink-soft/40 hover:border-forest"
        }`}
      >
        {task.completed && (
          <svg viewBox="0 0 12 10" className="w-3 h-2.5 fill-none stroke-paper stroke-[2]">
            <path d="M1 5L4.5 8.5L11 1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") cancelEdit();
            }}
            className="w-full bg-paper border border-forest rounded px-2 py-0.5 text-[15px] outline-none"
          />
        ) : (
          <p
            onDoubleClick={() => setIsEditing(true)}
            className={`text-[15px] leading-snug break-words cursor-text ${
              task.completed ? "line-through text-ink-soft/60" : "text-ink"
            }`}
            title="Double-click to edit"
          >
            {task.title}
          </p>
        )}

        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span
            className={`font-mono text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded border ${PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium}`}
          >
            {task.priority || "Medium"}
          </span>
          {task.dueDate && (
            <span className="font-mono text-[10px] text-ink-soft/70">
              due {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity shrink-0">
        <button
          onClick={() => setIsEditing(true)}
          aria-label="Edit task"
          className="p-1.5 rounded hover:bg-paper-line text-ink-soft hover:text-ink"
        >
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current stroke-[1.5]">
            <path d="M11 2l3 3-8 8H3v-3l8-8z" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
          className="p-1.5 rounded hover:bg-rust/10 text-ink-soft hover:text-rust"
        >
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current stroke-[1.5]">
            <path d="M3 4h10M6.5 4V2.5h3V4M4.5 4l.5 9.5h6l.5-9.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </li>
  );
}
