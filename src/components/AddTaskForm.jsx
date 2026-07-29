import { useState } from "react";

const PRIORITIES = ["Low", "Medium", "High"];

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [expanded, setExpanded] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title, dueDate, priority });
    setTitle("");
    setDueDate("");
    setPriority("Medium");
    setExpanded(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-lg shadow-sm p-4 sm:p-5"
    >
      <div className="flex gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          placeholder="Add a task — what needs doing?"
          className="flex-1 bg-transparent outline-none text-ink placeholder:text-ink-soft/60 font-body text-[15px]"
        />
        <button
          type="submit"
          disabled={!title.trim()}
          className="shrink-0 bg-forest hover:bg-forest-dark disabled:opacity-30 disabled:cursor-not-allowed text-paper text-sm font-medium px-4 py-1.5 rounded-md transition-colors"
        >
          Add
        </button>
      </div>

      {expanded && (
        <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-border">
          <label className="flex items-center gap-2 text-sm text-ink-soft">
            <span className="font-mono text-xs uppercase tracking-wide">Due</span>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-paper border border-border rounded px-2 py-1 text-sm text-ink font-mono outline-none focus:border-forest"
            />
          </label>

          <div className="flex items-center gap-2 text-sm text-ink-soft">
            <span className="font-mono text-xs uppercase tracking-wide">Priority</span>
            <div className="flex gap-1">
              {PRIORITIES.map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
                    priority === p
                      ? p === "High"
                        ? "bg-rust text-paper border-rust"
                        : p === "Medium"
                        ? "bg-amber text-paper border-amber"
                        : "bg-sage text-paper border-sage"
                      : "border-border text-ink-soft hover:border-ink-soft"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
