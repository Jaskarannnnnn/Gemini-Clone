import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setAuthToken } from "../config/gemini";

const API = import.meta.env.VITE_API_BASE_URL;

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    const res = await fetch(`${API}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem("auth", JSON.stringify(data));
    setAuthToken(data.token);

    nav("/home");
  }

  return (
    <div className="auth-page">
      <div className="auth-box glass">
        <h1>Sign In</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button>Login</button>
        </form>

        <p onClick={() => nav("/signup")} className="switch">
          Don't have an account? <b>Create one</b>
        </p>
      </div>
    </div>
  );
}
