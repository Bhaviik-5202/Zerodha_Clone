import React, { useState, useContext, useEffect, useCallback, useMemo } from "react";
import GeneralContext from "./GeneralContext";
import { api } from "../api/client";
import { Tooltip, Grow } from "@mui/material";
import {
  Add,
  BarChartOutlined,
  DeleteOutline,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip as ChartTooltip,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { DoughnutChart } from "./DoughnoutChart";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ChartTooltip,
  Filler
);

const WATCHLIST_TABS = [
  { id: 1, label: "All", filter: () => true },
  { id: 2, label: "IT", filter: (s) => s.sector === "IT" },
  {
    id: 3,
    label: "Core",
    filter: (s) =>
      ["Energy", "Auto", "FMCG", "Banking", "Telecom", "Finance", "Infra"].includes(
        s.sector
      ),
  },
];

const WatchList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState(1);
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [catalogResults, setCatalogResults] = useState([]);
  const [liveFeed, setLiveFeed] = useState(true);
  const [modalStock, setModalStock] = useState(null);
  const generalContext = useContext(GeneralContext);

  const fetchWatchlist = useCallback(() => {
    api
      .get("/watchlist")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setStocks(res.data);
        }
      })
      .catch(() => {
        // retain current state if backend unavailable
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchWatchlist();
  }, [fetchWatchlist]);

  useEffect(() => {
    if (!liveFeed) return;
    const interval = setInterval(fetchWatchlist, 3000);
    return () => clearInterval(interval);
  }, [liveFeed, fetchWatchlist]);

  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      setCatalogResults([]);
      return;
    }

    api
      .get(`/instruments?q=${encodeURIComponent(trimmed)}`)
      .then((res) => {
        if (Array.isArray(res.data)) {
          setCatalogResults(res.data);
        }
      })
      .catch(() => {
        setCatalogResults([]);
      });
  }, [searchTerm]);

  const handleAddToWatchlist = async (symbol) => {
    try {
      await api.post("/watchlist", { symbol, tab: activeTab });
      setSearchTerm("");
      setCatalogResults([]);
      fetchWatchlist();
    } catch (err) {
      console.error("Failed to add instrument:", err);
    }
  };

  const handleRemoveFromWatchlist = async (symbol) => {
    try {
      await api.delete(`/watchlist/${encodeURIComponent(symbol)}`);
      setStocks((prev) => prev.filter((s) => s.name !== symbol));
    } catch (err) {
      console.error("Failed to remove instrument:", err);
    }
  };

  const tabDef =
    WATCHLIST_TABS.find((t) => t.id === activeTab) || WATCHLIST_TABS[0];

  const filteredWatchlist = useMemo(
    () =>
      stocks
        .filter(tabDef.filter)
        .filter((stock) =>
          stock.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
        ),
    [stocks, tabDef, searchTerm]
  );

  const addableResults = useMemo(() => {
    const existingNames = new Set(stocks.map((s) => s.name));
    return catalogResults.filter((inst) => !existingNames.has(inst.name));
  }, [stocks, catalogResults]);

  const data = useMemo(
    () => ({
      labels: filteredWatchlist.map((item) => item.name),
      datasets: [
        {
          label: "Price",
          data: filteredWatchlist.map((stock) => stock.price),
          backgroundColor: [
            "rgba(255, 99, 132, 0.5)",
            "rgba(54, 162, 235, 0.5)",
            "rgba(255, 206, 86, 0.5)",
            "rgba(75, 192, 192, 0.5)",
            "rgba(153, 102, 255, 0.5)",
            "rgba(255, 159, 64, 0.5)",
          ],
          borderColor: [
            "rgba(255, 99, 132, 1)",
            "rgba(54, 162, 235, 1)",
            "rgba(255, 206, 86, 1)",
            "rgba(75, 192, 192, 1)",
            "rgba(153, 102, 255, 1)",
            "rgba(255, 159, 64, 1)",
          ],
          borderWidth: 1,
        },
      ],
    }),
    [filteredWatchlist]
  );

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search & add eg: infy, hdfcbank, sbin, titan"
          className="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span className="counts">
          {filteredWatchlist.length} / {stocks.length}
        </span>
      </div>

      {addableResults.length > 0 && (
        <div
          style={{
            backgroundColor: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            padding: "6px 14px",
            fontSize: "0.78rem",
          }}
        >
          <div style={{ color: "#64748b", marginBottom: "4px", fontWeight: "600" }}>
            Add from MongoDB Catalog
          </div>
          {addableResults.slice(0, 4).map((inst) => (
            <div
              key={inst.name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "4px 0",
              }}
            >
              <span>
                <strong>{inst.name}</strong>{" "}
                <span style={{ color: "#888" }}>({inst.company})</span>
              </span>
              <button
                type="button"
                onClick={() => handleAddToWatchlist(inst.name)}
                style={{
                  border: "none",
                  backgroundColor: "#387ed1",
                  color: "#fff",
                  borderRadius: "3px",
                  padding: "2px 8px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "2px",
                  fontSize: "0.72rem",
                }}
              >
                <Add style={{ fontSize: "0.9rem" }} /> Add
              </button>
            </div>
          ))}
        </div>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "6px 14px",
          borderBottom: "1px solid #f0f0f0",
          fontSize: "0.75rem",
        }}
      >
        <div style={{ display: "flex", gap: "6px" }}>
          {WATCHLIST_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                border: "none",
                borderRadius: "3px",
                padding: "3px 10px",
                cursor: "pointer",
                fontSize: "0.75rem",
                fontWeight: activeTab === tab.id ? "600" : "400",
                backgroundColor: activeTab === tab.id ? "#e8f4fd" : "transparent",
                color: activeTab === tab.id ? "#387ed1" : "#666",
              }}
            >
              {tab.id}. {tab.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setLiveFeed((prev) => !prev)}
          style={{
            border: "1px solid #e0e0e0",
            borderRadius: "3px",
            padding: "2px 8px",
            backgroundColor: "#fff",
            color: liveFeed ? "#4caf50" : "#888",
            cursor: "pointer",
            fontSize: "0.7rem",
            fontWeight: "600",
          }}
        >
          {liveFeed ? "● LIVE" : "PAUSED"}
        </button>
      </div>

      <ul className="list">
        {loading && stocks.length === 0 ? (
          <li style={{ textAlign: "center", color: "#888", fontSize: "0.85rem" }}>
            Loading watchlist...
          </li>
        ) : filteredWatchlist.length === 0 ? (
          <li style={{ textAlign: "center", color: "#888", fontSize: "0.85rem" }}>
            No matching instruments in this tab.
          </li>
        ) : (
          filteredWatchlist.map((stock) => (
            <WatchListItem
              stock={stock}
              key={stock.name}
              onOpenAnalytics={() => setModalStock({ stock, type: "analytics" })}
              onOpenDepth={() => setModalStock({ stock, type: "depth" })}
              onRemove={() => handleRemoveFromWatchlist(stock.name)}
            />
          ))
        )}
      </ul>

      <DoughnutChart data={data} />

      {modalStock && (
        <StockInfoModal
          stock={
            stocks.find((s) => s.name === modalStock.stock.name) ||
            modalStock.stock
          }
          type={modalStock.type}
          onClose={() => setModalStock(null)}
          onTrade={(mode) => {
            const target = modalStock.stock;
            setModalStock(null);
            generalContext.openBuyWindow(target.name, mode, target.price);
          }}
        />
      )}
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, onOpenAnalytics, onOpenDepth, onRemove }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{Number(stock.price).toFixed(2)}</span>
        </div>
      </div>
      {showWatchlistActions && (
        <WatchListActions
          uid={stock.name}
          price={stock.price}
          onOpenAnalytics={onOpenAnalytics}
          onOpenDepth={onOpenDepth}
          onRemove={onRemove}
        />
      )}
    </li>
  );
};

const WatchListActions = ({
  uid,
  price,
  onOpenAnalytics,
  onOpenDepth,
  onRemove,
}) => {
  const generalContext = useContext(GeneralContext);

  return (
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
          <button
            className="buy"
            onClick={() => generalContext.openBuyWindow(uid, "BUY", price)}
          >
            Buy
          </button>
        </Tooltip>
        <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
          <button
            className="sell"
            onClick={() => generalContext.openBuyWindow(uid, "SELL", price)}
          >
            Sell
          </button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action" onClick={onOpenAnalytics}>
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip
          title="Market Depth"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action" onClick={onOpenDepth}>
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="Remove" placement="top" arrow TransitionComponent={Grow}>
          <button className="action" onClick={onRemove}>
            <DeleteOutline className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};

const StockInfoModal = ({ stock, type, onClose, onTrade }) => {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    api
      .get(`/market/stock/${encodeURIComponent(stock.name)}`)
      .then((res) => setDetails(res.data))
      .catch(() => setDetails(null));
  }, [stock.name]);

  const chartData = details
    ? {
        labels: details.intraday.labels,
        datasets: [
          {
            label: `${stock.name} Price (₹)`,
            data: details.intraday.points,
            borderColor: stock.isDown ? "#df514c" : "#387ed1",
            backgroundColor: stock.isDown
              ? "rgba(223, 81, 76, 0.1)"
              : "rgba(56, 126, 209, 0.1)",
            fill: true,
            tension: 0.3,
          },
        ],
      }
    : null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1100,
        padding: "16px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "6px",
          maxWidth: "520px",
          width: "100%",
          padding: "20px 24px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
            borderBottom: "1px solid #eee",
            paddingBottom: "10px",
          }}
        >
          <div>
            <h4 style={{ margin: 0, color: "#333" }}>
              {stock.name}{" "}
              <span
                style={{
                  fontSize: "0.9rem",
                  color: stock.isDown ? "#df514c" : "#4caf50",
                  marginLeft: "8px",
                }}
              >
                ₹{Number(stock.price).toFixed(2)} ({stock.percent})
              </span>
            </h4>
            <small style={{ color: "#888" }}>
              {type === "analytics"
                ? "Intraday Chart & Key Levels"
                : "Market Depth (Top 5 Bids / Asks)"}
            </small>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              border: "none",
              background: "none",
              fontSize: "1.2rem",
              cursor: "pointer",
              color: "#666",
            }}
          >
            ✕
          </button>
        </div>

        {!details ? (
          <p style={{ color: "#888", fontSize: "0.85rem", padding: "20px 0" }}>
            Loading live market data from database...
          </p>
        ) : type === "analytics" ? (
          <div>
            <Line data={chartData} />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "10px",
                marginTop: "14px",
                fontSize: "0.8rem",
                backgroundColor: "#fafafa",
                padding: "10px",
                borderRadius: "4px",
              }}
            >
              <div>
                <div style={{ color: "#888" }}>Open</div>
                <strong>₹{details.ohlc.open.toFixed(2)}</strong>
              </div>
              <div>
                <div style={{ color: "#888" }}>High</div>
                <strong>₹{details.ohlc.high.toFixed(2)}</strong>
              </div>
              <div>
                <div style={{ color: "#888" }}>Low</div>
                <strong>₹{details.ohlc.low.toFixed(2)}</strong>
              </div>
              <div>
                <div style={{ color: "#888" }}>Prev. Close</div>
                <strong>₹{details.ohlc.prevClose.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              fontSize: "0.8rem",
            }}
          >
            <div>
              <div style={{ fontWeight: "600", color: "#387ed1", marginBottom: "6px" }}>
                BID (BUY)
              </div>
              {details.depth.bids.map((b, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "4px 0",
                    borderBottom: "1px solid #f4f4f4",
                  }}
                >
                  <span style={{ color: "#387ed1" }}>{b.price}</span>
                  <span>{b.orders} ord</span>
                  <span>{b.qty}</span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontWeight: "600", color: "#df514c", marginBottom: "6px" }}>
                OFFER (SELL)
              </div>
              {details.depth.asks.map((a, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "4px 0",
                    borderBottom: "1px solid #f4f4f4",
                  }}
                >
                  <span style={{ color: "#df514c" }}>{a.price}</span>
                  <span>{a.orders} ord</span>
                  <span>{a.qty}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            marginTop: "16px",
          }}
        >
          <button
            type="button"
            onClick={() => onTrade("BUY")}
            style={{
              backgroundColor: "#4184f3",
              color: "#fff",
              border: "none",
              padding: "8px 18px",
              borderRadius: "3px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Buy {stock.name}
          </button>
          <button
            type="button"
            onClick={() => onTrade("SELL")}
            style={{
              backgroundColor: "#df514c",
              color: "#fff",
              border: "none",
              padding: "8px 18px",
              borderRadius: "3px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Sell {stock.name}
          </button>
        </div>
      </div>
    </div>
  );
};
