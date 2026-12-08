import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FRONTEND_URL } from "../api/client";

const Menu = () => {
  const location = useLocation();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [user, setUser] = useState({ name: "User", email: "", id: "ZU" });

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        setUser({
          name: parsed.name || parsed.username || "User",
          email: parsed.email || "",
          id: (parsed.name || parsed.username || "ZU").slice(0, 2).toUpperCase(),
        });
      }
    } catch (e) {
      console.error("Failed to parse user from localStorage:", e);
    }
  }, []);

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = `${FRONTEND_URL}/signup`;
  };

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="menu-container" style={{ position: "relative" }}>
      <img src="/kite-logo.svg" style={{ width: "36px" }} alt="Kite Logo" />
      <div className="menus">
        <ul>
          <li>
            <Link style={{ textDecoration: "none" }} to="/">
              <p className={isActive("/") ? "menu selected" : "menu"}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/orders">
              <p className={isActive("/orders") ? "menu selected" : "menu"}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/holdings">
              <p className={isActive("/holdings") ? "menu selected" : "menu"}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/positions">
              <p className={isActive("/positions") ? "menu selected" : "menu"}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/funds">
              <p className={isActive("/funds") ? "menu selected" : "menu"}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/apps">
              <p className={isActive("/apps") ? "menu selected" : "menu"}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />
        <div
          className="profile"
          onClick={handleProfileClick}
          style={{ cursor: "pointer", position: "relative" }}
        >
          <div className="avatar">{user.id}</div>
          <p className="username">{user.name}</p>

          {isProfileDropdownOpen && (
            <div
              style={{
                position: "absolute",
                top: "45px",
                right: "0",
                backgroundColor: "#fff",
                boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                borderRadius: "4px",
                padding: "12px 16px",
                minWidth: "160px",
                zIndex: 1000,
                border: "1px solid #eaeaea",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <p style={{ margin: "0 0 4px", fontWeight: "600", fontSize: "0.9rem", color: "#333" }}>
                {user.name}
              </p>
              {user.email && (
                <p style={{ margin: "0 0 10px", fontSize: "0.75rem", color: "#888" }}>
                  {user.email}
                </p>
              )}
              <hr style={{ margin: "8px 0", border: "0", borderTop: "1px solid #eee" }} />
              <button
                onClick={handleLogout}
                style={{
                  background: "none",
                  border: "none",
                  color: "#df514c",
                  cursor: "pointer",
                  padding: "6px 0",
                  fontSize: "0.85rem",
                  fontWeight: "500",
                  width: "100%",
                  textAlign: "left",
                }}
              >
                <i className="fa-solid fa-right-from-bracket" style={{ marginRight: "6px" }}></i>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
