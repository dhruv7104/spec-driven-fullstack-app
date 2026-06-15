# Specmatic Coding-Agents Lab — Complete Walkthrough & Explanation

Welcome to the **Specmatic Coding-Agents Lab**! This document provides a complete, step-by-step explanation of the assignment, the architecture, the code structure, and how Specmatic serves as an executable API contract to prevent development drift.

---

## 1. Core Philosophy: Spec-Driven Development

In traditional development, APIs are often designed loosely, and code is written before specifications are finalized. This results in integration errors, mismatching fields, incorrect types, and slow feedback cycles.

**Spec-Driven Development (SDD)** reverses this by treating the API contract as the single source of truth:
1. **Design First**: Write the OpenAPI spec (e.g. `products_api.yaml`) outlining endpoints, payloads, types, constraints, and status codes.
2. **Virtualization**: Use Specmatic to spin up a mock server from the spec. Frontend developers build their application against this mock immediately, without waiting for the backend.
3. **Contract Testing**: Specmatic generates automated test cases from the spec examples and executes them against the backend, ensuring the backend conforms to the contract.

---

## 2. Architecture & Port Mapping

The lab demonstrates an isolated development cycle that transitions into a fully integrated stack:

```text
                    products_api.yaml (OpenAPI Spec)
                           │
           ┌───────────────┴───────────────┐
           ▼                               ▼
  Specmatic Mock (9001)         Specmatic Contract Tests
  ┌─────────────────┐           ┌──────────────────────┐
  │ Generated from  │           │ Replays API examples │
  │ spec examples   │           │ against live backend │
  └────────┬────────┘           └──────────┬───────────┘
           │                               │
           ▼                               ▼
  React Frontend (4000)        Express Backend (3000)
  ├── ProductFilter            ├── GET  /products?type=
  ├── ProductList              └── POST /products
  └── CreateProductForm
```

* **Backend Port**: `3000`
* **Frontend Port**: `4000`
* **Specmatic Mock Port**: `9001`

---

## 3. Detailed File Walkthrough

### A. The API Contract
* **File**: `products_api.yaml`
* **Purpose**: Declares the paths, schemas, and example data.
  * `GET /products?type={type}`: Returns an array of products matching the query filter. The `type` query parameter is constrained by the `ProductType` enum.
  * `POST /products`: Registers a new product. Validates that `name` is a string, `type` is one of the enum values, and `inventory` is an integer between `1` and `9999` (using OpenAPI `minimum` and `maximum` properties).

### B. The Backend (`backend/`)
* **`backend/src/index.js`**:
  Initializes Express, enables CORS, registers the products route router, and runs the listener on port `3000`.
* **`backend/src/routes/products.js`**:
  Maintains products in-memory.
  * The `GET /` handler validates the query parameter against the enum values `['book', 'food', 'gadget', 'other']`. If invalid, it returns `400` with an error object matching `ErrorResponseBody`.
  * The `POST /` handler performs strict checks:
    * Rejects requests missing `name`, `type`, or `inventory`.
    * Rejects unrecognized enum values.
    * Rejects inventories that are not integers or fall outside `1-9999`.
    * Saves valid products and returns `201 Created` with the new product's ID.

### C. The Frontend (`frontend/`)
* **`frontend/src/api.js`**:
  A modular wrapper around the browser `fetch` API. Reads the `VITE_API_BASE_URL` environment variable. If empty, requests are relative (Vite proxies to the Specmatic Mock on port `9001`). If defined, it requests directly from the real backend.
* **`frontend/src/App.jsx`**:
  Manages products, filtered types, and error/loading states. Includes a **Live API Badge** displaying current connection settings (mock vs. real backend).
* **`frontend/src/components/ProductFilter.jsx`**:
  Builds pill buttons dynamically for the categories defined by the API contract.
* **`frontend/src/components/CreateProductForm.jsx`**:
  Presents a product creation form. Includes local client-side validation logic that mirrors the spec's validation bounds (e.g. valid names, non-empty fields, inventory values strictly from 1 to 9999).
* **`frontend/src/components/ProductList.jsx`**:
  Renders product cards with contextual emojis. Gracefully displays loading indicators, error boxes, and empty results states.
* **`frontend/src/App.css`**:
  Applies a modern dark glassmorphism layout, subtle animations, harmonized gradients, custom cards, and typography.

---

## 4. Run & Verify Guide

### Prerequisites
Make sure you have Java 21 installed and configured in your path (Specmatic runs inside JVM):
```bash
export JAVA_HOME="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home"
export PATH="$JAVA_HOME/bin:$PATH"
```

### Step 1: Start the Specmatic Mock Server
Make sure you are in the `coding-agents` root directory (where `products_api.yaml` is located):
```bash
cd "/Users/dhruv714/Spec-First Engineer/labs/coding-agents"
npx specmatic stub products_api.yaml --port 9001
```

### Step 2: Start Frontend in Mock Mode
In a separate terminal:
```bash
cd "/Users/dhruv714/Spec-First Engineer/labs/coding-agents/frontend"
npm install
npm run dev
```
Open `http://localhost:4000`. You can add and view mock items successfully.

### Step 3: Start the Backend Server
In another separate terminal:
```bash
cd "/Users/dhruv714/Spec-First Engineer/labs/coding-agents/backend"
npm install
npm start
```

### Step 4: Run Specmatic Contract Tests
From the `coding-agents` root directory:
```bash
cd "/Users/dhruv714/Spec-First Engineer/labs/coding-agents"
npx specmatic test --host localhost --port 3000 products_api.yaml
```
*(Or, if you run it from the `backend/` directory, refer to the spec file in the parent folder: `npx specmatic test --host localhost --port 3000 ../products_api.yaml`)*

### Step 5: Switch Frontend to the Live Backend
In your frontend terminal, stop the server and restart it with:
```bash
cd "/Users/dhruv714/Spec-First Engineer/labs/coding-agents/frontend"
VITE_API_BASE_URL=http://localhost:3000 npm run dev
```
Open `http://localhost:4000` to see the integrated system running end-to-end.

---

## 5. Benefits of Specmatic Guardrails
* **No Out-of-Spec Assumptions**: Specmatic mock returns only the schema fields defined in the spec. If the frontend references fields not present in the spec, it will break immediately during mock testing.
* **Backend Compliance**: Specmatic contract tests fail if the backend omits required properties, adds unexpected fields, or returns unexpected HTTP status codes.
* **Fast Feedback Loop**: Teams can work on frontend and backend asynchronously with absolute confidence that once integrated, they will work together seamlessly.
