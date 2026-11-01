import React, { useState, useContext } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";

const BuyActionWindow = ({ uid, mode = "BUY" }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(100.0);
  const [currentMode, setCurrentMode] = useState(mode);
  const generalContext = useContext(GeneralContext);

  const marginRequired = (
    (Number(stockQuantity) || 0) * (Number(stockPrice) || 0)
  ).toFixed(2);

  const handleOrderClick = async (event) => {
    event.preventDefault();

    try {
      await axios.post(`${API_BASE_URL}/newOrder`, {
        name: uid,
        qty: Number(stockQuantity) || 1,
        price: Number(stockPrice) || 0,
        mode: currentMode,
      });

      console.log(`${currentMode} order placed successfully`);
      generalContext.closeBuyWindow();
    } catch (err) {
      console.error("Error placing order:", err);
      alert(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to place order. Please try again."
      );
    }
  };

  const handleCancelClick = (event) => {
    event.preventDefault();
    generalContext.closeBuyWindow();
  };

  const isBuy = currentMode === "BUY";

  return (
    <div
      className="container"
      id="buy-window"
      draggable="true"
      style={{
        borderTop: isBuy ? "4px solid #4184f3" : "4px solid #df514c",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <h4 style={{ margin: 0, fontSize: "1.1rem" }}>
          {currentMode} {uid}
        </h4>
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            type="button"
            onClick={() => setCurrentMode("BUY")}
            style={{
              padding: "3px 10px",
              border: "none",
              borderRadius: "3px",
              fontSize: "0.8rem",
              fontWeight: "600",
              cursor: "pointer",
              backgroundColor: isBuy ? "#4184f3" : "#f1f1f1",
              color: isBuy ? "#fff" : "#666",
            }}
          >
            BUY
          </button>
          <button
            type="button"
            onClick={() => setCurrentMode("SELL")}
            style={{
              padding: "3px 10px",
              border: "none",
              borderRadius: "3px",
              fontSize: "0.8rem",
              fontWeight: "600",
              cursor: "pointer",
              backgroundColor: !isBuy ? "#df514c" : "#f1f1f1",
              color: !isBuy ? "#fff" : "#666",
            }}
          >
            SELL
          </button>
        </div>
      </div>

      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              min="0"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹{marginRequired}</span>
        <div>
          <button
            type="button"
            className={isBuy ? "btn btn-blue" : "btn btn-red"}
            style={{
              backgroundColor: isBuy ? "#4184f3" : "#df514c",
              borderColor: isBuy ? "#4184f3" : "#df514c",
            }}
            onClick={handleOrderClick}
          >
            {currentMode}
          </button>
          <button
            type="button"
            className="btn btn-grey"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
