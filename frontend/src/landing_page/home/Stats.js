import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";
const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3002";

function Stats() {
  const [liveStats, setLiveStats] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/public/stats`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.registeredUsers === "number") {
          setLiveStats(data);
        }
      })
      .catch(() => {
        // ignore if backend is offline
      });
  }, []);

  return (
    <div className="container p-3">
      <div className="row p-3 p-lg-5 align-items-center">
        <div className="col-12 col-lg-6 p-3 p-lg-5">
          <h1 className="fs-2 mb-4">Trust with confidence</h1>
          {liveStats && (
            <div className="alert alert-light border small text-secondary py-2 px-3 mb-4">
              <strong>Live Clone Stats:</strong> {liveStats.registeredUsers} registered accounts •{" "}
              {liveStats.executedOrders} orders executed • {liveStats.listedInstruments} NSE stocks
            </div>
          )}
          <h2 className="fs-4">Customer-first always</h2>
          <p className="text-muted">
            That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores
            worth of equity investments.
          </p>
          <h2 className="fs-4">No spam or gimmicks</h2>
          <p className="text-muted">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.
          </p>
          <h2 className="fs-4">The Zerodha universe</h2>
          <p className="text-muted">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
          <h2 className="fs-4">Do better with money</h2>
          <p className="text-muted">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
        <div className="col-12 col-lg-6 p-3 p-lg-5 text-center">
          <img src="/media/ecosystem.png" style={{ width: "90%" }} alt="Zerodha Ecosystem" />
          <div className="text-center mt-3 d-flex justify-content-center flex-wrap gap-4">
            <Link to={"/products"} style={{ textDecoration: "none" }}>
              Explore our products{" "}
              <i className="fa-solid fa-arrow-right-long" aria-hidden="true"></i>
            </Link>
            <a href={DASHBOARD_URL} style={{ textDecoration: "none" }}>
              Try Kite demo{" "}
              <i className="fa-solid fa-arrow-right-long" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
