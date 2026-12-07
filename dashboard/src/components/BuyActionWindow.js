import React, { useState, useContext } from "react";

import GeneralContext from "./GeneralContext";
import { api } from "../api/client";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, mode = "BUY", initialPrice = 100 }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice);
  const [currentMode, setCurrentMode] = useState(mode);
  const [product, setProduct] = useState("CNC");
  const [orderType, setOrderType] = useState("MARKET");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const generalContext = useContext(GeneralContext);

  const marginRequired = (
    (Number(stockQuantity) || 0) * (Number(stockPrice) || 0)
  ).toFixed(2);

  const handleOrderClick = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSubmitting(true);

    try {
      await api.post("/newOrder", {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode: currentMode,
        product,
        orderType,
      });

      generalContext.triggerRefresh();
      generalContext.closeBuyWindow();
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          "Failed to place order. Please check your inputs and funds."
      );
    } finally {
      setSubmitting(false);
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
          marginBottom: "12px",
        }}
      >
        <h4 style={{ margin: 0, fontSize: "1.1rem" }}>
          {currentMode} {uid}
        </h4>
        <div style={{ display: "flex", gap: "6px" }}>
          {["BUY", "SELL"].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setCurrentMode(m);
                setErrorMessage("");
              }}
              style={{
                padding: "3px 10px",
                border: "none",
                borderRadius: "3px",
                fontSize: "0.8rem",
                fontWeight: "600",
                cursor: "pointer",
                backgroundColor:
                  currentMode === m
                    ? m === "BUY"
                      ? "#4184f3"
                      : "#df514c"
                    : "#f1f1f1",
                color: currentMode === m ? "#fff" : "#666",
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px",
          fontSize: "0.78rem",
          color: "#555",
        }}
      >
        <div style={{ display: "flex", gap: "10px" }}>
          {["CNC", "MIS"].map((p) => (
            <label key={p} style={{ cursor: "pointer" }}>
              <input
                type="radio"
                name="product"
                checked={product === p}
                onChange={() => setProduct(p)}
                style={{ marginRight: "4px" }}
              />
              {p === "CNC" ? "Longterm (CNC)" : "Intraday (MIS)"}
            </label>
          ))}
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          {["MARKET", "LIMIT"].map((t) => (
            <label key={t} style={{ cursor: "pointer" }}>
              <input
                type="radio"
                name="orderType"
                checked={orderType === t}
                onChange={() => setOrderType(t)}
                style={{ marginRight: "4px" }}
              />
              {t}
            </label>
          ))}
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
              step="1"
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
              min="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      {errorMessage && (
        <div
          style={{
            margin: "0 20px 10px",
            padding: "8px 10px",
            backgroundColor: "#fde8e8",
            color: "#b91c1c",
            borderRadius: "3px",
            fontSize: "0.8rem",
          }}
        >
          {errorMessage}
        </div>
      )}

      <div className="buttons">
        <span>Margin required ₹{marginRequired}</span>
        <div>
          <button
            type="button"
            disabled={submitting}
            className={isBuy ? "btn btn-blue" : "btn btn-red"}
            style={{
              backgroundColor: isBuy ? "#4184f3" : "#df514c",
              borderColor: isBuy ? "#4184f3" : "#df514c",
              opacity: submitting ? 0.7 : 1,
            }}
            onClick={handleOrderClick}
          >
            {submitting ? "Placing..." : currentMode}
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
