// src/components/AuthBox.jsx
import React, { useState, useEffect } from "react";
import { setAuthToken } from "../config/gemini";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function AuthBox() {
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [adminStats, setAdminStats] = useState(null);

  // When app loads, check if already logged in
  useEffect(() => {
    const saved = localStorage.getItem("auth");
    if (saved) {
      const parsed = JSON.parse(saved);
      setAuthToken(parsed.token);
      setUser(parsed.user);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";

    const body =
      mode === "login"
        ? { email, password }
        : { name, email, password };

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Error");
      return;
    }

    // Save token + user in localStorage & memory
    setAuthToken(data.token);
    setUser(data.user);
    localStorage.setItem("auth", JSON.stringify(data));
  };

  const handleLogout = () => {
    setUser(null);
    setAuthToken(null);
    localStorage.removeItem("auth");
    setAdminStats(null);
  };

  const fetchAdminStats = async () => {
    const saved = JSON.parse(localStorage.getItem("auth"));
    const token = saved?.token;
    if (!token) return;

    const res = await fetch(`${API_BASE_URL}/api/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Error fetching stats");
      return;
    }

    setAdminStats(data);
  };

  // If logged in:
  if (user) {
    return (
      <div
        style={{
          padding: 12,
          background: "#1f1f1f",
          color: "#fff",
          display: "flex",
          gap: 8,
          alignItems: "center",
        }}
      >
        <span>
          Logged in as <b>{user.name}</b> ({user.role})
        </span>

        <button onClick={handleLogout}>Logout</button>

        {user.role === "admin" && (
          <>
            <button onClick={fetchAdminStats}>Load Admin Stats</button>
            {adminStats && (
              <span style={{ marginLeft: 8 }}>
                Users: {adminStats.userCount} | Convos: {adminStats.convoCount}
              </span>
            )}
          </>
        )}
      </div>
    );
  }

  // If not logged in:
  return (
    <div style={{ padding: 12, background: "#1f1f1f", color: "#fff" }}>
      <div style={{ marginBottom: 8 }}>
        <button onClick={() => setMode("login")}>Login</button>
        <button onClick={() => setMode("register")}>Register</button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8 }}>
        {mode === "register" && (
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">
          {mode === "login" ? "Login" : "Sign Up"}
        </button>
      </form>
    </div>
  );
}

export default AuthBox;
