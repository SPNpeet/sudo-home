@echo off
chcp 65001 >nul
title SUDO HOME - Setup & Run
color 0F

echo ============================================
echo    SUDO HOME - Automated Setup
echo ============================================
echo.

cd /d "C:\Users\peet\Desktop\sudo-home"

echo [1/6] Starting PostgreSQL via Docker...
docker compose up -d
if %errorlevel% neq 0 (
    echo ERROR: Docker failed. Make sure Docker Desktop is running.
    pause
    exit /b 1
)
echo      Done!
echo.

echo [2/6] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: npm install failed.
    pause
    exit /b 1
)
echo      Done!
echo.

echo [3/6] Setting up environment...
if not exist .env (
    copy .env.example .env >nul
    echo      Created .env from .env.example
) else (
    echo      .env already exists, skipping
)
echo.

echo [4/6] Generating Prisma client...
call npx prisma generate
echo      Done!
echo.

echo [5/6] Pushing schema to database...
call npx prisma db push --accept-data-loss
if %errorlevel% neq 0 (
    echo ERROR: Database push failed. Is PostgreSQL running?
    pause
    exit /b 1
)
echo      Done!
echo.

echo [6/6] Seeding database...
call npx tsx prisma/seed.ts
echo      Done!
echo.

echo ============================================
echo    Setup complete! Starting dev server...
echo    Open: http://localhost:3000
echo ============================================
echo.
echo    Admin: admin@sudohome.com / admin123
echo    Customer: customer@example.com / customer123
echo.

call npm run dev
pause
