import React, { useState } from "react";

const SEGMENTS = [
  { id: "DELIVERY", label: "Equity Delivery" },
  { id: "INTRADAY", label: "Equity Intraday" },
  { id: "FUTURES", label: "F&O Futures" },
  { id: "OPTIONS", label: "F&O Options" },
];

function calculateCharges({ segment, buyPrice, sellPrice, qty, exchange }) {
  const b = Number(buyPrice) || 0;
  const s = Number(sellPrice) || 0;
  const q = Number(qty) || 0;

  const buyVal = b * q;
  const sellVal = s * q;
  const turnover = buyVal + sellVal;

  let brokerage = 0;
  let stt = 0;
  let txnRate = exchange === "NSE" ? 0.0000297 : 0.0000375;
  let stampRate = 0.00015;

  if (segment === "DELIVERY") {
    brokerage = 0;
    stt = turnover * 0.001;
    stampRate = 0.00015;
  } else if (segment === "INTRADAY") {
    brokerage = Math.min(20, buyVal * 0.0003) + Math.min(20, sellVal * 0.0003);
    stt = sellVal * 0.00025;
    stampRate = 0.00003;
  } else if (segment === "FUTURES") {
    brokerage = Math.min(20, buyVal * 0.0003) + Math.min(20, sellVal * 0.0003);
    stt = sellVal * 0.0002;
    txnRate = exchange === "NSE" ? 0.0000173 : 0.00001;
    stampRate = 0.00002;
  } else if (segment === "OPTIONS") {
    brokerage = (buyVal > 0 ? 20 : 0) + (sellVal > 0 ? 20 : 0);
    stt = sellVal * 0.001;
    txnRate = exchange === "NSE" ? 0.0003503 : 0.000325;
    stampRate = 0.00003;
  }

  const exchangeTxn = turnover * txnRate;
  const sebiCharges = turnover * 0.000001;
  const stampDuty = buyVal * stampRate;
  const gst = (brokerage + exchangeTxn + sebiCharges) * 0.18;
  const totalCharges = brokerage + stt + exchangeTxn + sebiCharges + stampDuty + gst;
  const grossPL = sellVal - buyVal;
  const netPL = grossPL - totalCharges;
  const breakeven = q > 0 ? totalCharges / q : 0;

  return {
    turnover,
    brokerage,
    stt,
    exchangeTxn,
    sebiCharges,
    stampDuty,
    gst,
    totalCharges,
    breakeven,
    netPL,
  };
}

function Brokerage() {
  const [segment, setSegment] = useState("INTRADAY");
  const [buyPrice, setBuyPrice] = useState("1000");
  const [sellPrice, setSellPrice] = useState("1100");
  const [qty, setQty] = useState("100");
  const [exchange, setExchange] = useState("NSE");
  const [showChargeList, setShowChargeList] = useState(false);

  const result = calculateCharges({ segment, buyPrice, sellPrice, qty, exchange });

  return (
    <div className="container py-5">
      <div className="border-top pt-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
          <h3 className="fs-4 fw-normal text-dark mb-0">Brokerage calculator</h3>
          <button
            type="button"
            className="btn btn-link text-decoration-none p-0 fw-medium"
            onClick={() => setShowChargeList((prev) => !prev)}
          >
            {showChargeList ? "Hide list of charges" : "List of charges"}
          </button>
        </div>

        <div className="d-flex flex-wrap gap-2 mb-4">
          {SEGMENTS.map((seg) => (
            <button
              key={seg.id}
              type="button"
              onClick={() => setSegment(seg.id)}
              className={`btn btn-sm ${
                segment === seg.id ? "btn-primary" : "btn-outline-secondary"
              }`}
              style={{ borderRadius: "3px" }}
            >
              {seg.label}
            </button>
          ))}
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-6">
            <div className="card border p-4 rounded-3 bg-light">
              <div className="row g-3">
                <div className="col-6">
                  <label className="form-label small fw-semibold text-secondary">
                    Buy Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.05"
                    className="form-control"
                    value={buyPrice}
                    onChange={(e) => setBuyPrice(e.target.value)}
                  />
                </div>
                <div className="col-6">
                  <label className="form-label small fw-semibold text-secondary">
                    Sell Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.05"
                    className="form-control"
                    value={sellPrice}
                    onChange={(e) => setSellPrice(e.target.value)}
                  />
                </div>
                <div className="col-6">
                  <label className="form-label small fw-semibold text-secondary">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    className="form-control"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                  />
                </div>
                <div className="col-6">
                  <label className="form-label small fw-semibold text-secondary">
                    Exchange
                  </label>
                  <select
                    className="form-select"
                    value={exchange}
                    onChange={(e) => setExchange(e.target.value)}
                  >
                    <option value="NSE">NSE</option>
                    <option value="BSE">BSE</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card border p-4 rounded-3">
              <div className="d-flex justify-content-between py-1 border-bottom small">
                <span className="text-muted">Turnover</span>
                <strong>₹{result.turnover.toFixed(2)}</strong>
              </div>
              <div className="d-flex justify-content-between py-1 border-bottom small">
                <span className="text-muted">Brokerage</span>
                <span>₹{result.brokerage.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between py-1 border-bottom small">
                <span className="text-muted">STT total</span>
                <span>₹{result.stt.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between py-1 border-bottom small">
                <span className="text-muted">Exchange txn charge</span>
                <span>₹{result.exchangeTxn.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between py-1 border-bottom small">
                <span className="text-muted">GST (18%)</span>
                <span>₹{result.gst.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between py-1 border-bottom small">
                <span className="text-muted">SEBI + Stamp duty</span>
                <span>₹{(result.sebiCharges + result.stampDuty).toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between py-2 border-bottom">
                <span className="fw-semibold">Total tax &amp; charges</span>
                <strong>₹{result.totalCharges.toFixed(2)}</strong>
              </div>
              <div className="d-flex justify-content-between py-2 small">
                <span className="text-muted">Points to breakeven</span>
                <span>₹{result.breakeven.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between pt-2 fs-5">
                <span className="fw-semibold">Net P&amp;L</span>
                <strong
                  className={result.netPL >= 0 ? "text-success" : "text-danger"}
                >
                  {result.netPL >= 0 ? "+" : ""}₹{result.netPL.toFixed(2)}
                </strong>
              </div>
            </div>
          </div>
        </div>

        {showChargeList && (
          <div className="mt-4 p-4 border rounded-3 bg-light">
            <h5 className="fs-6 fw-semibold mb-3">Regulatory &amp; Other Charges</h5>
            <ul
              style={{ textAlign: "left", lineHeight: "2", fontSize: "13px" }}
              className="text-muted mb-0"
            >
              <li>
                Call &amp; Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order.
              </li>
              <li>Digital contract notes will be sent via e-mail.</li>
              <li>
                Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.
              </li>
              <li>
                For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).
              </li>
              <li>
                For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).
              </li>
              <li>
                If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Brokerage;
