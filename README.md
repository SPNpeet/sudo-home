# SUDO HOME

Premium Self-Made Home Decor — E-commerce Platform

## Quick Start

### 1. Start PostgreSQL

```bash
docker-compose up -d
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment

```bash
cp .env.example .env
# Generate a secret: openssl rand -base64 32
# Paste it as NEXTAUTH_SECRET in .env
```

### 4. Initialize Database

```bash
npx prisma db push
npm run db:seed
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Default Accounts

| Role     | Email                  | Password    |
| -------- | ---------------------- | ----------- |
| Admin    | admin@sudohome.com     | admin123    |
| Customer | customer@example.com   | customer123 |

## Tech Stack

Next.js 14, TypeScript, PostgreSQL, Prisma, NextAuth v5, Zustand, Tailwind CSS, next-intl (EN/TH), Framer Motion
