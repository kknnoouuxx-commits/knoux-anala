@echo off
echo ========================================
echo   KNOUX Project Intelligence
echo   Starting Development Server...
echo ========================================
echo.

echo [1/3] Checking Node.js...
node --version
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found!
    pause
    exit /b 1
)

echo.
echo [2/3] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: npm install failed!
    pause
    exit /b 1
)

echo.
echo [3/3] Starting Vite dev server...
echo.
echo ========================================
echo   Frontend: http://localhost:5173
echo   Press Ctrl+C to stop
echo ========================================
echo.

call npm run dev
