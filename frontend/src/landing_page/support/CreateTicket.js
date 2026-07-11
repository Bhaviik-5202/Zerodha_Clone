import React from "react";
import { Link } from "react-router-dom";

function CreateTicket() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fs-3 fw-semibold text-dark">
          To create a ticket, select a relevant topic
        </h2>
        <p className="text-muted">
          Browse by category to find step-by-step help articles and documentation
        </p>
      </div>

      <div className="row g-4">
        {/* Account Opening Card */}
        <div className="col-lg-4 col-md-6 col-12">
          <div className="support-card h-100">
            <h4 className="fs-5 fw-bold text-dark mb-4 d-flex align-items-center">
              <i className="fa-solid fa-circle-user text-primary me-2"></i>
              Account Opening
            </h4>
            <div className="d-flex flex-column">
              <Link to="/online-account-opening" className="support-link">
                Resident individual
              </Link>
              <Link to="/offline-account-opening" className="support-link">
                Minor
              </Link>
              <Link to="/company-partnership-huf-account" className="support-link">
                Non Resident Indian (NRI)
              </Link>
              <Link to="/account-opening" className="support-link">
                Company, Partnership, HUF and LLP
              </Link>
              <Link to="/nri-account-opening" className="support-link">
                Glossary
              </Link>
              <Link to="/charges-at-zerodha" className="support-link">
                Charges at Zerodha
              </Link>
            </div>
          </div>
        </div>

        {/* Your Zerodha Account Card */}
        <div className="col-lg-4 col-md-6 col-12">
          <div className="support-card h-100">
            <h4 className="fs-5 fw-bold text-dark mb-4 d-flex align-items-center">
              <i className="fa-regular fa-user text-primary me-2"></i>
              Your Zerodha Account
            </h4>
            <div className="d-flex flex-column">
              <Link to="/online-account-opening" className="support-link">
                Your Profile
              </Link>
              <Link to="" className="support-link">
                OfAccount modification
              </Link>
              <Link to="" className="support-link">
                Company, Partnership and HUF Account
              </Link>
              <Link to="" className="support-link">
                Client Master Report (CMR) and Depository Participant (DP)
              </Link>
              <Link to="" className="support-link">
                Nomination
              </Link>
              <Link to="" className="support-link">
                Transfer and conversion of securities
              </Link>
            </div>
          </div>
        </div>

        {/* Kite Card */}
        <div className="col-lg-4 col-md-6 col-12">
          <div className="support-card h-100">
            <h4 className="fs-5 fw-bold text-dark mb-4 d-flex align-items-center">
              <i className="fa-solid fa-paper-plane text-primary me-2"></i>
              Kite
            </h4>
            <div className="d-flex flex-column">
              <Link to="" className="support-link">
                IPO
              </Link>
              <Link to="" className="support-link">
                Trading FAQs
              </Link>
              <Link to="" className="support-link">
                Margin Trading Facility (MTF) and Margins
              </Link>
              <Link to="" className="support-link">
                Charts and orders
              </Link>
              <Link to="" className="support-link">
                Alerts and Nudges
              </Link>
              <Link to="" className="support-link">
                General
              </Link>
            </div>
          </div>
        </div>

        {/* Funds Card */}
        <div className="col-lg-4 col-md-6 col-12">
          <div className="support-card h-100">
            <h4 className="fs-5 fw-bold text-dark mb-4 d-flex align-items-center">
              <i className="fa-solid fa-wallet text-primary me-2"></i>
              Funds
            </h4>
            <div className="d-flex flex-column">
              <Link to="" className="support-link">
                Add money
              </Link>
              <Link to="" className="support-link">
                Withdraw money
              </Link>
              <Link to="" className="support-link">
                Add bank accounts
              </Link>
              <Link to="" className="support-link">
                eMandates
              </Link>
            </div>
          </div>
        </div>

        {/* Coin Card */}
        <div className="col-lg-4 col-md-6 col-12">
          <div className="support-card h-100">
            <h4 className="fs-5 fw-bold text-dark mb-4 d-flex align-items-center">
              <i className="fa-solid fa-coins text-primary me-2"></i>
              Coin
            </h4>
            <div className="d-flex flex-column">
              <Link to="" className="support-link">
                Mutual funds
              </Link>
              <Link to="" className="support-link">
                Offline Account Opening
              </Link>
              <Link to="" className="support-link">
                National Pension Scheme (NPS)
              </Link>
              <Link to="" className="support-link">
                Fixed Deposit (FD)
              </Link>
              <Link to="" className="support-link">
                Features on Coin
              </Link>
              <Link to="" className="support-link">
                Payments and Orders
              </Link>
              <Link to="" className="support-link">
                General
              </Link>
              <Link to="" className="support-link">
                Getting Started
              </Link>
            </div>
          </div>
        </div>

        {/* Console Card */}
        <div className="col-lg-4 col-md-6 col-12">
          <div className="support-card h-100">
            <h4 className="fs-5 fw-bold text-dark mb-4 d-flex align-items-center">
              <i className="fa-solid fa-desktop text-primary me-2"></i>
              Console
            </h4>
            <div className="d-flex flex-column">
              <Link to="" className="support-link">
                Portfolio
              </Link>
              <Link to="" className="support-link">
                Corporate actions
              </Link>
              <Link to="" className="support-link">
                Funds statement
              </Link>
              <Link to="" className="support-link">
                Reports
              </Link>
              <Link to="" className="support-link">
                Profile
              </Link>
              <Link to="" className="support-link">
                Segments
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
