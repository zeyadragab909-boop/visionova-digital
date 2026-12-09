@echo off
setlocal
cd /d "%~dp0"
title Visionova Digital - Dev Server
echo.
echo  ==========================================
echo   VISIONOVA DIGITAL - Development Server
echo  ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed.
  echo Install the LTS version from https://nodejs.org then run START.bat again.
  start https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [1/2] Installing dependencies - first run only, please wait...
  call npm install
  if errorlevel 1 (
    echo.
    echo [ERROR] npm install failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
) else (
  echo [1/2] Dependencies already installed.
)

echo [2/2] Starting the server. Your browser will open automatically.
echo Press Ctrl+C to stop.
echo.
call npm run dev
pause
