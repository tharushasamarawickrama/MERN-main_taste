@echo off
echo 🔍 Verifying Main_Taste Installation...

:: Check if directories exist
echo 📁 Checking project structure...
if exist "backend" if exist "frontend" (
    echo ✅ Project directories found
) else (
    echo ❌ Missing project directories
    pause
    exit /b 1
)

:: Check if package.json files exist
if exist "backend\package.json" if exist "frontend\package.json" (
    echo ✅ Package.json files found
) else (
    echo ❌ Missing package.json files
    pause
    exit /b 1
)

:: Check if node_modules exist
if exist "backend\node_modules" if exist "frontend\node_modules" (
    echo ✅ Dependencies installed
) else (
    echo ❌ Dependencies not installed. Run setup script first.
    pause
    exit /b 1
)

:: Check if .env file exists
if exist "backend\.env" (
    echo ✅ Environment file found
) else (
    echo ⚠️  Environment file missing. Please create backend\.env
)

echo.
echo 🎉 Installation verification complete!
echo.
echo 📋 Summary:
echo    - Project structure: ✅
echo    - Dependencies: ✅
if exist "backend\.env" (
    echo    - Configuration: ✅
) else (
    echo    - Configuration: ⚠️
)
echo.
echo 🚀 To start the application:
echo    npm run dev
echo.
pause
