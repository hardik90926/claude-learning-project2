import { useEffect, useState } from "react";

const TOKEN_KEY = "mini-modules-token";

export default function AuthPage() {
  const [mode, setMode] = useState("login"); // login | register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [me, setMe] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!token) {
      setMe(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Session expired");
        const data = await res.json();
        if (!cancelled) setMe(data);
      } catch (e) {
        if (!cancelled) {
          setError(e.message);
          logout();
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  async function submit(e) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setEmail("");
      setPassword("");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setMe(null);
  }

  if (token && me) {
    return (
      <div className="card">
        <h2>Module 4 — Auth (signed in)</h2>
        <div className="success-banner">Signed in as {me.email}</div>
        <p className="muted">
          The token is stored in localStorage and sent as <code>Authorization: Bearer &lt;token&gt;</code> on protected requests like <code>GET /api/auth/me</code>.
        </p>
        <button className="danger" onClick={logout}>Log out</button>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Module 4 — Login / Register</h2>
      <p className="muted">Register a new account or log in. The server returns a JWT that is verified on protected routes.</p>

      <div className="row" style={{ marginBottom: 14, justifyContent: "flex-start" }}>
        <button className={mode === "login" ? "" : "secondary"} onClick={() => setMode("login")} type="button">Login</button>
        <button className={mode === "register" ? "" : "secondary"} onClick={() => setMode("register")} type="button">Register</button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <form onSubmit={submit}>
        <div className="field">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        </div>
        <button type="submit" disabled={busy}>
          {busy ? "Working..." : mode === "login" ? "Log in" : "Create account"}
        </button>
      </form>
    </div>
  );
}
