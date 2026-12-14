@echo off
setlocal
cd /d "%~dp0"

title Portfolio Dev Server

where npm >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js / npm was not found in PATH.
    echo Please install Node.js from https://nodejs.org/ and try again.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install dependencies.
        pause
        exit /b 1
    )
)

echo Starting portfolio server at http://localhost:5173 ...
call npm run dev -- --open

if errorlevel 1 (
    echo.
    echo [ERROR] Server exited with an error.
    pause
)
