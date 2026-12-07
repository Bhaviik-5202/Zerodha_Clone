import React, { useState, useEffect } from "react";

import Menu from "./Menu";
import { api } from "../api/client";

const TopBar = () => {
  const [indices, setIndices] = useState(null);

  useEffect(() => {
    let active = true;

    const fetchIndices = () => {
      api
        .get("/market/indices")
        .then((res) => {
          if (active && res.data?.nifty && res.data?.sensex) {
            setIndices(res.data);
          }
        })
        .catch(() => {
          // keep last known values if backend is unavailable
        });
    };

    fetchIndices();
    const timer = setInterval(fetchIndices, 3000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const renderIndex = (item, fallbackName, className) => {
    if (!item) {
      return (
        <div className={className}>
          <p className="index">{fallbackName}</p>
          <p className="index-points">--</p>
          <p className="percent">--</p>
        </div>
      );
    }

    const isUp = item.pct >= 0;
    return (
      <div className={className}>
        <p className="index">{item.name}</p>
        <p
          className="index-points"
          style={{ color: isUp ? "#4caf50" : "#df514c" }}
        >
          {Number(item.value).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
          })}
        </p>
        <p
          className="percent"
          style={{ color: isUp ? "#4caf50" : "#df514c" }}
        >
          {isUp ? "+" : ""}
          {Number(item.pct).toFixed(2)}%
        </p>
      </div>
    );
  };

  return (
    <div className="topbar-container">
      <div className="indices-container">
        {renderIndex(indices?.nifty, "NIFTY 50", "nifty")}
        {renderIndex(indices?.sensex, "SENSEX", "sensex")}
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;
