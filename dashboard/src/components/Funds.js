import React, { useState, useEffect, useContext } from "react";
import { api } from "../api/client";
import GeneralContext from "./GeneralContext";

function formatINR(value) {
  return Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

const Funds = () => {
  const [funds, setFunds] = useState({
    availableCash: 0,
    usedMargin: 0,
    openingBalance: 0,
    payin: 0,
    payout: 0,
    span: 0,
    deliveryMargin: 0,
    exposure: 0,
    optionsPremium: 0,
    collateralLiquid: 0,
    collateralEquity: 0,
  });
  const [modalMode, setModalMode] = useState(null); // "ADD" | "WITHDRAW" | null
  const [amount, setAmount] = useState("5000");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const { refreshKey, triggerRefresh } = useContext(GeneralContext);

  useEffect(() => {
    api
      .get("/funds")
      .then((res) => {
        if (res.data) setFunds(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch funds:", err);
      });
  }, [refreshKey]);

  const handleFundAction = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", text: "" });
    setLoading(true);

    const endpoint = modalMode === "ADD" ? "/funds/add" : "/funds/withdraw";
    try {
      const res = await api.post(endpoint, { amount: Number(amount) });
      if (res.data?.funds) {
        setFunds(res.data.funds);
      }
      setFeedback({ type: "success", text: res.data?.message || "Done!" });
      setModalMode(null);
      triggerRefresh();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.response?.data?.message || "Transaction failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <button
          type="button"
          className="btn btn-green"
          style={{ border: "none", cursor: "pointer" }}
          onClick={() => {
            setModalMode("ADD");
            setAmount("5000");
            setFeedback({ type: "", text: "" });
          }}
        >
          Add funds
        </button>
        <button
          type="button"
          className="btn btn-blue"
          style={{ border: "none", cursor: "pointer" }}
          onClick={() => {
            setModalMode("WITHDRAW");
            setAmount("1000");
            setFeedback({ type: "", text: "" });
          }}
        >
          Withdraw
        </button>
      </div>

      {feedback.text && (
        <div
          style={{
            marginTop: "12px",
            padding: "10px 14px",
            borderRadius: "4px",
            fontSize: "0.85rem",
            backgroundColor:
              feedback.type === "success" ? "#ecfdf5" : "#fde8e8",
            color: feedback.type === "success" ? "#065f46" : "#b91c1c",
          }}
        >
          {feedback.text}
        </div>
      )}

      {modalMode && (
        <form
          onSubmit={handleFundAction}
          style={{
            marginTop: "16px",
            padding: "16px 20px",
            border: "1px solid #e5e7eb",
            borderRadius: "4px",
            backgroundColor: "#fafafa",
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <strong style={{ fontSize: "0.95rem", color: "#333" }}>
            {modalMode === "ADD" ? "Add Funds (UPI)" : "Withdraw Funds"}
          </strong>
          <input
            type="number"
            min="1"
            step="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount in ₹"
            style={{
              padding: "8px 12px",
              border: "1px solid #ccc",
              borderRadius: "3px",
              width: "160px",
            }}
            required
          />
          <div style={{ display: "flex", gap: "6px" }}>
            {[1000, 5000, 10000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(String(preset))}
                style={{
                  padding: "6px 10px",
                  border: "1px solid #d1d5db",
                  backgroundColor: "#fff",
                  borderRadius: "3px",
                  cursor: "pointer",
                  fontSize: "0.8rem",
                }}
              >
                ₹{preset.toLocaleString("en-IN")}
              </button>
            ))}
          </div>
          <button
            type="submit"
            disabled={loading}
            className={modalMode === "ADD" ? "btn btn-green" : "btn btn-blue"}
            style={{ border: "none", cursor: "pointer" }}
          >
            {loading
              ? "Processing..."
              : modalMode === "ADD"
              ? "Confirm Add"
              : "Confirm Withdraw"}
          </button>
          <button
            type="button"
            onClick={() => setModalMode(null)}
            style={{
              padding: "10px 14px",
              border: "1px solid #ccc",
              backgroundColor: "#fff",
              borderRadius: "2px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">₹{formatINR(funds.availableCash)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">₹{formatINR(funds.usedMargin)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">₹{formatINR(funds.availableCash)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>₹{formatINR(funds.openingBalance)}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>₹{formatINR(funds.payin)}</p>
            </div>
            <div className="data">
              <p>Payout</p>
              <p>₹{formatINR(funds.payout)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>₹{formatINR(funds.span)}</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>₹{formatINR(funds.deliveryMargin)}</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>₹{formatINR(funds.exposure)}</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>₹{formatINR(funds.optionsPremium)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>₹{formatINR(funds.collateralLiquid)}</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>₹{formatINR(funds.collateralEquity)}</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>
                ₹
                {formatINR(
                  (funds.collateralLiquid || 0) + (funds.collateralEquity || 0)
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <span
              className="btn btn-blue"
              style={{ display: "inline-block", opacity: 0.75 }}
            >
              Open Account
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
