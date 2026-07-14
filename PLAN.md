# LeapX Showcase Website — Build Plan

## Overview
A static Next.js site deployed on GitHub Pages to showcase the LeapX-Pune team, their projects, and ongoing work.

## Tech Stack
- **Framework:** Next.js 15 (App Router) with static export
- **Styling:** Pure CSS / CSS Modules (no external UI lib)
- **Data:** Static JS files for team members & projects
- **Deployment:** GitHub Pages via GitHub Actions

## Sections
| # | Section | Description |
|---|---------|-------------|
| 1 | **Hero** | Full-width banner + org name + tagline |
| 2 | **Tech Stack** | Languages, tools, focus areas (badges) |
| 3 | **Projects** | Live repo cards fetched from data file |
| 4 | **Team** | All 11 members with avatars, roles, links |
| 5 | **Activity** | Real-time GitHub contribution feed |
| 6 | **Contact** | Form or email/social links |

## Folder Structure
```
src/
├── app/
│   ├── layout.js        — Root layout, meta tags
│   ├── page.js          — Main page (all sections)
│   └── globals.css      — Global styles
├── components/
│   ├── Hero.jsx
│   ├── TechStack.jsx
│   ├── ProjectsShowcase.jsx
│   ├── TeamMembers.jsx
│   ├── ActivityTimeline.jsx
│   └── ContactSection.jsx
└── data/
    ├── members.js       — Team member objects
    └── projects.js      — Project/repo objects
```

## Deployment (GitHub Pages)
Push to `main` → GitHub Action runs `next build` → outputs static files to `out/` → deploys to `gh-pages` branch → live at `https://leapx-pune.github.io/leapx-showcase`
