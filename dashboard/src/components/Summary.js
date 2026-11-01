import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";

const Summary = () => {
  const [userName, setUserName] = useState("User");
  const [holdings, setHoldings] = useState([]);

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

    axios
      .get(`${API_BASE_URL}/allHoldings`)
      .then((res) => {
        if (Array.isArray(res.data)) {
          setHoldings(res.data);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch holdings for summary:", err);
      });
  }, []);

  const totalInvestment = holdings.reduce(
    (acc, stock) => acc + (stock.avg || 0) * (stock.qty || 0),
    0
  );
  const currentValue = holdings.reduce(
    (acc, stock) => acc + (stock.price || 0) * (stock.qty || 0),
    0
  );
  const totalPL = currentValue - totalInvestment;
  const plPercentage =
    totalInvestment > 0
      ? ((totalPL / totalInvestment) * 100).toFixed(2)
      : "0.00";
  const isOverallProfit = totalPL >= 0;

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
            <h3>4.04k</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>3.75k</span>{" "}
            </p>
            <p>
              Opening balance <span>4.04k</span>{" "}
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
              {(totalPL / 1000).toFixed(2)}k{" "}
              <small>
                {isOverallProfit ? "+" : ""}
                {plPercentage}%
              </small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{(currentValue / 1000).toFixed(2)}k</span>{" "}
            </p>
            <p>
              Investment <span>{(totalInvestment / 1000).toFixed(2)}k</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;

