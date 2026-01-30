@echo off
echo ======================================
echo Emotional Wellness Tracker - Setup
echo ======================================
echo.

echo [1/3] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
node --version
echo OK!
echo.

echo [2/3] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies!
    pause
    exit /b 1
)
echo Backend dependencies installed!
cd ..
echo.

echo [3/3] Installing Frontend Dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies!
    pause
    exit /b 1
)
echo Frontend dependencies installed!
cd ..
echo.

echo ======================================
echo Setup Complete!
echo ======================================
echo.
echo NEXT STEPS:
echo 1. Open MongoDB Compass and connect to mongodb://127.0.0.1:27017
echo 2. Run: START-BACKEND.bat
echo 3. Run: START-FRONTEND.bat (in a new terminal)
echo 4. Open http://localhost:5173 in your browser
echo.
pause
