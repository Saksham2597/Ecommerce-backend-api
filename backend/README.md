# Nexus Store Backend API

A Node.js and Express backend designed for an e-commerce platform. It provides secure user authentication, role-based access control, and transactional checkout logic.

## Key Features

1. Authentication: Secure user registration and login using JWTs and password hashing with bcryptjs.
2. Role-Based Access Control: Middleware that restricts product catalog modifications to administrative users only.
3. Database Integrity: ACID-compliant checkout operations using Prisma's $transaction API. This ensures that inventory updates, order creation, and cart clearing occur as a single atomic process.

## Setup Instructions

1. Clone the repository to your local machine.
2. Run npm install to download the required dependencies.
3. Create a .env file in the root directory and add your DATABASE_URL and JWT_SECRET.
4. Execute npx prisma generate to set up the Prisma client.
5. Start the server using node index.js; the API will be available on port 3000.
