# Elada 

> A modern peer-to-peer social solidarity and micro-funding platform where bold ideas and critical needs meet direct community support.

[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react&logoColor=black)](#)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.x-38B2AC?logo=tailwind-css&logoColor=white)](#)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#)

---

## Overview

**Elada** redefines traditional crowdfunding into a circular mutual-aid network. On Elada, there is no rigid divide between donors and creators: **anyone can give support, and anyone can receive support.**

Whether you are an aspiring student building an eco-tech prototype or an individual facing an urgent personal need, Elada enables direct financial micro-backing combined with real-time 1-on-1 conversations and community trust metrics.

---

## Screenshots & UI Previews

### 1. Landing Page & Hero Gateway
A high-converting, responsive white and emerald interface featuring real-time community metrics, circular mutual aid highlights, and prominent call-to-actions.

![Elada Landing Page](./public/ss/LandingPage.png)

---

### 2. Dual Engine & How It Works
A bento-grid breakdown illustrating the dual pathways of solidarity (Ideas vs. Urgent Needs) alongside direct social chat and the 3-step circular flow.

![How It Works Section](./public/ss/HowItWorks.png)

---

### 3. Active Initiatives & Discovery Feed
An interactive campaign discovery preview with category filtering, real-time funding progress bars, creator verification badges, and direct micro-action buttons.

![Campaigns & Exploration](./public/ss/Explore.png)

---

## Core Pillars & Key Features

* **Dual-Role Solidarity Model:** Unified user accounts enable seamless switching between launching initiatives and supporting others.
* **Two Dedicated Streams:**
  * **Ideas & Ventures:** Micro-grants for student projects, green technology, local art studios, and community innovations.
  * **Critical Needs & Relief:** Time-sensitive mutual aid for essential equipment, healthcare relief, and emergency assistance.
* **Direct Peer-to-Peer Chat:** Integrated real-time 1-on-1 dialogue between supporters and creators to foster mentorship and trust.
* **Solidarity Score & Badges:** Algorithmic reputation system that rewards active community contributors with increased initiative visibility.
* **Light-Theme Design System:** Pure white canvas with deep emerald (`#059669`), mint accents, and high-contrast typography built with Tailwind CSS v4.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React 19 (Vite) |
| **Routing** | React Router DOM (v7) |
| **Styling & Design System** | Tailwind CSS (v4) with `@tailwindcss/vite` |
| **Iconography** | Lucide React |
| **Planned Backend & DB** | PostgreSQL / Supabase |
| **Planned Real-time** | WebSockets / Socket.io |
| **Planned Payments** | Stripe Connect / Local Escrow Providers |

---

## Project Structure

```text
elada-web/
├── public/
│   └── ss/
│       ├── LandingPage.png
│       ├── HowItWorks.png
│       └── Explore.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   └── LandingPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
└── vite.config.js
```


---

## Product Roadmap

### Phase 1: Gateway & Brand Foundation (Current)
- [x] Brand identity & core messaging
- [x] Responsive Light-Theme Landing Page
- [x] Bento-grid architecture & visual storytelling
- [ ] Unified Authentication (`/login`, `/register`)

### Phase 2: Discovery & Social Feed
- [ ] Filterable explore feed (**Ideas** vs **Needs**)
- [ ] Detailed campaign pages with media galleries & progress logs
- [ ] Backer encouragement comments & social sharing

### Phase 3: P2P Communication & Trust Engine
- [ ] Real-time 1-on-1 donor-to-creator messaging
- [ ] Identity verification (KYC) badges and safety checkpoints
- [ ] Solidarity Scoring algorithm calculation & display

### Phase 4: Financial Transactions & Escrow
- [ ] Direct bank payouts and payment gateway integrations
- [ ] Automated receipts and immutable transparency logs
- [ ] Goal milestone releases
