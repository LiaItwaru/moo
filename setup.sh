#!/bin/bash

echo "🏠 Setting up Realtor Connect - Social Media Platform"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install server dependencies
echo "📦 Installing server dependencies..."
cd server
npm install
cd ..

# Install client dependencies
echo "📦 Installing client dependencies..."
cd client
npm install
cd ..

# Create environment files
echo "🔧 Setting up environment files..."

# Server environment
if [ ! -f server/.env ]; then
    echo "📝 Creating server environment file..."
    cp server/env.example server/.env
    echo "⚠️  Please update server/.env with your configuration"
else
    echo "✅ Server environment file already exists"
fi

# Client environment
if [ ! -f client/.env ]; then
    echo "📝 Creating client environment file..."
    cp client/env.example client/.env
    echo "⚠️  Please update client/.env with your configuration"
else
    echo "✅ Client environment file already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update server/.env with your MongoDB, Stripe, and other API keys"
echo "2. Update client/.env with your API URL and Stripe publishable key"
echo "3. Start MongoDB (if running locally)"
echo "4. Run 'npm run dev' to start both server and client"
echo ""
echo "For detailed setup instructions, see README.md"
