const { InstrumentModel } = require("../model/InstrumentModel");
const { MarketIndexModel } = require("../model/MarketIndexModel");
const { EcosystemAppModel } = require("../model/EcosystemAppModel");
const { FaqModel } = require("../model/FaqModel");
const { SupportCategoryModel } = require("../model/SupportCategoryModel");

const INITIAL_INSTRUMENTS = [
  { symbol: "INFY", company: "Infosys Ltd.", exchange: "NSE", sector: "IT", basePrice: 1555.45, price: 1555.45, percent: "-1.60%", isDown: true, isDefaultWatchlist: true },
  { symbol: "ONGC", company: "Oil & Natural Gas Corp.", exchange: "NSE", sector: "Energy", basePrice: 116.8, price: 116.8, percent: "-0.09%", isDown: true, isDefaultWatchlist: true },
  { symbol: "TCS", company: "Tata Consultancy Services", exchange: "NSE", sector: "IT", basePrice: 3194.8, price: 3194.8, percent: "-0.25%", isDown: true, isDefaultWatchlist: true },
  { symbol: "KPITTECH", company: "KPIT Technologies", exchange: "NSE", sector: "IT", basePrice: 266.45, price: 266.45, percent: "+3.54%", isDown: false, isDefaultWatchlist: true },
  { symbol: "QUICKHEAL", company: "Quick Heal Technologies", exchange: "NSE", sector: "IT", basePrice: 308.55, price: 308.55, percent: "-0.15%", isDown: true, isDefaultWatchlist: true },
  { symbol: "WIPRO", company: "Wipro Ltd.", exchange: "NSE", sector: "IT", basePrice: 577.75, price: 577.75, percent: "+0.32%", isDown: false, isDefaultWatchlist: true },
  { symbol: "M&M", company: "Mahindra & Mahindra", exchange: "NSE", sector: "Auto", basePrice: 779.8, price: 779.8, percent: "-0.01%", isDown: true, isDefaultWatchlist: true },
  { symbol: "RELIANCE", company: "Reliance Industries", exchange: "NSE", sector: "Energy", basePrice: 2112.4, price: 2112.4, percent: "+1.44%", isDown: false, isDefaultWatchlist: true },
  { symbol: "HUL", company: "Hindustan Unilever", exchange: "NSE", sector: "FMCG", basePrice: 2417.4, price: 2417.4, percent: "+1.04%", isDown: false, isDefaultWatchlist: true },
  { symbol: "BHARTIARTL", company: "Bharti Airtel Ltd.", exchange: "NSE", sector: "Telecom", basePrice: 541.15, price: 541.15, percent: "+2.99%", isDown: false, isDefaultWatchlist: false },
  { symbol: "HDFCBANK", company: "HDFC Bank Ltd.", exchange: "NSE", sector: "Banking", basePrice: 1522.35, price: 1522.35, percent: "+0.11%", isDown: false, isDefaultWatchlist: false },
  { symbol: "HINDUNILVR", company: "Hindustan Unilever Ltd.", exchange: "NSE", sector: "FMCG", basePrice: 2417.4, price: 2417.4, percent: "+0.21%", isDown: false, isDefaultWatchlist: false },
  { symbol: "ITC", company: "ITC Ltd.", exchange: "NSE", sector: "FMCG", basePrice: 207.9, price: 207.9, percent: "+0.80%", isDown: false, isDefaultWatchlist: false },
  { symbol: "SBIN", company: "State Bank of India", exchange: "NSE", sector: "Banking", basePrice: 430.2, price: 430.2, percent: "-0.34%", isDown: true, isDefaultWatchlist: false },
  { symbol: "TATAPOWER", company: "Tata Power Co.", exchange: "NSE", sector: "Energy", basePrice: 124.15, price: 124.15, percent: "-0.24%", isDown: true, isDefaultWatchlist: false },
  { symbol: "ICICIBANK", company: "ICICI Bank Ltd.", exchange: "NSE", sector: "Banking", basePrice: 1265.5, price: 1265.5, percent: "+0.74%", isDown: false, isDefaultWatchlist: false },
  { symbol: "AXISBANK", company: "Axis Bank Ltd.", exchange: "NSE", sector: "Banking", basePrice: 1142.8, price: 1142.8, percent: "+0.52%", isDown: false, isDefaultWatchlist: false },
  { symbol: "KOTAKBANK", company: "Kotak Mahindra Bank", exchange: "NSE", sector: "Banking", basePrice: 1785.2, price: 1785.2, percent: "-0.18%", isDown: true, isDefaultWatchlist: false },
  { symbol: "BAJFINANCE", company: "Bajaj Finance Ltd.", exchange: "NSE", sector: "Finance", basePrice: 6920.0, price: 6920.0, percent: "+1.12%", isDown: false, isDefaultWatchlist: false },
  { symbol: "MARUTI", company: "Maruti Suzuki India", exchange: "NSE", sector: "Auto", basePrice: 12450.0, price: 12450.0, percent: "+0.65%", isDown: false, isDefaultWatchlist: false },
  { symbol: "LT", company: "Larsen & Toubro", exchange: "NSE", sector: "Infra", basePrice: 3580.4, price: 3580.4, percent: "+0.91%", isDown: false, isDefaultWatchlist: false },
  { symbol: "TITAN", company: "Titan Company Ltd.", exchange: "NSE", sector: "Consumer", basePrice: 3290.1, price: 3290.1, percent: "-0.42%", isDown: true, isDefaultWatchlist: false },
  { symbol: "SUNPHARMA", company: "Sun Pharmaceutical", exchange: "NSE", sector: "Pharma", basePrice: 1742.6, price: 1742.6, percent: "+0.37%", isDown: false, isDefaultWatchlist: false },
];

const INITIAL_INDICES = [
  { key: "nifty", name: "NIFTY 50", base: 24852.15, value: 24852.15, pct: 0.42 },
  { key: "sensex", name: "SENSEX", base: 81332.72, value: 81332.72, pct: 0.38 },
];

const INITIAL_APPS = [
  {
    name: "Console",
    tag: "Backoffice & Reports",
    description: "Central dashboard for your Zerodha account with P&L reports, tax statements, and portfolio analytics.",
    actionLabel: "View Holdings",
    to: "/holdings",
    external: false,
    accent: "#387ed1",
    order: 1,
  },
  {
    name: "Coin",
    tag: "Mutual Funds",
    description: "Invest in commission-free direct mutual funds, Sovereign Gold Bonds, and government securities.",
    actionLabel: "Explore Coin",
    href: "https://coin.zerodha.com/",
    external: true,
    accent: "#00b386",
    order: 2,
  },
  {
    name: "Varsity",
    tag: "Market Education",
    description: "Free, structured stock market modules covering technicals, fundamentals, and options.",
    actionLabel: "Learn on Varsity",
    href: "https://zerodha.com/varsity/",
    external: true,
    accent: "#ff6d00",
    order: 3,
  },
  {
    name: "Kite Connect API",
    tag: "Developer APIs",
    description: "Execute orders programmatically and stream live market data via HTTP/JSON & WebSockets.",
    actionLabel: "API Docs",
    href: "https://kite.trade/",
    external: true,
    accent: "#4f46e5",
    order: 4,
  },
  {
    name: "Sensibull",
    tag: "Options Trading",
    description: "Build option strategies, inspect payoff graphs, Open Interest, and FII/DII analytics.",
    actionLabel: "Open Sensibull",
    href: "https://sensibull.com/",
    external: true,
    accent: "#d97706",
    order: 5,
  },
  {
    name: "Streak",
    tag: "Algo & Backtesting",
    description: "Create, backtest, and deploy systematic trading strategies without writing code.",
    actionLabel: "Open Streak",
    href: "https://www.streak.tech/",
    external: true,
    accent: "#0284c7",
    order: 6,
  },
];

const INITIAL_FAQS = [
  {
    question: "What is a Zerodha account?",
    answer: "A Zerodha account is a combined demat and trading account that allows investors to buy, sell, and hold securities digitally.",
    order: 1,
  },
  {
    question: "What documents are required to open a demat account?",
    answer: "PAN number, Aadhaar Card (linked with a phone number for OTP verification), cancelled cheque or bank statement, and income proof (only required for Futures & Options).",
    order: 2,
  },
  {
    question: "Is Zerodha account opening free?",
    answer: "Yes, online account opening for resident individuals is completely free.",
    order: 3,
  },
  {
    question: "Are there any AMC (Account Maintenance Charges) for a demat account?",
    answer: "For Basic Services Demat Account (BSDA): ₹0 on holdings up to ₹4 lakh and ₹100/year between ₹4 lakh and ₹10 lakh. For non-BSDA accounts: ₹300/year + GST.",
    order: 4,
  },
  {
    question: "Can I open a demat account without a bank account?",
    answer: "No, you must have a bank account in your name linked via UPI verification, cancelled cheque, or bank statement.",
    order: 5,
  },
  {
    question: "Can I open a demat and trading account using the mobile app?",
    answer: "Yes, you can complete onboarding online via the Zerodha Kite mobile app on Android and iOS.",
    order: 6,
  },
];

const INITIAL_SUPPORT_CATEGORIES = [
  {
    title: "Account Opening",
    icon: "fa-solid fa-circle-user",
    topics: ["Resident individual", "Minor", "Non Resident Indian (NRI)", "Company, Partnership, HUF and LLP", "Glossary", "Charges at Zerodha"],
    order: 1,
  },
  {
    title: "Your Zerodha Account",
    icon: "fa-regular fa-user",
    topics: ["Your Profile", "Account modification", "Company, Partnership and HUF Account", "Client Master Report (CMR) and Depository Participant (DP)", "Nomination", "Transfer and conversion of securities"],
    order: 2,
  },
  {
    title: "Kite",
    icon: "fa-solid fa-paper-plane",
    topics: ["IPO", "Trading FAQs", "Margin Trading Facility (MTF) and Margins", "Charts and orders", "Alerts and Nudges", "General"],
    order: 3,
  },
  {
    title: "Funds",
    icon: "fa-solid fa-wallet",
    topics: ["Add money", "Withdraw money", "Add bank accounts", "eMandates"],
    order: 4,
  },
  {
    title: "Coin",
    icon: "fa-solid fa-coins",
    topics: ["Mutual funds", "Offline Account Opening", "National Pension Scheme (NPS)", "Fixed Deposit (FD)", "Features on Coin", "Payments and Orders", "Getting Started"],
    order: 5,
  },
  {
    title: "Console",
    icon: "fa-solid fa-desktop",
    topics: ["Portfolio", "Corporate actions", "Funds statement", "Reports", "Profile", "Segments"],
    order: 6,
  },
];

async function seedIfEmpty(Model, docs) {
  const count = await Model.countDocuments({});
  if (count === 0) {
    await Model.insertMany(docs);
  }
}

/**
 * Populates initial reference collections in MongoDB only if empty,
 * so any edits made via MongoDB Compass persist across restarts.
 */
async function seedDatabase() {
  await Promise.all([
    seedIfEmpty(InstrumentModel, INITIAL_INSTRUMENTS),
    seedIfEmpty(MarketIndexModel, INITIAL_INDICES),
    seedIfEmpty(EcosystemAppModel, INITIAL_APPS),
    seedIfEmpty(FaqModel, INITIAL_FAQS),
    seedIfEmpty(SupportCategoryModel, INITIAL_SUPPORT_CATEGORIES),
  ]);
}

module.exports = {
  seedDatabase,
};
