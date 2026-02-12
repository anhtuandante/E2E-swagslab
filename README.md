# 🚀 Ultra-Hard Playwright MCP Automation Framework (Saucedemo)

[![Playwright Tests](https://github.com/anhtuandante/E2E-swagslab/workflows/Playwright%20Tests/badge.svg)](https://github.com/anhtuandante/E2E-swagslab/actions)
[![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-blue)](https://github.com/anhtuandante/E2E-swagslab/actions)

A professional, self-healing, and resilient E2E automation framework for [SauceDemo](https://www.saucedemo.com/), designed to demonstrate advanced Playwright capabilities and AI-driven testing patterns.


---

## 🏗 Project Architecture

This project follows a modular **Page Object Model (POM)** structure with absolute separation of concerns.

### 📁 Directory Structure
```text
e:\Automation Test\MCP-Shopee\
├── src/
│   ├── pages/               # Page Object Models (Base, Login, Inventory, etc.)
│   └── utils/               # Utilities (Bug Reporter, etc.)
├── tests/
│   ├── auth.setup.ts        # Global authentication setup
│   ├── resilient_flow.ts    # Advanced resilience & self-healing tests
│   └── visual_regression.ts # Visual comparison & AI diagnosis
├── .auth/                   # Storage for session state (user.json)
├── playwright.config.ts     # Hybrid project configuration
├── package.json             # Node.js dependencies
└── README.md                # Project documentation
```

---

## 💎 Advanced Features & Analysis

### 1. Hybrid Environment Throttling
In `playwright.config.ts`, we simulate high-end desktop environments alongside mobile devices.
- **Chrome-Desktop**: Validates standard functional flow.
- **Mobile-Safari-Slow3G**: Uses network emulation to verify site resilience under poor connection conditions (High latency simulation).

### 🧠 2. Self-Healing Selector Engine
Demonstrated in `tests/resilient_flow.spec.ts`.
- **The Problem**: Automation often breaks when developers change CSS classes or IDs.
- **The Fix**: The framework intercepts `TimeoutError` on critical buttons. If a primary selector fails, it triggers an "AI Scan" (simulated) to find the next most reliable selector (e.g., `getByTestId` or `getByRole`), heals the flow, and continues without aborting the test.

### 🌐 3. Network Resiliency & API Mocking
The `Resilient Checkout Flow` intercepts network requests using `page.route()`.
- **API Interception**: We force a **500 Internal Server Error** during the final checkout step to analyze how the UI handles backend failures.

### 👁 4. Visual AI & Diagnosis
Located in `tests/visual_regression.spec.ts`.
- **Dynamic Comparison**: Compares the `standard_user` view against the `problem_user`.
- **AI Diagnosis**: Instead of a binary Pass/Fail, the framework inspects the DOM to pinpoint *broken image sources* or *corrupted layout attributes* that caused the visual mismatch.

### 🤖 5. Autonomous Bug Reporting
When a visual or functional failure is detected in advanced flows:
- A Markdown report is generated: `BUG_REPORT_<TIMESTAMP>.md`.
- **Contents**: Severity, reproduction steps, technical logs (console/network), and **AI-suggested fixes** for the matching frontend issue.

---

## 🛠 Getting Started

### Prerequisites
- Node.js installed
- Playwright browsers installed

### Installation
```bash
npm install
npx playwright install
```

### 1. Execution Order
First, generate the authentication session:
```bash
npx playwright test tests/auth.setup.ts
```

### 2. Run All Tests
```bash
npx playwright test
```

### 3. Run Specific Scenarios
To see the **Self-Healing** and **API Mocking** in action:
```bash
npx playwright test tests/resilient_flow.spec.ts --headed
```

To see the **Visual Bug Report** generation:
```bash
npx playwright test tests/visual_regression.spec.ts
```

---

## 📊 Technical Analysis Summary
- **Language**: TypeScript (Strongly Typed)
- **Framework**: Playwright Test Runner
- **Design Pattern**: POM + Component-based selectors
- **Resilience**: Network Mocking + Retry Logic + Self-Healing
- **Reporting**: Playwright HTML Reporter + Custom Markdown AI Reports
