import { useMemo, useState } from "react";
import { useTasks } from "./hooks/useTasks";
import { useAuth } from "./hooks/useAuth";
import AddTaskForm from "./components/AddTaskForm";
import TaskItem from "./components/TaskItem";
import TaskToolbar from "./components/TaskToolbar";
import AuthScreen from "./components/AuthScreen";

const PRIORITY_RANK = { High: 0, Medium: 1, Low: 2 };

function App() {
  const { user, authLoading, authError, signup, login, logout } = useAuth();
  const { tasks, loading, error, addTask, editTask, toggleTask, removeTask } =
    useTasks(user?.uid);

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");

  const visibleTasks = useMemo(() => {
    let result = [...tasks];

    if (filter === "Active") result = result.filter((t) => !t.completed);
    if (filter === "Completed") result = result.filter((t) => t.completed);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q));
    }

    if (sortBy === "priority") {
      result.sort(
        (a, b) => (PRIORITY_RANK[a.priority] ?? 1) - (PRIORITY_RANK[b.priority] ?? 1)
      );
    } else if (sortBy === "dueDate") {
      result.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
    }
    // "createdAt" default order already comes sorted (newest first) from Firestore query

    return result;
  }, [tasks, filter, search, sortBy]);

  const remaining = tasks.filter((t) => !t.completed).length;

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-ink-soft text-sm font-mono">Loading…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthScreen onLogin={login} onSignup={signup} authError={authError} />
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-xl">
        <header className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-forest mb-1">
              {new Date().toLocaleDateString(undefined, {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-ink">
              Today's tasks
            </h1>
            <p className="text-ink-soft text-sm mt-2">
              {loading
                ? "Loading…"
                : `${remaining} of ${tasks.length} task${tasks.length === 1 ? "" : "s"} remaining`}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs text-ink-soft/70 font-mono mb-1 truncate max-w-[160px]">
              {user.email}
            </p>
            <button
              onClick={logout}
              className="text-xs text-ink-soft hover:text-rust border border-border hover:border-rust/40 rounded px-2 py-1 transition-colors"
            >
              Log out
            </button>
          </div>
        </header>

        <div className="mb-5">
          <AddTaskForm onAdd={addTask} />
        </div>

        {error && (
          <div className="mb-5 p-3 rounded-md border border-rust/30 bg-rust/5 text-rust text-sm">
            Couldn't reach the database: {error}. Check your Firebase config in{" "}
            <code className="font-mono">.env</code>.
          </div>
        )}

        {!error && tasks.length > 0 && (
          <TaskToolbar
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        )}

        <div className="bg-card border border-border rounded-lg shadow-sm">
          {loading ? (
            <p className="text-center text-ink-soft text-sm py-10">
              Fetching your tasks…
            </p>
          ) : visibleTasks.length === 0 ? (
            <p className="text-center text-ink-soft text-sm py-10">
              {tasks.length === 0
                ? "No tasks yet — add your first one above."
                : "Nothing matches here."}
            </p>
          ) : (
            <ul className="px-3">
              {visibleTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onEdit={editTask}
                  onDelete={removeTask}
                />
              ))}
            </ul>
          )}
        </div>

        <p className="text-center text-ink-soft/50 text-xs mt-8 font-mono">
          double-click a task to rename it
        </p>
      </div>
    </div>
  );
}

export default App;
