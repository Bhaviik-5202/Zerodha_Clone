import React from "react";
import { Link } from "react-router-dom";

function Hero({ searchQuery, onSearchChange, ticketCount, onToggleTracker }) {
  return (
    <section
      className="container-fluid py-5 text-white"
      id="supportHero"
      style={{
        background: "linear-gradient(135deg, #1c4b82 0%, #387ed1 100%)",
        minHeight: "320px",
      }}
    >
      <div className="container">
        <div
          className="d-flex justify-content-between align-items-center mb-5 pb-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.15)" }}
        >
          <h4 className="fw-semibold mb-0 fs-5 text-white-50">Support Portal</h4>
          <button
            type="button"
            onClick={onToggleTracker}
            className="btn btn-outline-light btn-sm fw-medium"
          >
            Track tickets ({ticketCount})
          </button>
        </div>
        <div className="row g-4 pb-4">
          <div className="col-lg-7 col-md-12">
            <h2 className="fs-3 fw-normal lh-base text-white">
              Search for an answer or browse help topics to create a ticket
            </h2>

            <div className="position-relative mt-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Eg: how do I activate F&O, login issues, AMC fees..."
                className="form-control form-control-lg border-0 shadow-sm"
                style={{
                  padding: "16px 20px 16px 50px",
                  fontSize: "1.05rem",
                  borderRadius: "6px",
                  backgroundColor: "#fff",
                  color: "#333",
                  width: "100%",
                }}
              />
              <i
                className="fa-solid fa-magnifying-glass position-absolute text-muted"
                style={{
                  left: "20px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "1.2rem",
                }}
              ></i>
            </div>

            <div className="mt-3 d-flex flex-wrap gap-3">
              {[
                { label: "Track account opening", q: "Resident individual" },
                { label: "Track segment activation", q: "Margins" },
                { label: "Intraday margins", q: "MTF" },
                { label: "Kite user manual", q: "Charts" },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onSearchChange(item.q)}
                  className="btn btn-link p-0 text-white text-decoration-underline small opacity-90"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="col-lg-5 col-md-12 ps-lg-5 mt-5 mt-lg-0">
            <h4
              className="fs-5 fw-semibold mb-3 text-white border-bottom pb-2"
              style={{ borderColor: "rgba(255,255,255,0.2)" }}
            >
              Featured Alerts
            </h4>
            <ul className="list-unstyled">
              <li className="mb-3 d-flex align-items-start">
                <i className="fa-solid fa-circle-exclamation text-warning me-2 mt-1 small"></i>
                <Link
                  to="/pricing"
                  className="text-white text-decoration-none fs-6 opacity-90 lh-sm"
                >
                  Updated Equity Delivery &amp; F&amp;O Brokerage Structure
                </Link>
              </li>
              <li className="d-flex align-items-start">
                <i className="fa-solid fa-circle-exclamation text-warning me-2 mt-1 small"></i>
                <Link
                  to="/products"
                  className="text-white text-decoration-none fs-6 opacity-90 lh-sm"
                >
                  Latest Intraday leverages - MIS &amp; CO
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
