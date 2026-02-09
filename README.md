# Ann Noor Public School Management Platform

Production-oriented full-stack school website and management system scaffold for **Ann Noor Public School, Jamila Complex Wanjra**.

## Stack
- **Frontend**: React + Vite + TypeScript + TailwindCSS + Framer Motion + Three.js
- **Backend**: Node.js + Express (MVC) + REST API
- **Database**: MongoDB (Mongoose)
- **Security**: JWT, bcrypt, Helmet, CSRF, rate limiting, sanitize
- **Deployment**: Docker + docker-compose

## Structure
```
/client
/server
/docs
.env.example
```

## Features Included
- Premium animated homepage with glassmorphism and 3D hero module
- Full public page set (About, Vision, Director Message, Facilities, Gallery, Admissions, etc.)
- Role-focused portals (Student, Teacher, Admin)
- JWT authentication endpoints and role-based route protection
- AI assistant endpoint abstraction for analytics/chat/help workflows
- School data models: users, students, teachers, attendance, homework, exams, results, fees, messages, events, notices, blog posts
- Unit/API testing scaffolding (Vitest + Node test/supertest)

## Run locally
### 1) Client
```bash
cd client
npm install
npm run dev
```

### 2) Server
```bash
cd server
npm install
cp ../.env.example ../.env
npm run dev
```

### 3) Docker
```bash
cp .env.example .env
docker compose up --build
```

## Security Checklist
- Passwords are hashed using bcrypt
- JWT-based session model
- CSRF token endpoint and middleware
- Helmet headers, rate limiting, and mongo sanitize

## Next Extensions
- Persistent dashboard modules for attendance/homework/results
- Real AI provider integration in `server/src/services/aiService.js`
- CMS editor + media storage
- CI/CD and observability pipelines
