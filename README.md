# MSN Design — Website

A modern website I built for **MSN Design d.o.o Sarajevo**, a company that specialises in printing on ceramics, glass, and porcelain, as well as producing fused-glass products. The site showcases their 30+ years of experience, services, portfolio, client logos, and a contact page.

## 🖥️ Live Preview

Open `index.html` through the dev server (see below) or check the deployed version if available.

## ✨ Features

- **Homepage** with an animated geometric hero section, trust-bar stats (30+ years, 5 000+ clients, etc.), services overview, scrolling client-logo marquee, customer reviews, and a call-to-action banner
- **Usluge (Services)** page explaining the company's core processes — direct printing, fused glass, HoReCa branding, and industrial-grade thermal treatment
- **Portfolio** page displaying completed work (printed cups, kitchen glass walls, ashtrays, etc.)
- **Klijenti (Clients)** section with logos of well-known partners like FK Željezničar, Sarajevska pivara, Raiffeisen Leasing, Mercator, and more
- **Kontakt (Contact)** page with a contact form
- Smooth scroll-to-top on route change
- Fully responsive layout (mobile → desktop)
- Scroll-triggered animations with Framer Motion
- Reusable Navbar and Footer components

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Language | TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4 |
| Routing | React Router DOM 7 |
| Animations | Framer Motion 12 |
| 3D (hero) | Three.js + React Three Fiber |
| Icons | Lucide React |
| Fonts | Google Fonts (Inter, Outfit, Caveat) |

## 📁 Project Structure

```
MSN Design/
├── public/               # Static assets (logos, portfolio images, favicon)
├── src/
│   ├── components/
│   │   ├── ui/           # Reusable UI components (Button, Hero)
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx      # Landing page
│   │   ├── Usluge.tsx    # Services page
│   │   ├── Portfolio.tsx # Portfolio / gallery
│   │   ├── Klijenti.tsx  # Clients page
│   │   └── Kontakt.tsx   # Contact form
│   ├── App.tsx           # Router setup & layout
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles & design tokens
├── index.html            # HTML shell with SEO meta tags
├── vite.config.ts
├── tsconfig.json
├── package.json
└── .gitignore
```

## 🚀 Getting Started

**Prerequisites:** Node.js (v18 or newer recommended)

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

The app will be available at **http://localhost:3000**.

### Other scripts

| Command | Description |
|---------|-------------|
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Type-check with TypeScript |

## 📝 Notes

- All text content is in **Bosnian (bs)** since the client is based in Sarajevo.
- Client logos are stored in `/public` and referenced by filename.
- The hero uses a custom 3D geometric shape rendered with React Three Fiber, defined in `src/components/ui/shape-landing-hero.tsx`.

---

Built as a student project · 2025
