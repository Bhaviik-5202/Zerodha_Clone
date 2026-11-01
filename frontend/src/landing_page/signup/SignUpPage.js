import React, { useState } from "react";
import { Link } from "react-router-dom";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";
const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3002";


const FAQS = [
  {
    q: "What is a Zerodha account",
    a: "A Zerodha account is a combined demat and trading account that allows investors to buy, sell, and hold securities digitally."
  },
  {
    q: "What documents are required to open a demat account?",
    a: (
      <div>
        <p>The following documents are required to open a Zerodha account online:</p>
        <ul>
          <li>PAN number</li>
          <li>Aadhaar Card (Linked with a phone number for OTP verification)</li>
          <li>Cancelled cheque or bank account statement (To link your bank account)</li>
          <li>Income proof (Required only if you wish to trade in Futures &amp; options)</li>
        </ul>
      </div>
    )
  },
  {
    q: "Is Zerodha account opening free?",
    a: <p>Yes, It is completely free.</p>
  },
  {
    q: "Are there any AMC (Account Maintenance Charges) for a demat account?",
    a: (
      <p>
        There is no AMC for the first year on all new resident individual accounts opened from June 1, 2026. From the second year, charges depend on the account type.<br />
        For Basic Services Demat Account (BSDA): Zero charges on holdings up to ₹4 lakh; ₹100/year between ₹4 lakh and ₹10 lakh.<br />
        For non-Basic Services Demat Account: ₹300 per year + GST.<br />
        To learn more about BSDA, <a href="https://support.zerodha.com/category/account-opening/online-account-opening/online-account-opening-process/articles/how-to-open-a-basic-service-demat-account-at-zerodha" target="_blank" rel="noreferrer">Click here</a>.
      </p>
    )
  },
  {
    q: "Can I open a demat account without a bank account?",
    a: (
      <p>
        To open a demat account, you must have a bank account in your name.<br />
        If UPI verification is completed successfully, no proof of bank is needed. However, if bank verification fails, you'll need to provide either a cancelled cheque or a bank statement to link your bank account to Zerodha.
      </p>
    )
  },
  {
    q: "What is a Basic Services Demat Account (BSDA)?",
    a: (
      <p>
        BSDA is a demat account designed for retail investors with smaller holdings. It automatically applies if you have only one demat account per PAN and holdings of up to ₹10 lakhs in it. You will not be charged any Account Maintenance Charge (AMC) for holdings up to ₹4 lakhs value, and only ₹25/quarter if holdings are between ₹4 lakhs and ₹10 lakhs.
      </p>
    )
  },
  {
    q: "Can I open a demat and trading account using the mobile app?",
    a: <p>Yes, You can open a demat and trading account completely online using the Zerodha Kite mobile app, available on Android and iOS.</p>
  }
];

export default function SignUpPage() {
  const [step, setStep] = useState(1);
  const [isLogin, setIsLogin] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleMode = () => {
    setIsLogin((prev) => !prev);
    setStep(1);
    setName("");
    setEmail("");
    setPassword("");
    setMobile("");
    setOtp("");
    setTermsAccepted(false);
    setErrors({});
    setMessage("");
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const scrollToForm = () => {
    const element = document.getElementById("signup-form-container");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleMobileSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    if (mobile.length !== 10) {
      setErrors({ mobile: "Please enter a valid 10-digit mobile number" });
      return;
    }
    setStep(2);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    if (otp.length !== 6) {
      setErrors({ otp: "Please enter a valid 6-digit OTP" });
      return;
    }
    setStep(3);
  };

  const validateSignupDetails = () => {
    const tempErrors = {};

    if (!name.trim()) {
      tempErrors.name = "Full name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      tempErrors.password = "Password is required";
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters long";
    }

    if (!termsAccepted) {
      tempErrors.terms = "You must accept the terms & privacy policy";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validateSignupDetails()) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setMessage("Signup successful! Redirecting to dashboard...");

      setTimeout(() => {
        window.location.href = DASHBOARD_URL;
      }, 1000);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setErrors({});

    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      tempErrors.password = "Password is required";
    }

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setMessage("Login successful! Redirecting to dashboard...");

      setTimeout(() => {
        window.location.href = DASHBOARD_URL;
      }, 1000);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-landing-page bg-white" style={{ fontFamily: "Inter, sans-serif" }}>

      <div className="container py-5 my-3 my-lg-4" id="signup-form-container">
        <div className="text-center mb-5 d-none d-lg-block">
          <h1 className="fw-normal text-dark mb-3" style={{ fontSize: "2.4rem", color: "#424242" }}>
            Open a free demat and trading account online
          </h1>
          <p className="text-muted fs-6">
            Start investing brokerage free and join a community of 1.6+ crore investors and traders
          </p>
        </div>

        <div className="row align-items-center justify-content-center g-5 mt-2">
          <div className="col-lg-6 col-md-12 text-center pe-lg-5">
            <img
              src="media/account_open.svg"
              alt="Zerodha account opening illustration"
              className="img-fluid"
              style={{ width: "100%", maxWidth: "450px", height: "auto" }}
            />
          </div>

          <div className="col-lg-5 col-md-8 ps-lg-5 text-start mt-4 mt-lg-0">
            <h1 className="show-on-mobile mobile-heading d-block d-lg-none fw-normal mb-4" style={{ fontSize: "1.8rem", color: "#424242" }}>
              Open a free demat &amp; trading account online
            </h1>

            {message && (
              <div
                className={`alert ${message.includes("successful") ? "alert-success" : "alert-danger"
                  } d-flex align-items-center py-2 px-3 mb-4 rounded-3 fs-6`}
                role="alert"
              >
                <i className={`fa-solid ${message.includes("successful") ? "fa-circle-check" : "fa-circle-exclamation"} me-2`}></i>
                <div>{message}</div>
              </div>
            )}

            {isLogin ? (
              <div>
                <h2 className="fw-normal mb-1 text-dark" style={{ fontSize: "1.9rem" }}>
                  Login to Console
                </h2>
                <p className="text-muted mb-4 small">
                  Access your dashboard using credentials
                </p>

                <form onSubmit={handleLoginSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label fw-semibold text-secondary small">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className={`form-control form-control-lg ${errors.email ? "is-invalid" : ""}`}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      required
                      style={{ padding: "12px", fontSize: "0.95rem" }}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-secondary small">
                      Password
                    </label>
                    <input
                      type="password"
                      className={`form-control form-control-lg ${errors.password ? "is-invalid" : ""}`}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      required
                      style={{ padding: "12px", fontSize: "0.95rem" }}
                    />
                    {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary fw-semibold w-100"
                    disabled={loading}
                    style={{
                      backgroundColor: "#387ed1",
                      borderColor: "#387ed1",
                      fontSize: "1.05rem",
                      padding: "12px",
                      borderRadius: "3px"
                    }}
                  >
                    {loading ? "Logging in..." : "Continue"}
                  </button>
                </form>

                <div className="mt-4 pt-2">
                  <p className="text-muted mb-0 small">
                    Don't have an account?{" "}
                    <span onClick={toggleMode} className="text-primary fw-semibold" style={{ cursor: "pointer" }}>
                      Sign up here
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <div>
                {step === 1 && (
                  <div>
                    <h2 className="fw-normal mb-1 text-dark" style={{ fontSize: "1.8rem", color: "#424242" }}>
                      Signup now
                    </h2>
                    <span className="signup-help d-block text-muted mb-4 small">
                      Or track your existing application
                    </span>

                    <form onSubmit={handleMobileSubmit} noValidate>
                      <div
                        className={`input-group mb-3 ${errors.mobile ? "is-invalid" : ""}`}
                        style={{ border: "1px solid #ced4da", borderRadius: "4px", overflow: "hidden" }}
                      >
                        <span
                          className="input-group-text bg-white border-0 text-secondary d-flex gap-2 align-items-center"
                          style={{ padding: "12px 14px", fontSize: "0.95rem" }}
                        >
                          <span style={{ fontSize: "1.1rem" }}>🇮🇳</span> +91
                        </span>

                        <span className="bg-white d-flex align-items-center py-2" style={{ width: "1px" }}>
                          <span style={{ height: "22px", width: "1px", backgroundColor: "#ced4da" }}></span>
                        </span>

                        <input
                          type="tel"
                          maxLength="10"
                          className="form-control border-0"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                          placeholder="Enter your mobile number"
                          required
                          style={{ padding: "12px 16px", fontSize: "0.95rem", boxShadow: "none" }}
                        />
                      </div>

                      {errors.mobile && (
                        <div className="text-danger small mb-3">{errors.mobile}</div>
                      )}

                      <button
                        type="submit"
                        className="btn btn-primary fw-semibold mb-3 w-100"
                        style={{
                          backgroundColor: "#387ed1",
                          borderColor: "#387ed1",
                          fontSize: "1.05rem",
                          padding: "12px 24px",
                          borderRadius: "3px"
                        }}
                      >
                        Get OTP
                      </button>
                    </form>

                    <p className="text-muted mb-4" style={{ fontSize: "0.75rem", lineHeight: "1.4" }}>
                      By proceeding, you agree to the Zerodha{" "}
                      <a href="https://zerodha.com/terms-and-conditions" target="_blank" className="text-primary text-decoration-none" rel="noreferrer">
                        terms
                      </a>{" "}
                      &amp;{" "}
                      <a href="https://zerodha.com/privacy-policy" target="_blank" className="text-primary text-decoration-none" rel="noreferrer">
                        privacy policy
                      </a>
                      .
                    </p>

                    <hr />

                    <div className="mt-4 pt-1">
                      <p className="mb-0 text-muted small">
                        Looking to open NRI account?{" "}
                        <a href="https://zerodha.com/open-account/nri/" target="_blank" className="text-primary text-decoration-none fw-medium" rel="noreferrer">
                          Click here
                        </a>
                      </p>
                      <p className="mb-0 mt-2 text-muted small">
                        Already have an account?{" "}
                        <span onClick={toggleMode} className="text-primary fw-semibold" style={{ cursor: "pointer" }}>
                          Login here
                        </span>
                      </p>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="fw-normal mb-1 text-dark" style={{ fontSize: "1.9rem" }}>
                      Confirm OTP
                    </h2>
                    <p className="text-muted mb-4 small">
                      Enter the 6-digit OTP sent to +91 {mobile}
                    </p>

                    <form onSubmit={handleOtpSubmit} noValidate>
                      <div className="mb-3">
                        <input
                          type="text"
                          maxLength="6"
                          className={`form-control form-control-lg ${errors.otp ? "is-invalid" : ""}`}
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                          placeholder="Enter 6-digit OTP"
                          required
                          style={{ padding: "12px", fontSize: "1rem" }}
                        />
                        {errors.otp && <div className="invalid-feedback">{errors.otp}</div>}
                        <div className="form-text text-muted small mt-1">
                          Hint: Enter any 6 digits to proceed.
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary fw-semibold mb-3 w-100"
                        style={{
                          backgroundColor: "#387ed1",
                          borderColor: "#387ed1",
                          padding: "12px",
                          borderRadius: "3px"
                        }}
                      >
                        Verify OTP
                      </button>
                    </form>

                    <span onClick={() => setStep(1)} className="text-primary small fw-medium" style={{ cursor: "pointer" }}>
                      <i className="fa-solid fa-arrow-left me-1"></i> Change mobile number
                    </span>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="fw-normal mb-1 text-dark" style={{ fontSize: "1.8rem" }}>
                      Create account
                    </h2>
                    <p className="text-muted mb-4 small">
                      Setup your email, name &amp; secure password
                    </p>

                    <form onSubmit={handleSignupSubmit} noValidate>
                      <div className="mb-3">
                        <label className="form-label fw-semibold text-secondary small">
                          Full Name
                        </label>
                        <input
                          type="text"
                          className={`form-control form-control-lg ${errors.name ? "is-invalid" : ""}`}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          required
                          style={{ padding: "12px", fontSize: "0.95rem" }}
                        />
                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold text-secondary small">
                          Email Address
                        </label>
                        <input
                          type="email"
                          className={`form-control form-control-lg ${errors.email ? "is-invalid" : ""}`}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          required
                          style={{ padding: "12px", fontSize: "0.95rem" }}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold text-secondary small">
                          Password
                        </label>
                        <input
                          type="password"
                          className={`form-control form-control-lg ${errors.password ? "is-invalid" : ""}`}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Create password (min 6 chars)"
                          required
                          style={{ padding: "12px", fontSize: "0.95rem" }}
                        />
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                      </div>

                      <div className="form-check mb-4">
                        <input
                          type="checkbox"
                          className={`form-check-input ${errors.terms ? "is-invalid" : ""}`}
                          id="termsCheck"
                          checked={termsAccepted}
                          onChange={(e) => setTermsAccepted(e.target.checked)}
                        />
                        <label
                          className="form-check-label text-muted"
                          htmlFor="termsCheck"
                          style={{ userSelect: "none", fontSize: "0.8rem", cursor: "pointer" }}
                        >
                          I agree to the{" "}
                          <a href="https://zerodha.com/terms-and-conditions" target="_blank" className="text-primary text-decoration-none" rel="noreferrer">
                            Terms of Service
                          </a>{" "}
                          and{" "}
                          <a href="https://zerodha.com/privacy-policy" target="_blank" className="text-primary text-decoration-none" rel="noreferrer">
                            Privacy Policy
                          </a>
                          .
                        </label>
                        {errors.terms && <div className="invalid-feedback">{errors.terms}</div>}
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary fw-semibold w-100"
                        disabled={loading}
                        style={{
                          backgroundColor: "#387ed1",
                          borderColor: "#387ed1",
                          padding: "12px",
                          borderRadius: "3px"
                        }}
                      >
                        {loading ? "Signing up..." : "Sign Up"}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="container py-5 my-5 border-top">
        <h3 className="text-center fw-normal text-dark mb-5 fs-3" style={{ letterSpacing: "-0.5px" }}>
          Investment options with Zerodha demat account
        </h3>

        <div className="row g-5 justify-content-center">
          <div className="col-md-6 col-lg-5 d-flex gap-4 align-items-start">
            <img
              src="media/stocks-acop.svg"
              alt="Stocks"
              style={{ width: "55px", height: "55px", objectFit: "contain" }}
            />
            <div>
              <h5 className="fw-semibold text-dark mb-1">Stocks</h5>
              <p className="text-muted small">Invest in all exchange-listed securities</p>
            </div>
          </div>

          <div className="col-md-6 col-lg-5 d-flex gap-4 align-items-start">
            <img
              src="media/mf-acop.svg"
              alt="Mutual funds"
              style={{ width: "55px", height: "55px", objectFit: "contain" }}
            />
            <div>
              <h5 className="fw-semibold text-dark mb-1">Mutual funds</h5>
              <p className="text-muted small">Invest in commission-free direct mutual funds</p>
            </div>
          </div>

          <div className="col-md-6 col-lg-5 d-flex gap-4 align-items-start">
            <img
              src="media/ipo-acop.svg"
              alt="IPO"
              style={{ width: "55px", height: "55px", objectFit: "contain" }}
            />
            <div>
              <h5 className="fw-semibold text-dark mb-1">IPO</h5>
              <p className="text-muted small">Apply to the latest IPOs instantly via UPI</p>
            </div>
          </div>

          <div className="col-md-6 col-lg-5 d-flex gap-4 align-items-start">
            <img
              src="media/fo-acop.svg"
              alt="Futures & Options"
              style={{ width: "55px", height: "55px", objectFit: "contain" }}
            />
            <div>
              <h5 className="fw-semibold text-dark mb-1">Futures & options</h5>
              <p className="text-muted small">Hedge and mitigate market risk through simplified F&amp;O trading</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-5">
          <Link
            to="/products"
            className="btn btn-primary px-4 py-2 fw-semibold"
            style={{ backgroundColor: "#387ed1", borderColor: "#387ed1", borderRadius: "3px" }}
          >
            Explore Investments
          </Link>
        </div>
      </div>

      <div className="container py-5 my-5 border-top">
        <h3 className="text-center fw-normal text-dark mb-5 fs-3">
          Steps to open a demat account with Zerodha
        </h3>

        <div className="row align-items-center g-5 mt-2">
          <div className="col-lg-6 text-center pe-lg-5">
            <div
              className="card border-0 shadow-sm rounded-3 overflow-hidden bg-light"
              style={{ maxWidth: "480px", margin: "0 auto" }}
            >
              <div className="position-relative">
                <img
                  src="media/account_open.svg"
                  alt="Steps to open a demat account"
                  className="img-fluid w-100"
                  style={{ maxHeight: "250px", objectFit: "cover" }}
                />
                <div
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-10 hover-bg-opacity-25 transition-all"
                  style={{ transition: "all 0.2s" }}
                >
                  <div
                    className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center shadow-lg"
                    style={{ width: "65px", height: "65px" }}
                  >
                    <i className="fa-solid fa-play fs-4 ps-1"></i>
                  </div>
                </div>
              </div>
              <div className="bg-light p-3 text-center border-top">
                <span className="text-secondary small fw-medium">
                  Video: Guide on How to open Zerodha Account
                </span>
              </div>
            </div>
          </div>

          <div className="col-lg-6 ps-lg-5">
            <div className="d-flex flex-column justify-content-center h-100 py-3 text-start">
              <div className="d-flex align-items-center mb-4">
                <span className="fs-5 text-muted me-4 fw-normal" style={{ minWidth: "25px", color: "#8c8c8c" }}>
                  01
                </span>
                <p className="text-secondary mb-0 fs-5" style={{ color: "#424242" }}>Enter the requested details</p>
              </div>

              <div className="d-flex align-items-center mb-4">
                <span className="fs-5 text-muted me-4 fw-normal" style={{ minWidth: "25px", color: "#8c8c8c" }}>
                  02
                </span>
                <p className="text-secondary mb-0 fs-5" style={{ color: "#424242" }}>Complete e-sign &amp; verification</p>
              </div>

              <div className="d-flex align-items-center">
                <span className="fs-5 text-muted me-4 fw-normal" style={{ minWidth: "25px", color: "#8c8c8c" }}>
                  03
                </span>
                <p className="text-secondary mb-0 fs-5" style={{ color: "#424242" }}>Start investing!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5 my-5 border-top">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 text-center pe-lg-5">
            <img
              src="media/acop-benefits.svg"
              alt="benefits of Zerodha"
              className="img-fluid"
              style={{ width: "90%", maxWidth: "420px", height: "auto" }}
            />
            <h2 className="mt-4 fw-normal text-dark fs-4" style={{ letterSpacing: "-0.5px" }}>
              Benefits of opening a Zerodha demat account
            </h2>
          </div>

          <div className="col-lg-6 ps-lg-5">
            <div className="mb-4">
              <h3 className="fw-normal text-dark mb-2 fs-5" style={{ color: "#424242" }}>Unbeatable pricing</h3>
              <p className="text-muted" style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                Zero charges for equity &amp; mutual fund investments. Flat ₹20 fees for intraday and F&amp;O trades.
              </p>
            </div>

            <div className="mb-4">
              <h3 className="fw-normal text-dark mb-2 fs-5" style={{ color: "#424242" }}>Best investing experience</h3>
              <p className="text-muted" style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                Simple and intuitive trading platform with an easy-to-understand user interface.
              </p>
            </div>

            <div className="mb-4">
              <h3 className="fw-normal text-dark mb-2 fs-5" style={{ color: "#424242" }}>No spam or gimmicks</h3>
              <p className="text-muted" style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                Committed to transparency — no gimmicks, spam, "gamification", or intrusive push notifications.
              </p>
            </div>

            <div>
              <h3 className="fw-normal text-dark mb-2 fs-5" style={{ color: "#424242" }}>The Zerodha universe</h3>
              <p className="text-muted" style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                More than just an app — gain free access to the entire ecosystem of our partner products.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid py-5 text-center border-top" style={{ backgroundColor: "#fbfbfb" }}>
        <div className="container py-4">
          <h2 className="fw-normal text-dark mb-3 fs-2">Open a Zerodha account</h2>
          <p className="text-muted fs-6 mb-4">
            Simple and intuitive apps · ₹0 for investments · ₹20 for intraday and F&amp;O trades.
          </p>
          <button
            onClick={scrollToForm}
            className="btn btn-primary btn-lg px-5 py-3 fw-semibold shadow-sm"
            style={{
              backgroundColor: "#387ed1",
              borderColor: "#387ed1",
              fontSize: "1.05rem",
              borderRadius: "3px",
            }}
          >
            Signup for free
          </button>
        </div>
      </div>

    </div>
  );
}
