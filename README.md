# Football World ⚽

**CSCI390 — Web Programming · Phase 2**

A modern, responsive football web application built with React. Explore top European teams, legendary players, upcoming match schedules, and send feedback via a validated contact form.

**Developer:** Simon Boulos · ID: 52330842  
**Instructor:** Dr. Ihab Hassoun  
**Project Type:** Solo

---

## Features

- **6 pages:** Home, About, Teams, Players, Matches, Contact
- **Responsive design** — desktop and mobile (hamburger menu, card layouts, mobile match cards)
- **Search & filter** on Teams and Players pages
- **Contact form validation** with real-time error messages
- **Modern UI** — dark green football theme, glassmorphism cards, hover animations, fade-in effects
- **Component-based architecture** — reusable Navbar, Footer, Cards, Layout

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI framework |
| Vite | Build tool & dev server |
| React Router | Client-side routing |
| Tailwind CSS v4 | Styling & responsive design |
| Git & GitHub | Version control |

---

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <your-github-repo-url>
cd football-world

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
football-world/
├── public/assets/       # Team & player images
├── src/
│   ├── components/      # Navbar, Footer, Cards, Layout
│   ├── pages/           # Home, About, Teams, Players, Matches, Contact
│   ├── data/            # teams.js, players.js, matches.js
│   ├── App.jsx          # Router setup
│   └── index.css        # Global styles & Tailwind
├── README.md
└── package.json
```

---

## Deployment

This project is configured for deployment on **Vercel**, **Netlify**, or **GitHub Pages**.

### Vercel (Recommended)

1. Push the repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Vercel auto-detects Vite — click Deploy
4. `vercel.json` handles SPA routing

### Netlify

```bash
npm run build
# Deploy the dist/ folder to Netlify
# Add _redirects file: /* /index.html 200
```

---

## Screenshots

Place screenshots in the `screenshots/` folder, then reference them here:

| Page | Screenshot |
|------|------------|
| Home | `./screenshots/home.png` |
| About | `./screenshots/about.png` |
| Teams | `./screenshots/teams.png` |
| Players | `./screenshots/players.png` |
| Matches | `./screenshots/matches.png` |
| Contact | `./screenshots/contact.png` |
| Mobile | `./screenshots/mobile.png` |

---

## Live Demo

> Deploy on Vercel after push, then add URL here:
> `https://your-project.vercel.app`

## Repository

**GitHub:** [https://github.com/52330842-gif/football-world-phase2](https://github.com/52330842-gif/football-world-phase2)

---

## Academic Integrity

This project was developed independently by Simon Boulos as part of CSCI390 Web Programming coursework.
