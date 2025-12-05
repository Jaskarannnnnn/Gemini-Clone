import React, { useEffect } from "react";
import Sidebar from "../components/sidebar/Sidebar";
import Main from "../components/main/Main";
import { setAuthToken } from "../config/gemini";
import { useNavigate } from "react-router-dom";

const saved = localStorage.getItem("auth");
let userName = "Dev"; // fallback

if (saved) {
  try {
    const parsed = JSON.parse(saved);
    if (parsed?.user?.name) {
      userName = parsed.user.name;
    }
  } catch (err) {
    console.error("Error reading auth name:", err);
  }
}


export default function Home() {
  const nav = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("auth");
    if (!saved) {
      nav("/");
      return;
    }
    const parsed = JSON.parse(saved);
    setAuthToken(parsed.token);
  }, []);

  return (
    <div className="home-page">
      <Sidebar />
      <Main userName ={userName} />
    </div>
  );
}
