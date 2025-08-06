@echo off
echo 🍽️ Setting up Main_Taste Restaurant Management System...

:: Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js v16 or higher first.
    echo Visit: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

:: Check if npm is available
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not available. Please ensure Node.js is properly installed.
    pause
    exit /b 1
)

:: Install root dependencies
echo 📦 Installing root dependencies...
npm install
if errorlevel 1 (
    echo ❌ Failed to install root dependencies
    pause
    exit /b 1
)

:: Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
npm install
if errorlevel 1 (
    echo ❌ Failed to install backend dependencies
    cd ..
    pause
    exit /b 1
)
cd ..

:: Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
npm install
if errorlevel 1 (
    echo ❌ Failed to install frontend dependencies
    cd ..
    pause
    exit /b 1
)
cd ..

:: Create uploads directory if it doesn't exist
if not exist "backend\uploads\menu" (
    mkdir backend\uploads\menu
    echo ✅ Created uploads directory
)

:: Check if .env file exists
if not exist "backend\.env" (
    echo 📝 Please create backend\.env file using the template in README.md
    echo ⚠️  Environment configuration is required for the application to work
)

echo.
echo 🎉 Setup completed successfully!
echo.
echo 📋 Next steps:
echo 1. Configure your environment variables in backend\.env
echo 2. Install and start MongoDB service
echo 3. Run 'npm run dev' to start both backend and frontend servers
echo.
echo 🚀 Quick start:
echo    npm run dev
echo.
echo 📚 Documentation:
echo    - Backend API: http://localhost:5000/api/health
echo    - Frontend App: http://localhost:3000
echo.
echo Happy coding! 🍽️
pause
