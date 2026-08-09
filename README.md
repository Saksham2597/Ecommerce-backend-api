# Nexus Store 🛒

A premium full-stack, modern E-commerce platform built with React, Node.js, and Prisma.

This project is structured as a **Monorepo**, where the frontend client is bundled and served directly by the backend API in a single production deployment for easy management.

## 🌟 Features & Technical Highlights

- **RESTful API & Database Architecture**: Built a robust backend API using Node.js and Express, integrating a PostgreSQL database hosted on Neon for scalable, relational data storage.
- **ACID-Compliant Checkout Engine**: Engineered a secure checkout utilizing Prisma's `$transaction` API to bundle inventory validation, stock deduction, order generation, and cart clearing into atomic operations, ensuring strict data integrity.
- **Robust Authentication**: Implemented JWT-based authentication with bcrypt password hashing for secure user authentication.
- **Role-Based Access Control (RBAC)**: Developed custom middleware to enforce strict authorization for sensitive catalog-management endpoints.
- **Premium Frontend SPA**: A custom, responsive UI built with React & Vite, featuring a sleek dark mode, glassmorphism, and smooth micro-animations. Served statically via Express.
- **Strict Data Validation**: End-to-end data validation using Zod to ensure secure and correct data processing.

## 🏗️ Architecture

- **Frontend**: React, Vite, React Router, Vanilla CSS (Premium Glassmorphism Design).
- **Backend**: Node.js, Express, Prisma ORM, PostgreSQL (via Neon).

---

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.
- A PostgreSQL database (or a free cloud database like [Neon](https://neon.tech/)).

### 1. Clone the Repository
```bash
git clone https://github.com/Saksham2597/Nexus-store.git
cd Nexus-store
```

### 2. Backend Setup
```bash
cd backend
npm install
```
- Create a `.env` file in the `backend/` directory based on your database configuration:
  ```env
  DATABASE_URL="postgresql://your_db_url_here"
  JWT_SECRET="your_super_secret_key"
  ```
- Start the backend server:
  ```bash
  npm run dev
  # or
  npm start
  ```
The backend will run on `http://localhost:3000`.

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
```
- Start the Vite development server:
  ```bash
  npm run dev
  ```
The frontend will run on `http://localhost:5173`.

---

## 🌍 Deployment

This monorepo is optimized for deployment on free-tier cloud platforms.

- **Backend (Render)**: Connect your repository to Render as a Web Service. Set the **Root Directory** to `backend`. Make sure to add your `.env` variables in the Render dashboard.
- **Frontend (Vercel)**: Import the repository to Vercel. Set the **Root Directory** to `frontend`. Add an environment variable `VITE_API_URL` pointing to your deployed Render backend URL.

---
*Built with ❤️ using pure React and modern Node.js standards.*
