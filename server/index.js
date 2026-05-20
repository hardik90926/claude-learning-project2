import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
const PORT = 4000;
const JWT_SECRET = "dev-only-secret-change-me";

app.use(cors());
app.use(express.json());

// ---------- in-memory data ----------
const posts = [
  { id: 1, title: "Hello World", body: "First post from the mock API." },
  { id: 2, title: "Learning React", body: "Components, state, props." },
  { id: 3, title: "Express basics", body: "Routes, middleware, JSON." },
  { id: 4, title: "Auth with JWT", body: "Sign, verify, protect." }
];

let users = [];        // CRUD resource: { id, name, email, role }
let nextUserId = 1;

const accounts = [];   // auth accounts: { email, passwordHash }

// ---------- helpers ----------
function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Missing token" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

// ---------- Module 2: data fetching ----------
app.get("/api/posts", (req, res) => {
  // simulate latency so the UI can show a loading state
  setTimeout(() => res.json(posts), 400);
});

// ---------- Module 3: CRUD ----------
app.get("/api/users", (req, res) => {
  res.json(users);
});

app.post("/api/users", (req, res) => {
  const { name, email, role } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }
  const user = { id: nextUserId++, name, email, role: role || "member" };
  users.push(user);
  res.status(201).json(user);
});

app.put("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ error: "Not found" });
  const { name, email, role } = req.body || {};
  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;
  if (role !== undefined) user.role = role;
  res.json(user);
});

app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = users.length;
  users = users.filter((u) => u.id !== id);
  if (users.length === before) return res.status(404).json({ error: "Not found" });
  res.status(204).end();
});

// ---------- Module 4: auth ----------
app.post("/api/auth/register", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "email and password required" });
  }
  if (accounts.find((a) => a.email === email)) {
    return res.status(409).json({ error: "Email already registered" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  accounts.push({ email, passwordHash });
  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "1h" });
  res.status(201).json({ token, email });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  const account = accounts.find((a) => a.email === email);
  if (!account) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(password || "", account.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "1h" });
  res.json({ token, email });
});

app.get("/api/auth/me", authRequired, (req, res) => {
  res.json({ email: req.user.email });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
