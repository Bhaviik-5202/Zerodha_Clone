import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3002";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    return location.pathname === path ? "nav-link active fw-medium text-primary" : "nav-link text-muted";
  };

  const handleKiteAppClick = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    if (token) {
      const hashParams = new URLSearchParams({
        token,
        ...(user ? { user } : {}),
      }).toString();
      window.location.href = `${DASHBOARD_URL}/#${hashParams}`;
      return;
    }
    navigate("/signup");
  };

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom sticky-top bg-white"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container py-2">
        <Link className="navbar-brand" to="/">
          <img
            src="/media/logo.svg"
            style={{ width: "130px", height: "auto" }}
            alt="Zerodha Logo"
          />
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <div className="ms-auto">
            <ul className="navbar-nav align-items-center mb-2 mb-lg-0 gap-2">
              <li className="nav-item">
                <Link className={isActive("/signup")} to="/signup">
                  Signup / Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className={isActive("/about")} to="/about">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className={isActive("/products")} to="/products">
                  Products
                </Link>
              </li>
              <li className="nav-item">
                <Link className={isActive("/pricing")} to="/pricing">
                  Pricing
                </Link>
              </li>
              <li className="nav-item">
                <Link className={isActive("/support")} to="/support">
                  Support
                </Link>
              </li>
              <li className="nav-item ms-lg-3">
                <a
                  href={DASHBOARD_URL}
                  onClick={handleKiteAppClick}
                  className="btn btn-outline-primary btn-sm px-3 py-1 fw-semibold"
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa-solid fa-chart-line me-1"></i> Kite App
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

