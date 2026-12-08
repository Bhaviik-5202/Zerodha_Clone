import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="text-center mt-5 p-3">
        <h1>Zerodha Products</h1>
        <h5 className="text-muted mt-3 fs-4">
          Sleek, modern, and intuitive trading platforms
        </h5>
        <p className="mt-3 mb-5">
          Check out our{" "}
          <Link to="/products" style={{ textDecoration: "none" }}>
            investment offerings{" "}
            <i className="fa-solid fa-arrow-right-long" aria-hidden="true"></i>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Hero;
