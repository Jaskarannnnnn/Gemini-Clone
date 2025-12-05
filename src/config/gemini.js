// frontend/src/config/gemini.js
// This file ONLY talks to our backend, it does NOT call Google directly.

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

let authToken = null;

export function setAuthToken(token) {
  authToken = token;
}

export async function runChat(prompt) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Chat backend error:", data);
      return data.message || "Chat server error";
    }

    return data.response;
  } catch (err) {
    console.error("runChat error:", err);
    return "Chat server error";
  }
}
