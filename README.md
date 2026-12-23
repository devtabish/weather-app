# Task Planner

A productivity task planner built as Project 2 of my internship. It demonstrates state management, CRUD operations, input validation, and localStorage persistence.

**Live Demo:** [your-vercel-link]
**Repository:** https://github.com/devtabish/task-planner

## Features

- Add tasks with validation (no empty entries, max 100 characters, no duplicates)
- Input sanitization (HTML tags and control characters are removed)
- Mark tasks as completed with a checkbox
- Edit tasks inline (Enter to save, Esc to cancel)
- Delete tasks
- Filter badges: All, Pending, Completed, each with a live count
- Tasks persist in the browser using localStorage
- Responsive layout, tested from 320px mobile to desktop

## Tech Stack

React, TypeScript, Vite, Tailwind CSS, deployed on Vercel.

## Folder Structure

```
src/
├─ components/
│   ├─ Header/MainNavbar.tsx
│   └─ Footer/Footer.tsx
├─ pages/Home/
│   ├─ Home.tsx                 State lives here (tasks, filter)
│   ├─ components/
│   │   ├─ TaskForm.tsx         Add task form
│   │   ├─ TaskList.tsx         Renders the list or an empty message
│   │   ├─ TaskItem.tsx         Checkbox, inline edit, delete
│   │   └─ FilterBadges.tsx     All / Pending / Completed
│   └─ utils/
│       ├─ taskTypes.ts         Task and Filter types
│       └─ validateTask.ts      Validation and sanitization
├─ utils/useLocalStorage.ts     Custom hook for persistence
└─ routes/, BaseLayout.tsx      Routing and page layout
```

## How It Works

- **State management:** All tasks live in `Home.tsx`. Child components receive data and callbacks as props (state lifting), so there is one source of truth.
- **localStorage handling:** The `useLocalStorage` hook loads tasks on startup and saves them on every change. Corrupt or invalid stored data is detected with a type guard and replaced with an empty list instead of crashing the app.
- **State syncing:** Filters, counts, and the visible list are derived from the single `tasks` array, so the UI can never go out of sync with the data.
- **Validation and sanitization:** `validateTask` trims the text, strips HTML tags and control characters, and checks length and duplicates. The same function is used for adding and editing.
- **Event handling:** Events use React's synthetic event system, which attaches listeners at the root and delegates them to components.
- **Security:** Task text is rendered as plain text, which React escapes by default, and it is also sanitized before saving.

## Run Locally

```bash
git clone https://github.com/devtabish/task-planner.git
cd task-planner
npm install
npm run dev
```

Build for production: `npm run build`

## Git Workflow

Work was done on the `dev` branch and merged into `main` after testing.

## Deployment

Deployed on Vercel (Framework: Vite, Build: `npm run build`, Output: `dist`).

## Challenges and Learnings

- [e.g. Compiled .js files from tsc were overriding .tsx files, fixed with noEmit in tsconfig]
- [e.g. Learned state lifting and deriving UI from a single state]
- [e.g. Fixed file name casing issues that break builds on Linux]

## Screenshots

[Add desktop, mobile, and filter view screenshots]
