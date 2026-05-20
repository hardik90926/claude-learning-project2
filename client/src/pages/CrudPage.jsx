import { useEffect, useState } from "react";

const emptyDraft = { name: "", email: "", role: "member" };

export default function CrudPage() {
  const [users, setUsers] = useState([]);
  const [draft, setDraft] = useState(emptyDraft);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/users");
      if (!res.ok) throw new Error("Failed to load users");
      setUsers(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function resetForm() {
    setDraft(emptyDraft);
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!draft.name.trim() || !draft.email.trim()) {
      setError("Name and email are required");
      return;
    }
    try {
      const url = editingId ? `/api/users/${editingId}` : "/api/users";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft)
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      resetForm();
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  function startEdit(user) {
    setDraft({ name: user.name, email: user.email, role: user.role });
    setEditingId(user.id);
  }

  async function remove(id) {
    if (!confirm("Delete this user?")) return;
    try {
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      if (editingId === id) resetForm();
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="card">
      <h2>Module 3 — CRUD operations</h2>
      <p className="muted">
        Create, read, update, delete users against <code>/api/users</code>. Storage is in-memory, so the list resets when the server restarts.
      </p>

      {error && <div className="error-banner">{error}</div>}

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <div className="field">
          <label>Name</label>
          <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
        </div>
        <div className="field">
          <label>Email</label>
          <input type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
        </div>
        <div className="field">
          <label>Role</label>
          <select value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })}>
            <option value="member">member</option>
            <option value="admin">admin</option>
            <option value="guest">guest</option>
          </select>
        </div>
        <div className="row" style={{ justifyContent: "flex-start" }}>
          <button type="submit">{editingId ? "Update user" : "Create user"}</button>
          {editingId && (
            <button type="button" className="secondary" onClick={resetForm}>Cancel</button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="muted">Loading...</p>
      ) : users.length === 0 ? (
        <p className="muted">No users yet — create one above.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td style={{ textAlign: "right" }}>
                  <button className="secondary" onClick={() => startEdit(u)} style={{ marginRight: 6 }}>Edit</button>
                  <button className="danger" onClick={() => remove(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
