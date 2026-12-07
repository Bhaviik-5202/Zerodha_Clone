import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";

const Apps = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/apps")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setApps(res.data);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch ecosystem apps:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h3 className="title">Apps &amp; Ecosystem</h3>
      <p style={{ color: "#777", fontSize: "0.9rem", marginBottom: "24px" }}>
        Integrated platforms and partner tools connected to your Zerodha account.
      </p>

      {loading ? (
        <p style={{ color: "#888", fontSize: "0.9rem" }}>Loading apps...</p>
      ) : apps.length === 0 ? (
        <p style={{ color: "#888", fontSize: "0.9rem" }}>
          No ecosystem apps found in database.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "16px",
          }}
        >
          {apps.map((app) => (
            <div
              key={app._id || app.name}
              style={{
                border: "1px solid #eaeaea",
                borderRadius: "4px",
                padding: "18px",
                backgroundColor: "#fff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.7rem",
                    fontWeight: "600",
                    color: app.accent || "#387ed1",
                    backgroundColor: "#f5f8fc",
                    padding: "3px 8px",
                    borderRadius: "3px",
                    marginBottom: "10px",
                  }}
                >
                  {app.tag}
                </span>
                <h4 style={{ margin: "0 0 8px", color: "#333", fontSize: "1.05rem" }}>
                  {app.name}
                </h4>
                <p
                  style={{
                    margin: "0 0 16px",
                    color: "#666",
                    fontSize: "0.85rem",
                    lineHeight: "1.5",
                  }}
                >
                  {app.description}
                </p>
              </div>

              {app.external ? (
                <a
                  href={app.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "#387ed1",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "0.85rem",
                  }}
                >
                  {app.actionLabel} →
                </a>
              ) : (
                <Link
                  to={app.to || "/"}
                  style={{
                    color: "#387ed1",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "0.85rem",
                  }}
                >
                  {app.actionLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
