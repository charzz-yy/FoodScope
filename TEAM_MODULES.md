# FoodScope Team Module Structure

FoodScope is organized into 5 team modules under `/modules/`. Each module owns **both** its frontend React entry (`frontend/`) and its Express backend API router (`backend/`).

| Team Member | Module Folder | Frontend Routes | Backend API Prefix | Responsibility |
| :--- | :--- | :--- | :--- | :--- |
| **Nagalakshmi** | `modules/nagalakshmi-landing-ui/` | `/` | `/api/landing` | Landing page hero, dual portal cards, header, footer, branding |
| **Swapna** | `modules/swapna-donor-portal/` | `/donor-register` | `/api/donor` | Donor registration & freshly prepared food donations |
| **Sameer** | `modules/sameer-surplus-cattle/` | `/surplus-register` | `/api/surplus` | Surplus food listings & cattleherd coordination |
| **Hemalatha** | `modules/hemalatha-info-pages/` | `/about`, `/mission`, `/impact` | `/api/info` | About Us, Our Mission, and Our Impact pages |
| **Charan Kumar** | `modules/charan-kumar-contact-safety/` | `/contact` | `/api/contact` | Contact page, Food Safety Guidelines, Terms & Privacy |

## Shared Files
- `server.ts` — Main Express + Vite server mounting all 5 team backend routers and serving the frontend.
- `src/App.tsx` — Root router wiring all 5 team frontend modules together.
- `src/components/` — Shared UI components reused across modules.

## Verify Backend Routes
When the server is running:
- `GET /api/health` — Overall server health and list of all 5 mounted modules
- `GET /api/landing/status` & `GET /api/landing/meta`
- `GET /api/donor/status`
- `GET /api/surplus/status`
- `GET /api/info/status` & `GET /api/info/summary`
- `GET /api/contact/status` & `GET /api/contact/safety-guidelines`
