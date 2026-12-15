# SmartTask AI

**Plan Smarter. Achieve More.**

An interactive, frontend-only AI-powered personal task management and calendar scheduling web application built with React, Vite, Tailwind CSS, Recharts, and `LocalStorage`.

🌐 **Live Demo:** https://248u1a0501.github.io/-SmartTask-AI/

---

## ✨ Features

### 1. Dashboard (`src/pages/DashboardPage.jsx`)
- Personalized morning greeting and daily productivity summary
- Live KPI cards for **Total Tasks**, **Completed Tasks**, **Pending Tasks**, and **Overdue Tasks**
- **Today's Schedule** synced from the Demo Calendar
- **Upcoming Deadlines** with one-click task completion toggles
- **Weekly Productivity** bar chart built with Recharts
- **Quick Add Task** modal trigger

### 2. My Tasks (`src/pages/TasksPage.jsx`)
- Full task CRUD: create, edit, mark complete/reopen, and delete (protected by a confirmation modal)
- Search by keyword and filter by **Status**, **Priority**, and **Category**
- Sort by **Due Date** (earliest/latest) or **Priority**
- Color-coded priority badges (**High**: Soft Peach, **Medium**: Golden Amber, **Low**: Lavender Mist, **Completed**: Mint Teal)

### 3. AI Daily Planner (`src/pages/AIPlannerPage.jsx` & `src/utils/plannerEngine.js`)
- Rule-based smart scheduling engine:
  - Schedules **High** priority tasks first, followed by **Medium** and **Low**
  - Respects user-configured **Available Hours** and task durations
  - Automatically excludes completed tasks
  - Avoids overlapping with existing calendar events on the chosen planning date
- Supports **Regenerate** variations and **Preview in Calendar**

### 4. Demo Calendar with Confirmation Gate (`src/pages/CalendarPage.jsx`)
- **Monthly**, **Weekly**, and **Daily** views with Previous / Next / Today navigation
- Category-colored events and click-to-view event details
- **Explicit Confirmation Workflow:** Every event creation, edit, removal, or AI schedule batch opens `CalendarConfirmationModal` showing the title, date, time, and duration with **Approve** and **Reject** buttons. No calendar changes are saved until explicitly approved.
- Simulated locally via `LocalStorage` (Demo Mode — not connected to a live Google Calendar account)

### 5. Productivity Analytics (`src/pages/AnalyticsPage.jsx`)
- Interactive Recharts visualizations styled with the **Midnight Bloom** palette:
  - Weekly Completed Tasks
  - Task Completion Percentage (donut gauge)
  - Priority Distribution
  - Category Distribution
  - Productivity & Deep Focus Trends

### 6. Settings (`src/pages/SettingsPage.jsx`)
- Editable user profile, working hours, preferred working days, and notification preferences
- **Midnight Bloom** theme swatch reference
- Demo Calendar integration status, JSON backup export, and protected **Reset Demo Data** action

---

## 🎨 Midnight Bloom Color Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Midnight Plum** | `#21152E` | Sidebar, modal headers, headings |
| **Electric Lime** | `#C5F36B` | Primary CTAs and active highlights |
| **Soft Peach** | `#FFBFA3` | High priority badges & overdue accents |
| **Lavender Mist** | `#E9E2F0` | Low priority badges & subtle borders/cards |
| **Mint Teal** | `#66D9C1` | Completed states & success indicators |
| **Golden Amber** | `#F4C95D` | Medium priority badges & reminders |
| **Background** | `#F8F6FA` | Main canvas |
| **White** | `#FFFFFF` | Elevated cards |

---

## 🛠️ Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **Recharts** data visualizations
- **Browser `LocalStorage`** for persistent demo state (no backend or API keys required)

---

## 📁 Project Structure

```text
├── public/
│   └── .nojekyll
├── docs/                   # Production build output for GitHub Pages
├── src/
│   ├── components/         # Sidebar, TopNavbar, Modals, Badges, Toasts
│   ├── data/               # Midnight Bloom palette & initial demo data
│   ├── pages/              # Dashboard, Tasks, AI Planner, Calendar, Analytics, Settings
│   ├── utils/              # LocalStorage persistence, time helpers, AI planner engine
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle (outputs to docs/ for GitHub Pages)
npm run build
```
