import React, { useState } from "react";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";

export default function SignUpPage() {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const endpoint = isLogin ? "/login" : "/signup";
      const payload = isLogin ? { email, password } : { name, email, password };

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setMessage(isLogin ? "Login successful! Redirecting to dashboard..." : "Signup successful! Redirecting to dashboard...");
      
      // Redirect to the dashboard after a short delay
      setTimeout(() => {
        window.location.href = "http://localhost:3000";
      }, 1000);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "3rem auto", padding: "2rem", border: "1px solid #ddd", borderRadius: 8 }}>
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      <p>{isLogin ? "Welcome back" : "Create your account"}</p>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div style={{ marginBottom: 12 }}>
            <label>Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required style={{ display: "block", width: "100%", padding: 8, marginTop: 4 }} />
          </div>
        )}
        <div style={{ marginBottom: 12 }}>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ display: "block", width: "100%", padding: 8, marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ display: "block", width: "100%", padding: 8, marginTop: 4 }} />
        </div>
        <button type="submit" style={{ width: "100%", padding: 10, marginBottom: 10 }}>
          {isLogin ? "Login" : "Sign Up"}
        </button>
      </form>
      <button type="button" onClick={() => setIsLogin((prev) => !prev)} style={{ width: "100%", padding: 10 }}>
        {isLogin ? "Need an account? Sign up" : "Already have an account? Login"}
      </button>
      {message && <p style={{ marginTop: 12 }}>{message}</p>}
    </div>
  );
}
