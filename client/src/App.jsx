import { NavLink, Route, Routes, Navigate } from "react-router-dom";
import FormPage from "./pages/FormPage.jsx";
import FetchPage from "./pages/FetchPage.jsx";
import CrudPage from "./pages/CrudPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";

export default function App() {
  return (
    <div className="shell">
      <h1>Mini Feature Modules</h1>
      <nav className="tabs">
        <NavLink to="/form" className={({ isActive }) => (isActive ? "active" : "")}>1. Form</NavLink>
        <NavLink to="/fetch" className={({ isActive }) => (isActive ? "active" : "")}>2. Fetch</NavLink>
        <NavLink to="/crud" className={({ isActive }) => (isActive ? "active" : "")}>3. CRUD</NavLink>
        <NavLink to="/auth" className={({ isActive }) => (isActive ? "active" : "")}>4. Auth</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/form" replace />} />
        <Route path="/form" element={<FormPage />} />
        <Route path="/fetch" element={<FetchPage />} />
        <Route path="/crud" element={<CrudPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </div>
  );
}
