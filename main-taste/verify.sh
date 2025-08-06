#!/bin/bash

echo "🔍 Verifying Main_Taste Installation..."

# Check if directories exist
echo "📁 Checking project structure..."
if [ -d "backend" ] && [ -d "frontend" ]; then
    echo "✅ Project directories found"
else
    echo "❌ Missing project directories"
    exit 1
fi

# Check if package.json files exist
if [ -f "backend/package.json" ] && [ -f "frontend/package.json" ]; then
    echo "✅ Package.json files found"
else
    echo "❌ Missing package.json files"
    exit 1
fi

# Check if node_modules exist
if [ -d "backend/node_modules" ] && [ -d "frontend/node_modules" ]; then
    echo "✅ Dependencies installed"
else
    echo "❌ Dependencies not installed. Run setup script first."
    exit 1
fi

# Check if .env file exists
if [ -f "backend/.env" ]; then
    echo "✅ Environment file found"
else
    echo "⚠️  Environment file missing. Please create backend/.env"
fi

# Test backend server (if MongoDB is running)
echo "🧪 Testing backend server..."
cd backend
timeout 10s npm start > /dev/null 2>&1 &
SERVER_PID=$!
sleep 3

if curl -f http://localhost:5000/api/health > /dev/null 2>&1; then
    echo "✅ Backend server responding"
    kill $SERVER_PID > /dev/null 2>&1
else
    echo "⚠️  Backend server not responding (MongoDB might not be running)"
    kill $SERVER_PID > /dev/null 2>&1
fi

cd ..

echo ""
echo "🎉 Installation verification complete!"
echo ""
echo "📋 Summary:"
echo "   - Project structure: ✅"
echo "   - Dependencies: ✅"
echo "   - Configuration: $([ -f "backend/.env" ] && echo "✅" || echo "⚠️")"
echo ""
echo "🚀 To start the application:"
echo "   npm run dev"
echo ""
