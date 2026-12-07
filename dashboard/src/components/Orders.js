import React, { useEffect, useState, useContext } from "react";
import { api } from "../api/client";
import GeneralContext from "./GeneralContext";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const { refreshKey } = useContext(GeneralContext);

  useEffect(() => {
    api
      .get("/allOrders")
      .then((res) => setOrders(Array.isArray(res.data) ? res.data : []))
      .catch((err) => {
        console.error("Failed to fetch orders:", err);
      });
  }, [refreshKey]);

  return (
    <div className="orders">
      <h3 className="title">Orders ({orders.length})</h3>
      {orders.length === 0 ? (
        <div
          className="no-orders"
          style={{ textAlign: "center", padding: "50px 20px" }}
        >
          <p style={{ color: "#9b9b9b", fontSize: "1.1rem" }}>
            You haven't placed any orders today
          </p>
        </div>
      ) : (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Product</th>
                <th>Type</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>Mode</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id || index}>
                  <td>{order.name}</td>
                  <td>{order.product || "CNC"}</td>
                  <td>{order.orderType || "MARKET"}</td>
                  <td>{order.qty}</td>
                  <td>₹{Number(order.price).toFixed(2)}</td>
                  <td>
                    <span
                      style={{
                        padding: "3px 8px",
                        borderRadius: "3px",
                        fontSize: "0.8rem",
                        fontWeight: "600",
                        backgroundColor:
                          order.mode === "BUY" ? "#e8f4fd" : "#fde8e8",
                        color: order.mode === "BUY" ? "#4184f3" : "#df514c",
                      }}
                    >
                      {order.mode}
                    </span>
                  </td>
                  <td>
                    <span
                      style={{
                        padding: "3px 8px",
                        borderRadius: "3px",
                        fontSize: "0.75rem",
                        fontWeight: "600",
                        backgroundColor: "#ecfdf5",
                        color: "#059669",
                      }}
                    >
                      {order.status || "EXECUTED"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;
