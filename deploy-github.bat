@echo off
chcp 65001 >nul
title SUDO HOME - Deploy to GitHub
color 0F

echo ============================================
echo    SUDO HOME - Deploy to GitHub
echo ============================================
echo.

cd /d "C:\Users\peet\Desktop\sudo-home"

echo [1/4] Initializing Git repository...
git init
echo      Done!
echo.

echo [2/4] Adding all files...
git add .
echo      Done!
echo.

echo [3/4] Creating initial commit...
git commit -m "Initial commit: SUDO HOME e-commerce platform"
echo      Done!
echo.

echo [4/4] Creating GitHub repo and pushing...
echo.
echo      Using GitHub CLI to create repo...
gh repo create sudo-home --public --source=. --remote=origin --push
if %errorlevel% neq 0 (
    echo.
    echo      GitHub CLI not found or not authenticated.
    echo      Trying manual git push...
    echo.
    echo      Please create a repo named "sudo-home" on GitHub first,
    echo      then run these commands:
    echo.
    echo      git remote add origin https://github.com/YOUR_USERNAME/sudo-home.git
    echo      git branch -M main
    echo      git push -u origin main
    echo.
    pause
    exit /b 1
)

echo.
echo ============================================
echo    Deployed to GitHub successfully!
echo ============================================
echo.
pause
