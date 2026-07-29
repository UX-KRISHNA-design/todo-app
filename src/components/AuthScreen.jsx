import { useState } from "react";

export default function AuthScreen({ onLogin, onSignup, authError }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === "login") {
        await onLogin(email, password);
      } else {
        await onSignup(email, password);
      }
    } catch {
      // error message is already surfaced via authError
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-forest mb-1 text-center">
          {mode === "login" ? "Welcome back" : "Get started"}
        </p>
        <h1 className="font-display text-3xl font-medium text-ink text-center mb-6">
          Today's tasks
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-card border border-border rounded-lg shadow-sm p-6"
        >
          <label className="block mb-3">
            <span className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 bg-paper border border-border rounded px-3 py-2 text-sm outline-none focus:border-forest text-ink"
              placeholder="you@example.com"
            />
          </label>

          <label className="block mb-4">
            <span className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              Password
            </span>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 bg-paper border border-border rounded px-3 py-2 text-sm outline-none focus:border-forest text-ink"
              placeholder="At least 6 characters"
            />
          </label>

          {authError && (
            <p className="text-rust text-xs mb-4 -mt-1">{authError}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-forest hover:bg-forest-dark disabled:opacity-50 text-paper text-sm font-medium py-2 rounded-md transition-colors"
          >
            {submitting
              ? "Please wait…"
              : mode === "login"
              ? "Log in"
              : "Create account"}
          </button>
        </form>

        <p className="text-center text-sm text-ink-soft mt-4">
          {mode === "login" ? "New here?" : "Already have an account?"}{" "}
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="text-forest font-medium hover:underline"
          >
            {mode === "login" ? "Create an account" : "Log in"}
          </button>
        </p>
      </div>
    </div>
  );
}
