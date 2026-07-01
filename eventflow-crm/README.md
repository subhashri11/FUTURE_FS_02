# EventFlow CRM

A Client Lead Management System for Event Planners, built on the MERN stack (MongoDB, Express, React, Node.js).

EventFlow CRM helps a small event planning studio track inquiries from first contact through to a booked event — capturing client details, event requirements, budget, lead source, follow-up notes, and status, all in one elegant dashboard.

---

## Project Overview

Event planners juggle dozens of leads across spreadsheets, inboxes, and sticky notes. EventFlow CRM replaces that chaos with a single, focused workspace: a secure admin login, a dashboard that surfaces what needs attention today, and a leads table that's fast to search, filter, and update.

The interface is intentionally calm — warm neutrals, soft shadows, and generous whitespace — so the people using it every day aren't fighting the UI to get their work done.

---

## Features

- **JWT Authentication** — secure admin login with hashed passwords (bcrypt) and protected API routes
- **Dashboard Analytics** — summary cards (total, new, contacted, converted, lost, upcoming events), a monthly leads bar chart, and a lead-conversion pie chart
- **Lead Management (full CRUD)** — create, view, update, and delete leads
- **Search, Filter, Sort & Pagination** — search by name/email/company/phone, filter by status and event type, sort by date or budget, paginated results
- **Follow-up Notes** — every lead supports multiple timestamped notes, newest first, with author and delete support
- **Lead Timeline** — created/updated history shown on the lead detail page
- **Admin Profile** — update name, email, and password
- **Estimated Revenue** — automatically calculated from the budgets of converted leads
- **Responsive Layout** — sidebar navigation, top navbar, and pages that adapt across desktop, laptop, tablet, and mobile
- **Toast Notifications** — instant feedback for every action
- **Confirmation Modals** — soft, animated confirmation before destructive actions
- **404 Page** — friendly fallback for unmatched routes
- **Centralized Error Handling** — consistent JSON error responses across the API

---

## Screenshots

> Add screenshots of your running app here once deployed locally:
>
> - `docs/screenshots/login.png` — Login page
> - `docs/screenshots/dashboard.png` — Dashboard with charts
> - `docs/screenshots/leads.png` — Leads table with filters
> - `docs/screenshots/lead-details.png` — Lead detail & notes
> - `docs/screenshots/add-lead.png` — Add Lead form

---

## Tech Stack

**Frontend**
- React.js (Vite)
- React Router DOM
- Axios
- React Icons (Lucide set)
- Chart.js + react-chartjs-2
- React Toastify

**Backend**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs

**Tooling**
- dotenv, cors, nodemon

---

## Folder Structure

```
eventflow-crm/
├── client/                     # React (Vite) frontend
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable UI: Sidebar, Navbar, Layout, Modal, LeadForm, etc.
│   │   ├── pages/               # Login, Dashboard, Leads, AddLead, LeadDetails, EditLead, Profile, NotFound
│   │   ├── context/             # AuthContext (JWT session state)
│   │   ├── hooks/                # useAuth
│   │   ├── services/             # api.js (axios instance) + authService, leadService, dashboardService
│   │   ├── styles/                # Per-component / per-page CSS + design tokens (variables.css)
│   │   ├── utils/                 # constants.js, format.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Express backend
│   ├── config/db.js             # Mongoose connection
│   ├── controllers/              # authController, leadController, dashboardController
│   ├── middleware/                # auth (JWT protect), errorHandler
│   ├── models/                    # Admin, Lead (with embedded Note subdocuments)
│   ├── routes/                    # authRoutes, leadRoutes, dashboardRoutes
│   ├── utils/generateToken.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Installation

### Prerequisites
- Node.js 18+
- A MongoDB connection (local install or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### 1. Clone and install

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure environment variables

**`server/.env`** (copy from `server/.env.example`):

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/eventflow_crm
JWT_SECRET=replace_this_with_a_long_random_secret_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**`client/.env`** (copy from `client/.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run the app

```bash
# Terminal 1 — backend (http://localhost:5000)
cd server
npm run dev

# Terminal 2 — frontend (http://localhost:5173)
cd client
npm run dev
```

### 4. Create your first admin account

The UI only exposes login, so create the first admin via the register endpoint:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin User","email":"admin@eventflow.com","password":"password123"}'
```

Then sign in at `http://localhost:5173/login`.

---

## Environment Variables

| Variable | Location | Description |
|---|---|---|
| `PORT` | server | Port the Express API listens on |
| `NODE_ENV` | server | `development` or `production` |
| `MONGO_URI` | server | MongoDB connection string |
| `JWT_SECRET` | server | Secret used to sign JWTs — keep this private |
| `JWT_EXPIRES_IN` | server | Token lifetime (e.g. `7d`) |
| `CLIENT_URL` | server | Frontend origin allowed by CORS |
| `VITE_API_URL` | client | Base URL the frontend uses to call the API |

---

## API Endpoints

### Authentication
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create an admin account |
| POST | `/api/auth/login` | Public | Authenticate and receive a JWT |
| GET | `/api/auth/profile` | Private | Get the logged-in admin's profile |
| PUT | `/api/auth/profile` | Private | Update name / email / password |

### Leads
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/leads` | Private | List leads (`search`, `status`, `eventType`, `sortBy`, `sortOrder`, `page`, `limit` query params) |
| GET | `/api/leads/:id` | Private | Get a single lead |
| POST | `/api/leads` | Private | Create a lead |
| PUT | `/api/leads/:id` | Private | Update a lead |
| DELETE | `/api/leads/:id` | Private | Delete a lead |
| POST | `/api/leads/:id/note` | Private | Add a follow-up note |
| DELETE | `/api/leads/:id/note/:noteId` | Private | Delete a follow-up note |

### Dashboard
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/dashboard/summary` | Private | Summary cards, recent leads, upcoming events |
| GET | `/api/dashboard/analytics` | Private | Monthly leads, lead conversion, event types, revenue estimate |

All `Private` routes require an `Authorization: Bearer <token>` header.

---

## Future Improvements

- Email notifications for upcoming events and stale leads
- Role-based access for multiple team members
- File attachments on leads (contracts, mood boards)
- Calendar view of upcoming events
- Export leads to CSV
- Drag-and-drop status board (Kanban view)

---

## Deployment

- **Backend**: deploy to Render, Railway, or any Node host; set the environment variables above and point `MONGO_URI` to an Atlas cluster.
- **Frontend**: build with `npm run build` inside `client/` and deploy the `dist/` folder to Vercel, Netlify, or any static host; set `VITE_API_URL` to your deployed API URL.
- Update `CLIENT_URL` on the backend to match your deployed frontend origin so CORS allows requests.

---

## License

This project is provided under the MIT License. Free to use, modify, and distribute for learning, portfolio, or commercial purposes.
