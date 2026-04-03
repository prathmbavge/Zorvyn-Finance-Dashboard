# Zorvyn Finance Dashboard

A clean, responsive, and interactive finance dashboard built to demonstrate modern frontend engineering practices, thoughtful UX design, and robust state management.

## 🚀 Overview

This dashboard was built from the ground up using **React + Vite** and **Vanilla CSS modules**. It completely avoids heavy styling frameworks like Tailwind or Bootstrap in favor of precision control over design tokens (colors, spacing, theme transitions).

The primary focus is a **User-Centric Design (UCD)** that provides a premium SaaS aesthetic through minimalist layouts, glassmorphic hints, and deep interactivity.

## ✨ Key Features

1. **Intelligent Dashboard & Charts**
   - Live calculated metrics (Balance, Income, Expenses).
   - Dynamic Recharts integrations (Area trends, Pie breakdowns).
   - **Interactive Systems:** Clicking pie slices automatically routes and filters the transactions table.
2. **Robust Transaction Management**
   - Full CRUD capability (Add, Edit, Delete).
   - **Bulk Actions:** Multi-select functionality to delete transactions efficiently.
   - Filter by type, sort by Amount/Date, and keyword search operations.
3. **Smart Defaults & Polish**
   - Modals automatically capture local timezones.
   - Smooth `autoFocus` attributes on data entry fields.
   - Beautiful "Empty States" preventing dead ends.
4. **Role-Based Access Control (RBAC)**
   - Contextually simulated Admin/Viewer states. Viewers can analyze data but cannot manipulate the ledger.
5. **Aesthetic Excellence**
   - Fully fluid Light/Dark mode transitions.
   - Completely responsive layout (Sidebar transforms into a mobile-friendly drawer or shifts cleanly relative to screen size).

## 🛠 Setup Instructions

1. Ensure you have Node.js installed.
2. Clone or download this repository.
3. Navigate to the project root directory:
   ```bash
   cd Zorvyn
   ```
4. Install dependencies:
   ```bash
   npm install
   ```
5. Run the local development server:
   ```bash
   npm run dev
   ```

## 🏗 Technical Approach

* **State Management**: Built a custom `FinanceContext` operating locally alongside native `localStorage` for complete data persistence. No complex external state managers (like Redux) were needed due to proper state centralization and React Hook utilization.
* **Component Modularity**: The codebase is strictly organized into `/layouts`, `/pages`, and `/components`, isolating markup, state constraints, and CSS.
* **Zero External Logic APIs**: All search, sort, and aggregation logic is processed in-memory via optimized `useMemo` hooks.
