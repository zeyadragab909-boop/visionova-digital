@echo off
setlocal
cd /d "%~dp0"
title Visionova Digital - Production Build
echo.
echo  ==========================================
echo   VISIONOVA DIGITAL - Production Build
echo  ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed. Install the LTS version from https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 ( echo [ERROR] npm install failed. & pause & exit /b 1 )
)

if "%SITE_URL%"=="" (
  echo.
  echo Optional: type your production website address, e.g. https://www.example.com
  echo It is used for canonical links, social previews, sitemap.xml and robots.txt.
  set /p SITE_URL=SITE_URL ^(press Enter to skip^): 
)

call npm run build
if errorlevel 1 ( echo [ERROR] Build failed. & pause & exit /b 1 )

echo.
echo Build finished. Upload the "dist" folder to your host (Cloudflare Pages: Direct Upload).
echo To preview locally run:  npm run preview
pause
