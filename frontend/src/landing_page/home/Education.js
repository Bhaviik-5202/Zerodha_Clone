import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src="media/education.svg" style={{ width: "70%" }} alt="Zerodha Education" />
        </div>
        <div className="col-6">
          <h1 className="mb-3 fs-2">Free and open market education</h1>
          <p>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <Link to={'/education'} style={{ textDecoration: "none" }}>
            Versity <i className="fa-solid fa-arrow-right-long" aria-hidden="true"></i>
          </Link>
          <p className="mt-5">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <Link to={'/education'} style={{ textDecoration: "none" }}>
            TradingQ&A <i className="fa-solid fa-arrow-right-long" aria-hidden="true"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Education;