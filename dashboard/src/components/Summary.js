import React, { useState, useEffect, useContext, useMemo } from "react";
import { api } from "../api/client";
import GeneralContext from "./GeneralContext";
import {
  computeHoldingsMetrics,
  formatCompactINR,
} from "../utils/portfolioMath";

const Summary = () => {
  const [userName, setUserName] = useState("User");
  const [holdings, setHoldings] = useState([]);
  const [funds, setFunds] = useState({
    availableCash: 0,
    usedMargin: 0,
    openingBalance: 0,
  });
  const { refreshKey } = useContext(GeneralContext);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        if (parsed.name || parsed.username) {
          setUserName(parsed.name || parsed.username);
        }
      }
    } catch (e) {
      console.error("Error reading user from localStorage:", e);
    }

    Promise.all([api.get("/allHoldings"), api.get("/funds")])
      .then(([holdingsRes, fundsRes]) => {
        if (Array.isArray(holdingsRes.data)) {
          setHoldings(holdingsRes.data);
        }
        if (fundsRes.data) {
          setFunds(fundsRes.data);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch summary data:", err);
      });
  }, [refreshKey]);

  const { totalInvestment, currentValue, totalPL, plPercentage, isOverallProfit } =
    useMemo(() => computeHoldingsMetrics(holdings), [holdings]);

  return (
    <>
      <div className="username">
        <h6>Hi, {userName}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>₹{formatCompactINR(funds.availableCash)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>₹{formatCompactINR(funds.usedMargin)}</span>
            </p>
            <p>
              Opening balance{" "}
              <span>₹{formatCompactINR(funds.openingBalance)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={isOverallProfit ? "profit" : "loss"}>
              {isOverallProfit ? "+" : ""}
              {formatCompactINR(totalPL)}{" "}
              <small>
                {isOverallProfit ? "+" : ""}
                {plPercentage}%
              </small>
            </h3>
            <p>P&amp;L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>₹{formatCompactINR(currentValue)}</span>
            </p>
            <p>
              Investment <span>₹{formatCompactINR(totalInvestment)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
