import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setAuthToken } from "../config/gemini";

const API = import.meta.env.VITE_API_BASE_URL;

export default function Signup() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup(e) {
    e.preventDefault();

    const res = await fetch(`${API}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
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
        <h1>Create Account</h1>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            onChange={(e) => setName(e.target.value)}
          />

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

          <button>Sign Up</button>
        </form>

        <p onClick={() => nav("/")} className="switch">
          Already have an account? <b>Login</b>
        </p>
      </div>
    </div>
  );
}
