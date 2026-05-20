import { useCallback, useEffect, useState } from "react";

export default function FetchPage() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const res = await fetch("/api/posts");
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      const data = await res.json();
      setPosts(data);
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.body.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="card">
      <h2>Module 2 — API + data fetching</h2>
      <p className="muted">Hits <code>GET /api/posts</code> on mount. Shows loading, success, and error states; refetch re-runs the request.</p>

      <div className="row" style={{ marginBottom: 14 }}>
        <input placeholder="Filter posts..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="secondary" onClick={load} disabled={status === "loading"}>
          {status === "loading" ? "Loading..." : "Refetch"}
        </button>
      </div>

      {status === "loading" && <p className="muted">Loading posts...</p>}
      {status === "error" && <div className="error-banner">Failed to load: {error}</div>}
      {status === "success" && filtered.length === 0 && <p className="muted">No posts match your filter.</p>}
      {status === "success" && filtered.length > 0 && (
        <ul style={{ paddingLeft: 0, listStyle: "none" }}>
          {filtered.map((post) => (
            <li key={post.id} style={{ borderBottom: "1px solid #eef0f4", padding: "10px 0" }}>
              <strong>{post.title}</strong>
              <div className="muted">{post.body}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
