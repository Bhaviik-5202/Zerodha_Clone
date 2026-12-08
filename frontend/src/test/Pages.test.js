import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Link, Routes, Route } from "react-router-dom";
import "@testing-library/jest-dom";
import SignUpPage from "../landing_page/signup/SignUpPage";
import SupportPage from "../landing_page/support/SupportPage";
import ProductsHero from "../landing_page/products/Hero";
import ScrollToTop from "../landing_page/ScrollToTop";

describe("SignUpPage Flow", () => {
  beforeEach(() => {
    global.fetch = jest.fn((url) => {
      const target = String(url);
      if (target.includes("/public/faqs")) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve([
              {
                question: "What is a Zerodha account?",
                answer:
                  "A Zerodha account is a combined demat and trading account.",
              },
            ]),
        });
      }
      if (target.includes("/auth/send-otp")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ message: "OTP sent", demoOtp: "123456" }),
        });
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ verified: true }),
      });
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("validates mobile number, requests server OTP, and renders DB FAQs", async () => {
    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Get OTP/i }));
    expect(
      screen.getByText(/Please enter a valid 10-digit mobile number/i)
    ).toBeInTheDocument();

    const mobileInput = screen.getByPlaceholderText(/Enter your mobile number/i);
    fireEvent.change(mobileInput, { target: { value: "9876543210" } });
    fireEvent.click(screen.getByRole("button", { name: /Get OTP/i }));

    await waitFor(() => {
      expect(screen.getByText(/Confirm OTP/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Demo OTP from server: 123456/i)).toBeInTheDocument();

    const faqBtn = await screen.findByText(/What is a Zerodha account\?/i);
    fireEvent.click(faqBtn);
    expect(
      screen.getByText(/combined demat and trading account/i)
    ).toBeInTheDocument();
  });
});

describe("SupportPage Flow", () => {
  beforeEach(() => {
    global.fetch = jest.fn((url, options) => {
      const target = String(url);
      if (target.includes("/support/categories")) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve([
              {
                title: "Your Zerodha Account",
                icon: "fa-regular fa-user",
                topics: ["Nomination"],
              },
              {
                title: "Kite",
                icon: "fa-solid fa-paper-plane",
                topics: ["IPO"],
              },
            ]),
        });
      }
      if (options?.method === "POST") {
        const body = JSON.parse(options.body);
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              ticket: {
                ticketId: "ZRD-123456",
                status: "Open",
                createdAt: new Date().toISOString(),
                ...body,
              },
            }),
        });
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      });
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("filters DB help topics and creates a DB-backed support ticket", async () => {
    render(
      <MemoryRouter>
        <SupportPage />
      </MemoryRouter>
    );

    const nominationBtn = await screen.findByRole("button", { name: "Nomination" });
    expect(nominationBtn).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/how do I activate F&O/i);
    fireEvent.change(searchInput, { target: { value: "Nomination" } });
    expect(screen.getByRole("button", { name: "Nomination" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "IPO" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Nomination" }));
    fireEvent.change(
      screen.getByPlaceholderText(/Provide details so our support team/i),
      { target: { value: "Need help updating nominee details." } }
    );
    fireEvent.click(screen.getByRole("button", { name: /Submit Ticket/i }));

    await waitFor(() => {
      expect(screen.getByText(/My Support Tickets \(1\)/i)).toBeInTheDocument();
    });
    expect(
      screen.getByText(/Need help updating nominee details\./i)
    ).toBeInTheDocument();
  });
});

describe("ScrollToTop Navigation", () => {
  test("resets window scroll to top (0, 0) on route navigation", () => {
    window.scrollTo = jest.fn();
    document.documentElement.scrollTop = 450;

    render(
      <MemoryRouter initialEntries={["/"]}>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={<Link to="/pricing">See Pricing</Link>}
          />
          <Route path="/pricing" element={<div>Pricing Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    window.scrollTo.mockClear();
    document.documentElement.scrollTop = 600;

    fireEvent.click(screen.getByRole("link", { name: /See Pricing/i }));

    expect(screen.getByText("Pricing Page")).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalled();
    expect(document.documentElement.scrollTop).toBe(0);
  });

  test("Products Hero investment offerings link navigates to /products", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<ProductsHero />} />
          <Route path="/products" element={<div>Products Destination</div>} />
        </Routes>
      </MemoryRouter>
    );

    const offeringsLink = screen.getByRole("link", {
      name: /investment offerings/i,
    });
    expect(offeringsLink).toHaveAttribute("href", "/products");

    fireEvent.click(offeringsLink);
    expect(screen.getByText("Products Destination")).toBeInTheDocument();
  });
});
