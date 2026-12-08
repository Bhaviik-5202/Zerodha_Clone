import React, { useEffect, useState } from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import { api, bootstrapAuthFromHash, FRONTEND_URL } from "../api/client";

const Home = () => {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = bootstrapAuthFromHash();
    if (!token) {
      setIsAuthenticated(false);
      setAuthChecked(true);
      return;
    }

    setIsAuthenticated(true);
    setAuthChecked(true);

    api
      .get("/me")
      .then((res) => {
        if (res.data?.user) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
        }
      })
      .catch(() => {
        // 401 interceptor handles redirect
      });
  }, []);

  if (!authChecked) {
    return null;
  }

  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fbfbfb",
          padding: "20px",
        }}
      >
        <div
          style={{
            maxWidth: "420px",
            width: "100%",
            backgroundColor: "#fff",
            border: "1px solid #eaeaea",
            borderRadius: "6px",
            padding: "32px",
            textAlign: "center",
            boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
          }}
        >
          <img
            src="/kite-logo.svg"
            alt="Kite Logo"
            style={{ width: "48px", marginBottom: "16px" }}
          />
          <h3 style={{ margin: "0 0 8px", color: "#333" }}>
            Login required for Kite
          </h3>
          <p style={{ margin: "0 0 24px", color: "#666", fontSize: "0.95rem" }}>
            Sign in with your Zerodha Clone account to access your watchlist,
            holdings, orders, and funds.
          </p>
          <a
            href={`${FRONTEND_URL}/signup`}
            className="btn btn-blue"
            style={{ display: "inline-block", padding: "10px 24px" }}
          >
            Go to Login / Signup
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
