import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";

jest.mock("./api/client", () => ({
  FRONTEND_URL: "http://localhost:3000",
  bootstrapAuthFromHash: () => localStorage.getItem("token"),
  api: {
    get: jest.fn(() => Promise.resolve({ data: {} })),
    post: jest.fn(() => Promise.resolve({ data: {} })),
  },
}));

import Home from "./components/Home";
import BuyActionWindow from "./components/BuyActionWindow";
import Funds from "./components/Funds";
import Apps from "./components/Apps";
import { api } from "./api/client";

describe("Dashboard Components", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  test("Home shows login gate when unauthenticated", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText(/Login required for Kite/i)).toBeInTheDocument();
  });

  test("BuyActionWindow pre-fills price and updates margin required", () => {
    render(<BuyActionWindow uid="INFY" mode="BUY" initialPrice={1500} />);
    expect(screen.getByText("Margin required ₹1500.00")).toBeInTheDocument();

    const qtyInput = screen.getByDisplayValue("1");
    fireEvent.change(qtyInput, { target: { value: "3" } });
    expect(screen.getByText("Margin required ₹4500.00")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "SELL" }));
    expect(screen.getByText("SELL INFY")).toBeInTheDocument();
  });

  test("Funds displays API balances and opens Add Funds form", async () => {
    api.get.mockResolvedValueOnce({
      data: {
        availableCash: 50000,
        usedMargin: 12000,
        openingBalance: 62000,
        payin: 5000,
        payout: 0,
      },
    });

    render(<Funds />);
    await waitFor(() => {
      expect(screen.getAllByText(/50,000\.00/).length).toBeGreaterThan(0);
    });

    fireEvent.click(screen.getByRole("button", { name: /Add funds/i }));
    expect(screen.getByText(/Add Funds \(UPI\)/i)).toBeInTheDocument();
  });

  test("Apps renders ecosystem cards from API", async () => {
    api.get.mockResolvedValueOnce({
      data: [
        { name: "Console", tag: "Backoffice", description: "Reports", actionLabel: "View", to: "/holdings", external: false },
        { name: "Coin", tag: "Mutual Funds", description: "Direct MF", actionLabel: "Open", href: "https://coin.zerodha.com", external: true },
        { name: "Varsity", tag: "Education", description: "Modules", actionLabel: "Learn", href: "https://zerodha.com/varsity/", external: true },
      ],
    });

    render(
      <MemoryRouter>
        <Apps />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Console")).toBeInTheDocument();
    });
    expect(screen.getByText("Coin")).toBeInTheDocument();
    expect(screen.getByText("Varsity")).toBeInTheDocument();
  });
});
