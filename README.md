# LibraAI 📚 — Intelligent Digital Library Assistant

> AI-powered library management system with natural language search, mood-based recommendations, syllabus analysis, and a full admin dashboard.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2-61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue)](https://www.postgresql.org/)

---

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup Guide](#setup-guide)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Demo Credentials](#demo-credentials)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔍 AI Search | Natural language search: "Recommend Java books for beginners" |
| 🎭 Mood Books | Books recommended by mood: Happy, Stressed, Curious, etc. |
| 📄 Syllabus Analysis | Upload PDF syllabus → instant book recommendations |
| 📅 Study Planner | Generate weekly/monthly personalized reading schedules |
| 🔖 Reservations | Reserve books, waitlist, cancel, due-date tracking |
| 🌟 Reviews | Rate and review books with like/report functionality |
| 🔔 Notifications | Real-time alerts for availability, due dates, new arrivals |
| 🌙 Dark/Light Mode | Full theme switching |
| 🌍 Multilingual | English, Spanish, French, German, Arabic, Chinese |
| 👑 Admin Panel | Full CRUD for books, user management, analytics charts |
| 📊 Librarian Dashboard | Inventory management, overdue monitoring, approvals |
| 🎙 Voice Search | Browser-native speech recognition |

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 + TypeScript | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| React Router v6 | Client-side routing |
| React Query | Server state management |
| Zustand | Client state |
| Framer Motion | Animations |
| Recharts | Analytics charts |
| React Hook Form | Form validation |
| i18next | Internationalization |
| React Dropzone | File upload UI |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js + Express 4 | HTTP server & REST API |
| TypeScript | Type safety |
| PostgreSQL 14 | Primary database |
| Redis | Caching & session storage |
| JWT | Authentication tokens |
| bcryptjs | Password hashing |
| Multer | File uploads |
| Winston | Structured logging |
| express-rate-limit | Rate limiting |
| express-validator | Request validation |

---

## 📁 Project Structure

```
libra-ai/
├── frontend/               # React + TypeScript + Vite
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── BookCard.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── ReviewCard.tsx
│   │   │   └── Layout/
│   │   │       ├── MainLayout.tsx
│   │   │       └── AdminLayout.tsx
│   │   ├── context/        # React contexts
│   │   │   ├── AuthContext.tsx
│   │   │   └── ThemeContext.tsx
│   │   ├── pages/          # Route-level page components
│   │   │   ├── LandingPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── SearchPage.tsx
│   │   │   ├── BookDetailPage.tsx
│   │   │   ├── RecommendationsPage.tsx
│   │   │   ├── MoodPage.tsx
│   │   │   ├── SyllabusPage.tsx
│   │   │   ├── ReservationsPage.tsx
│   │   │   ├── ReviewsPage.tsx
│   │   │   ├── NotificationsPage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── SettingsPage.tsx
│   │   │   ├── StudyPlannerPage.tsx
│   │   │   ├── AboutPage.tsx
│   │   │   ├── ContactPage.tsx
│   │   │   ├── NotFoundPage.tsx
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.tsx
│   │   │   │   ├── AdminBooks.tsx
│   │   │   │   └── AdminUsers.tsx
│   │   │   └── librarian/
│   │   │       └── LibrarianDashboard.tsx
│   │   ├── types/          # TypeScript type definitions
│   │   │   └── index.ts
│   │   ├── utils/          # Helper utilities
│   │   │   ├── api.ts      # All API calls (Axios)
│   │   │   └── mockData.ts # Development mock data
│   │   ├── i18n.ts         # Internationalization config
│   │   ├── App.tsx         # Root router
│   │   ├── main.tsx        # Entry point
│   │   └── index.css       # Global styles + Tailwind
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── package.json
│
├── backend/                # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts # PostgreSQL pool
│   │   ├── middleware/
│   │   │   ├── auth.ts     # JWT authentication
│   │   │   ├── errorHandler.ts
│   │   │   └── notFound.ts
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── users.ts
│   │   │   ├── books.ts
│   │   │   ├── reservations.ts
│   │   │   ├── reviews.ts
│   │   │   ├── notifications.ts
│   │   │   ├── recommendations.ts
│   │   │   ├── analytics.ts
│   │   │   └── studyPlans.ts
│   │   ├── utils/
│   │   │   └── logger.ts
│   │   └── server.ts       # Express app entry
│   ├── uploads/            # Uploaded files (gitignored)
│   ├── logs/               # Application logs (gitignored)
│   ├── .env.example
│   ├── tsconfig.json
│   └── package.json
│
├── database/
│   ├── schema.sql          # Full PostgreSQL schema
│   └── seed.sql            # Sample data
│
└── docs/
    └── API.md              # Full API documentation
```

---

## ⚙️ Prerequisites

- **Node.js** 18+ ([download](https://nodejs.org))
- **npm** 9+ or **yarn** 3+
- **PostgreSQL** 14+ ([download](https://www.postgresql.org/download/))
- **Git**

Optional:
- **Redis** 7+ (for caching; app works without it)

---

## 🚀 Setup Guide

### 1. Clone the repository
```bash
git clone https://github.com/your-org/libra-ai.git
cd libra-ai
```

### 2. Install frontend dependencies
```bash
cd frontend
npm install
```

### 3. Install backend dependencies
```bash
cd ../backend
npm install
```

### 4. Set up environment variables

```bash
# Backend
cp .env.example .env
# Edit .env with your database and JWT values

# Frontend
cd ../frontend
cp .env.example .env
```

---

## 🔧 Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@localhost:5432/libraai
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-min-32-chars
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FRONTEND_URL=http://localhost:3000
BCRYPT_SALT_ROUNDS=12
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api/v1
VITE_APP_NAME=LibraAI
```

---

## 🗄️ Database Setup

### Create database
```bash
psql -U postgres -c "CREATE DATABASE libraai;"
```

### Run schema migrations
```bash
psql -U postgres -d libraai -f database/schema.sql
```

### Load sample data
```bash
psql -U postgres -d libraai -f database/seed.sql
```

### Verify setup
```bash
psql -U postgres -d libraai -c "SELECT COUNT(*) FROM books;"
# Should return: 10
```

---

## ▶️ Running the Application

### Development mode

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server starts at http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# App starts at http://localhost:3000
```

### Production build

```bash
# Build frontend
cd frontend && npm run build

# Build backend
cd ../backend && npm run build

# Start backend
npm start
```

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Student | `student@libraai.com` | `password123` |
| Faculty | `faculty@libraai.com` | `password123` |
| Researcher | `researcher@libraai.com` | `password123` |
| Librarian | `librarian@libraai.com` | `password123` |
| Admin | `admin@libraai.com` | `password123` |

> ⚠️ Change all passwords before deploying to production!

---

## 📖 API Documentation

See [`docs/API.md`](docs/API.md) for the complete API reference including all endpoints, request/response schemas, authentication, and error codes.

**Quick Reference:**
- Auth: `POST /api/v1/auth/login`
- Search: `GET /api/v1/books/search?q=machine+learning`
- AI Search: `POST /api/v1/books/nlp-search`
- Recommendations: `GET /api/v1/recommendations/personalized`
- Mood: `GET /api/v1/recommendations/mood/motivated`

---

## 🌐 Deployment

### Docker (Recommended)

Create `docker-compose.yml` in root:

```yaml
version: '3.8'
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: libraai
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: strongpassword
    ports: ["5432:5432"]
    volumes: [pgdata:/var/lib/postgresql/data]

  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]

  backend:
    build: ./backend
    ports: ["5000:5000"]
    env_file: ./backend/.env
    depends_on: [db, redis]

  frontend:
    build: ./frontend
    ports: ["3000:80"]
    depends_on: [backend]

volumes:
  pgdata:
```

```bash
docker-compose up -d
```

### Manual VPS Deployment

1. SSH into your server
2. Install Node.js 18, PostgreSQL 14, Nginx
3. Clone repo, install dependencies, build frontend
4. Configure Nginx reverse proxy
5. Use PM2 for process management:
```bash
pm2 start backend/dist/server.js --name libra-api
pm2 save && pm2 startup
```

### Cloud Platforms
- **Frontend:** Vercel, Netlify, AWS CloudFront
- **Backend:** Railway, Render, AWS EC2, Heroku
- **Database:** Supabase, Railway, Amazon RDS

---

## 🔒 Security Checklist

- [ ] Change all `JWT_SECRET` values in production
- [ ] Enable HTTPS / TLS
- [ ] Set strong database password
- [ ] Configure `FRONTEND_URL` to your domain
- [ ] Review rate limits for your traffic
- [ ] Enable PostgreSQL SSL (`ssl: true` in pool config)
- [ ] Set `NODE_ENV=production`
- [ ] Rotate secrets regularly

---

## 🧪 Testing

```bash
# Backend tests
cd backend && npm test

# Frontend tests  
cd frontend && npm test
```

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments
- [Open Library](https://openlibrary.org) for book cover images
- [React Icons](https://react-icons.github.io/react-icons/) for icons
- [Recharts](https://recharts.org) for analytics charts
- [Tailwind CSS](https://tailwindcss.com) for the design system

---

*Built with ❤️ for students, researchers, and knowledge seekers everywhere.*
