import React, { useState, useEffect, useContext, useMemo } from "react";
import { api } from "../api/client";
import GeneralContext from "./GeneralContext";
import { computeHoldingsMetrics, formatINR } from "../utils/portfolioMath";

import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const { refreshKey } = useContext(GeneralContext);

  useEffect(() => {
    api
      .get("/allHoldings")
      .then((res) => {
        setAllHoldings(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Failed to fetch holdings:", err);
      });
  }, [refreshKey]);

  const data = useMemo(
    () => ({
      labels: allHoldings.map((subArray) => subArray.name),
      datasets: [
        {
          label: "Stock Price",
          data: allHoldings.map((stock) => stock.price),
          backgroundColor: "rgba(255, 99, 132, 0.5)",
        },
      ],
    }),
    [allHoldings]
  );

  const { totalInvestment, currentValue, totalPL, plPercentage, isOverallProfit } =
    useMemo(() => computeHoldingsMetrics(allHoldings), [allHoldings]);

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock, index) => {
              const curValue = (stock.price || 0) * (stock.qty || 0);
              const isProfit = curValue - (stock.avg || 0) * (stock.qty || 0) >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={stock._id || index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{Number(stock.avg).toFixed(2)}</td>
                  <td>{Number(stock.price).toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>
                    {(curValue - (stock.avg || 0) * (stock.qty || 0)).toFixed(2)}
                  </td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>₹{formatINR(totalInvestment)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>₹{formatINR(currentValue)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={isOverallProfit ? "profit" : "loss"}>
            {isOverallProfit ? "+" : ""}
            {formatINR(totalPL)} ({isOverallProfit ? "+" : ""}
            {plPercentage}%)
          </h5>
          <p>P&amp;L</p>
        </div>
      </div>
      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
