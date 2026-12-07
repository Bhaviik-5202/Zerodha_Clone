import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="zerodha-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              src="/media/logo.svg"
              alt="Zerodha Logo"
              className="footer-logo"
            />
            <p className="copyright">
              &copy; 2010 - 2026, Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>
            <div className="social-icons">
              <Link to="https://x.com/zerodha" className="social-link" aria-label="Twitter" target="_blank">
                <i className="fa-brands fa-x-twitter"></i>
              </Link>
              <Link to="https://www.facebook.com/zerodha.social" className="social-link" aria-label="Facebook" target="_blank">
                <i className="fa-brands fa-facebook"></i>
              </Link>
              <Link to="https://www.instagram.com/zerodhaonline/" className="social-link" aria-label="LinkedIn" target="_blank">
                <i className="fa-brands fa-linkedin-in"></i>
              </Link>
              <Link to="https://linkedin.com/company/zerodha" className="social-link" aria-label="Instagram" target="_blank">
                <i className="fa-brands fa-instagram"></i>
              </Link>
            </div>

            <div className="app-badges">
              <a
                href="https://play.google.com/store/apps/details?id=com.zerodha.kite3&hl=en&pli=1"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/media/googlePlayBadge.svg"
                  alt="Get it on Google Play"
                  className="app-badge-img"
                />
              </a>
              <a
                href="https://apps.apple.com/in/app/kite-zerodha/id1449453802"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/media/appstoreBadge.svg"
                  alt="Download on the App Store"
                  className="app-badge-img"
                />
              </a>
            </div>
          </div>

          <div>
            <h5>Company</h5>
            <ul className="footer-links">
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/about">Philosophy</Link>
              </li>
              <li>
                <a href="https://zerodha.com/media" target="_blank" rel="noreferrer">Press &amp; media</a>
              </li>
              <li>
                <a href="https://careers.zerodha.com/" target="_blank" rel="noreferrer">Careers</a>
              </li>
              <li>
                <a href="https://zerodha.com/cares" target="_blank" rel="noreferrer">Zerodha Cares (CSR)</a>
              </li>
              <li>
                <a href="https://zerodha.tech/" target="_blank" rel="noreferrer">Zerodha.tech</a>
              </li>
              <li>
                <a href="https://zerodha.com/open-source" target="_blank" rel="noreferrer">Open source</a>
              </li>
              <li>
                <Link to="/signup">Referral program</Link>
              </li>
            </ul>
          </div>

          <div>
            <h5>Support</h5>
            <ul className="footer-links">
              <li>
                <Link to="/support">Contact us</Link>
              </li>
              <li>
                <Link to="/support">Support portal</Link>
              </li>
              <li>
                <Link to="/support">How to file a complaint?</Link>
              </li>
              <li>
                <Link to="/support">Status of your complaints</Link>
              </li>
              <li>
                <a href="https://zerodha.com/marketintel/bulletin/" target="_blank" rel="noreferrer">Bulletin</a>
              </li>
              <li>
                <a href="https://zerodha.com/marketintel/circulars/" target="_blank" rel="noreferrer">Circular</a>
              </li>
              <li>
                <a href="https://zerodha.com/z-connect/" target="_blank" rel="noreferrer">Z-Connect blog</a>
              </li>
              <li>
                <Link to="/products">Downloads</Link>
              </li>
            </ul>
          </div>

          <div>
            <h5>Account</h5>
            <ul className="footer-links">
              <li>
                <Link to="/signup">Open demat account</Link>
              </li>
              <li>
                <Link to="/signup">Minor demat account</Link>
              </li>
              <li>
                <Link to="/signup">NRI demat account</Link>
              </li>
              <li>
                <Link to="/signup">HUF demat account</Link>
              </li>
              <li>
                <Link to="/products">Commodity</Link>
              </li>
              <li>
                <Link to="/support">Dematerialisation</Link>
              </li>
              <li>
                <Link to="/support">Fund transfer</Link>
              </li>
              <li>
                <Link to="/pricing">MTF</Link>
              </li>
            </ul>
          </div>

          <div>
            <h5>Quick links</h5>
            <ul className="footer-links">
              <li>
                <Link to="/products">Upcoming IPOs</Link>
              </li>
              <li>
                <Link to="/pricing">Brokerage charges</Link>
              </li>
              <li>
                <a href="https://zerodha.com/marketintel/holiday-calendar/" target="_blank" rel="noreferrer">Market holidays</a>
              </li>
              <li>
                <a href="https://zerodha.com/markets/" target="_blank" rel="noreferrer">Economic calendar</a>
              </li>
              <li>
                <Link to="/pricing">Calculators</Link>
              </li>
              <li>
                <a href="https://zerodha.com/markets/" target="_blank" rel="noreferrer">Markets</a>
              </li>
              <li>
                <Link to="/products">Sectors</Link>
              </li>
              <li>
                <a href="https://zerodha.com/markets/" target="_blank" rel="noreferrer">Gift Nifty</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <p className="legal-text">
            Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI - SEBI
            Registration No.: INZ000031633. CDSL/NSDL: Depository services
            through Zerodha Broking Ltd. - SEBI Registration No.:
            IN-DP-431-2019. Registered Address: Zerodha Broking Ltd., #153/154,
            4th Cross, Dollars Colony, Opp. Clarence Public School, J.P. Nagar
            4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints
            pertaining to securities broking, please write to{" "}
            <Link to="mailto:complaints@zerodha.com">complaints@zerodha.com</Link>;
            for DP-related queries, write to{" "}
            <Link to="mailto:dp@zerodha.com">dp@zerodha.com</Link>. Please ensure
            you carefully read the Risk Disclosure Document as prescribed by
            SEBI.
          </p>

          <p className="legal-text">
            <strong>Procedure to file a complaint on SEBI SCORES:</strong>{" "}
            Register on the SCORES portal. Mandatory details include Name, PAN,
            Address, Mobile Number and Email ID. Benefits include effective
            communication and speedy grievance redressal.
          </p>

          <p className="legal-text">
            <strong>
              Smart Online Dispute Resolution | Grievances Redressal Mechanism
            </strong>
          </p>

          <p className="legal-text">
            Investments in securities market are subject to market risks. Read
            all the related documents carefully before investing.
          </p>

          <p className="legal-text">
            <strong>Attention investors:</strong> 1) Stock brokers can accept
            securities as margins from clients only by way of pledge in the
            depository system w.e.f September 01, 2020. 2) Update your e-mail
            and phone number with your stock broker / depository participant and
            receive OTP directly from depository on your e-mail and/or mobile
            number to create pledge. 3) Check your securities / MF / bonds in
            the consolidated account statement issued by NSDL/CDSL every month.
          </p>

          <p className="legal-text">
            India's largest broker based on network as per NSE.
          </p>

          <p className="legal-text">
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers/depository
            participants. Receive information of your transactions directly from
            Exchange/Depositories on your mobile/email at the end of the day.
            Issued in the interest of investors. KYC is one time exercise while
            dealing in securities markets - once KYC is done through a SEBI
            registered intermediary (broker, DP, Mutual Fund etc.), you need not
            undergo the same process again when you approach another
            intermediary."
          </p>

          <p className="legal-text">
            Dear Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>

          <p className="legal-text">
            Customers availing insurance advisory services offered by Ditto
            (Tactical Consulting Private Limited | IRDAI Registered Corporate
            Agent (Composite) License No CA0738) will not have access to the
            exchange investor grievance redressal forum, SEBI SCORES/ODR, or
            arbitration mechanism for such products.
          </p>

          <p className="legal-text">
            Fixed deposit products offered on this platform are third-party
            products (TPP) and are not Exchange traded products. These are
            offered through Blostem Fintech Private Limited. Zerodha Broking
            Limited (SEBI Registration No.: INZ000031633) is acting solely as a
            distributor for these products. Any disputes arising with respect to
            such distribution activity will not have access to SEBI SCORES/ODR,
            Exchange Investor Grievance Redressal Forum, or Arbitration
            mechanism. Fixed deposits are regulated by the Reserve Bank of India
            (RBI).
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
