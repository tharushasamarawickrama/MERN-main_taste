#!/bin/bash

# Main_Taste Setup Script
echo "🍽️ Setting up Main_Taste Restaurant Management System..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v16 or higher) first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version 16 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed. Please install MongoDB Community Edition."
    echo "   Visit: https://docs.mongodb.com/manual/installation/"
    echo "   Or use MongoDB Atlas cloud service."
fi

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Create uploads directory if it doesn't exist
mkdir -p backend/uploads/menu

# Copy environment template
if [ ! -f backend/.env ]; then
    echo "📝 Creating environment configuration..."
    cp backend/.env backend/.env.example 2>/dev/null || echo "⚠️  Please manually create backend/.env file using the template in README.md"
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Configure your environment variables in backend/.env"
echo "2. Start MongoDB service"
echo "3. Run 'npm run dev' to start both backend and frontend servers"
echo ""
echo "🚀 Quick start:"
echo "   npm run dev"
echo ""
echo "📚 Documentation:"
echo "   - Backend API: http://localhost:5000/api/health"
echo "   - Frontend App: http://localhost:3000"
echo ""
echo "Happy coding! 🍽️"
