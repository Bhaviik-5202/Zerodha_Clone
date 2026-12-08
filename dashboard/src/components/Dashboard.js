import React, { useRef } from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import ScrollToTop from "./ScrollToTop";
import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = () => {
  const contentRef = useRef(null);

  return (
    <GeneralContextProvider>
      <ScrollToTop containerRef={contentRef} />
      <div className="dashboard-container">
        <WatchList />
        <div className="content" ref={contentRef}>
          <Routes>
            <Route exact path="/" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<Apps />} />
          </Routes>
        </div>
      </div>
    </GeneralContextProvider>
  );
};

export default Dashboard;
