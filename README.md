# Employee Management System (EMS)

A modern, responsive, and interactive role-based Employee Management System built with **React.js**, **Vite**, and **Tailwind CSS v4**. This application features secure login flows, localized database persistence via `localStorage`, analytical KPI tracking, and a comprehensive task workflow.

---

## 🚀 Features

### 1. Role-Based Access Control (RBAC)
- **Admin Dashboard**: Access to employee databases, create/assign tasks, search and filter tasks across the entire company, and view company-wide performance statistics.
- **Employee Dashboard**: View personalized task lists, accept assignments, mark tasks as completed/failed, and track personal work statistics.

### 2. Live Task Workflow & Status Tracking
- Employees can dynamically update task progress:
  - `new` $\rightarrow$ `active` (Accept Task)
  - `active` $\rightarrow$ `completed` (Complete Task)
  - `active` $\rightarrow$ `failed` (Fail Task)
- Status changes propagate immediately to the Admin overview panel.
- Dashboard KPI cards update in real-time based on state transitions.

### 3. Admin Task Filtering & Text Search
- Search through assignments instantaneously using terms from:
  - Task Title
  - Assigned Employee Email
  - Task Category
- Dropdown filtering to isolate tasks by their status (`New`, `Active`, `Completed`, `Failed`).
- Clean fallback illustration/message when no search results match.

### 4. Localized Database Persistence
- Syncs state changes (both employees and tasks) to the browser's `localStorage`.
- Restores active session credentials on page reload.
- Custom **Reset Data** button in the header to easily wipe active modifications and reload default sample rosters.

### 5. Highly Responsive Styling (Tailwind CSS v4)
- Styled using utility classes from the latest **Tailwind CSS v4** engine.
- Configured dynamic theme configurations with custom variables.
- Designed with fully adaptive layout grids for desktop, tablet, and mobile browsers.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (v19)
- **Styling**: Tailwind CSS (v4) & Google Inter font
- **Build Tool**: Vite (v8)
- **Persistence**: Web LocalStorage API

---

## 📂 Project Structure

```text
src/
├── assets/         # Static visual assets
├── components/     # Reusable React UI components
│   ├── Dashboard.jsx
│   ├── EmployeeForm.jsx
│   ├── EmployeeRow.jsx
│   ├── EmployeeTable.jsx
│   ├── EmployeeToolbar.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Login.jsx
│   ├── StatCard.jsx
│   ├── TaskCard.jsx
│   ├── TaskForm.jsx
│   └── TaskTable.jsx
├── data/           # Roster templates and auth records
│   ├── authData.js
│   ├── dashboardData.js
│   └── taskData.js
├── App.jsx         # App root & state coordinator
├── index.css       # Tailwind compilation & font entry
└── main.jsx        # Render entry point
```

---

## ⚡ Quick Start

### 1. Installation
Install the necessary package bundles:
```bash
npm install
```

### 2. Development Run
Start the local server compiler:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
Generate optimized static bundle targets:
```bash
npm run build
```

---

## 🔑 Login Credentials

All accounts share the password **`123`**.

| Email | Dashboard View | Display Name |
| :--- | :--- | :--- |
| **`admin@ems.com`** | **Admin** | System Admin |
| **`aarav@ems.com`** | **Employee** | Aarav Sharma |
| **`priya@ems.com`** | **Employee** | Priya Mehta |
| **`rohan@ems.com`** | **Employee** | Rohan Verma |
