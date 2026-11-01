import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container py-5 px-5">
      <div className="row text-center">
        <h3 className="fw-medium mb-3">The Zerodha Universe</h3>

        <p className=" fs-6 mb-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/zerodhaFundhouse.png"
            alt=""
            className="img-fluid mb-4"
            style={{ width: "230px" }}
          />
          <p
            className="text-muted"
            style={{ fontSize: "13px", lineHeight: "20px" }}
          >
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals with trusted investment
            solutions.
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/sensibullLogo.svg"
            alt=""
            className="img-fluid mb-4"
            style={{ width: "220px" }}
          />
          <p
            className="text-muted"
            style={{ fontSize: "13px", lineHeight: "20px" }}
          >
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more for smarter trading decisions
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/tijori.svg"
            alt=""
            className="img-fluid mb-4"
            style={{ width: "200px" }}
          />
          <p
            className="text-muted"
            style={{ fontSize: "13px", lineHeight: "20px" }}
          >
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more to support better
            investment planning.
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/streakLogo.png"
            alt=""
            className="img-fluid mb-4"
            style={{ width: "200px" }}
          />
          <p
            className="text-muted"
            style={{ fontSize: "13px", lineHeight: "20px" }}
          >
            Systematic trading platform that allows you to create and backtest
            strategies without coding using powerful automation and advanced
            tools.
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/smallcaseLogo.png"
            alt=""
            className="img-fluid mb-4"
            style={{ width: "210px" }}
          />
          <p
            className="text-muted"
            style={{ fontSize: "13px", lineHeight: "20px" }}
          >
            Thematic investing platform that helps you invest in diversified
            baskets of stocks and ETFs with professionally managed investment
            themes.
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/dittoLogo.png"
            alt=""
            className="img-fluid mb-4"
            style={{ width: "170px" }}
          />
          <p
            className="text-muted"
            style={{ fontSize: "13px", lineHeight: "20px" }}
          >
            Personalized advice on life and health insurance with expert
            guidance. No spam, no mis-selling, and completely unbiased
            recommendations.
          </p>
        </div>

        <div className="col-12 mt-3">
          <Link
            to="/signup"
            className="btn btn-primary px-5 py-2 fs-5 text-decoration-none"
            style={{ borderRadius: "4px", display: "inline-block" }}
          >
            Sign up for free
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Universe;
