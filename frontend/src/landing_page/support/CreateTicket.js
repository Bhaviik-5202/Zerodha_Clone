import React from "react";
import { Link } from "react-router-dom";

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2">To create a ticket, select a relevant topic</h1>
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-user" aria-hidden="true"></i>
            Account Opening
          </h4>
          <Link
            to="/online-account-opening"
            style={{ textDecoration: "none", lineHeight: "2.5" }}
          >
            Resident individual
          </Link>
          <br />
          <Link
            to="/offline-account-opening"
            style={{ textDecoration: "none", lineHeight: "2.5" }}
          >
            Minor
          </Link>
          <br />
          <Link
            to="/company-partnership-huf-account"
            style={{ textDecoration: "none", lineHeight: "2.5" }}
          >
            Non Resident Indian (NRI)
          </Link>
          <br />
          <Link
            to="/account-opening"
            style={{ textDecoration: "none", lineHeight: "2.5" }}
          >
            Company, Partnership, HUF and LLP
          </Link>
          <br />
          <Link
            to="/nri-account-opening"
            style={{ textDecoration: "none", lineHeight: "2.5" }}
          >
            Glossary
          </Link>
          <br />
          <Link
            to="/charges-at-zerodha"
            style={{ textDecoration: "none", lineHeight: "2.5" }}
          >
            Charges at Zerodha
          </Link>
          <br />
        </div>
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-user-circle" aria-hidden="true"></i> Your Zerodha
            Account
          </h4>
          <Link
            to="/online-account-opening"
            style={{ textDecoration: "none", lineHeight: "2.5" }}
          >
            Your Profile
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            OfAccount modification
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Company, Partnership and HUF Account
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Client Master Report (CMR) and Depository Participant (DP)
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Nomination
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Transfer and conversion of securities
          </Link>
        </div>
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-paper-plane" aria-hidden="true"></i> Kite
          </h4>
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            IPO
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Trading FAQs
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Margin Trading Facility (MTF) and Margins
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Charts and orders
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Alerts and Nudges
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            General
          </Link>
        </div>
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-wallet" aria-hidden="true"></i> Funds
          </h4>
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Add money
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Withdraw money
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Add bank accounts
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            eMandates
          </Link>
        </div>
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-coins" aria-hidden="true"></i> Coin
          </h4>
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Mutual funds
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Offline Account Opening
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            National Pension Scheme (NPS)
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Fixed Deposit (FD)
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Features on Coin
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Payments and Orders
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            General
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Getting Started
          </Link>
          <br />
        </div>
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-desktop" aria-hidden="true"></i> Console
          </h4>
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Portfolio
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Corporate actions
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Funds statement
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Reports
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Profile
          </Link>
          <br />
          <Link to="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Segments
          </Link>
          <br />
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
