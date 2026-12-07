import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";
import Brokerage from "../landing_page/pricing/Brokerage";

describe("Hero Component", () => {
  test("renders the hero showcase", () => {
    render(
      <BrowserRouter>
        <Hero />
      </BrowserRouter>
    );
    const heroImage = screen.getByAltText(/Zerodha platform showcase/i);
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "/media/main.svg");
  });
});

describe("Brokerage Calculator", () => {
  test("calculates turnover and switches segments", () => {
    render(<Brokerage />);
    expect(screen.getByText(/Brokerage calculator/i)).toBeInTheDocument();
    expect(screen.getByText("₹210000.00")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Equity Delivery/i }));
    expect(screen.getByText("₹0.00")).toBeInTheDocument();
  });
});
