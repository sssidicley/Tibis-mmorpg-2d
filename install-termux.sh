#!/bin/bash

# TIBIS MMORPG 2D - TERMUX AUTO INSTALLER
# Copy and paste this entire script into Termux

set -e

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎮 TIBIS MMORPG 2D - TERMUX INSTALLER"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Step 1: Update packages
echo "📦 Step 1/5: Updating packages..."
pkg update -y >/dev/null 2>&1
pkg upgrade -y >/dev/null 2>&1
echo "✓ Packages updated"
echo ""

# Step 2: Install dependencies
echo "📦 Step 2/5: Installing Node.js and Git..."
pkg install nodejs-lts git -y >/dev/null 2>&1
echo "✓ Dependencies installed"
echo ""

# Step 3: Verify installations
echo "📦 Step 3/5: Verifying installations..."
NODE_VERSION=$(node --version)
NPM_VERSION=$(npm --version)
GIT_VERSION=$(git --version | awk '{print $3}')
echo "✓ Node.js: $NODE_VERSION"
echo "✓ npm: $NPM_VERSION"
echo "✓ Git: $GIT_VERSION"
echo ""

# Step 4: Clone repository
echo "📦 Step 4/5: Cloning repository..."
cd ~
if [ -d "Tibis-mmorpg-2d" ]; then
  echo "⚠ Repository already exists, updating..."
  cd Tibis-mmorpg-2d
  git pull origin main >/dev/null 2>&1 || true
else
  git clone https://github.com/sssidicley/Tibis-mmorpg-2d.git >/dev/null 2>&1
  cd Tibis-mmorpg-2d
fi
echo "✓ Repository cloned/updated"
echo ""

# Step 5: Install npm dependencies
echo "📦 Step 5/5: Installing game dependencies..."
npm install >/dev/null 2>&1
echo "✓ Dependencies installed"
echo ""

# Success!
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✨ INSTALLATION COMPLETE! ✨"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🎮 TO START PLAYING:"
echo ""
echo "  node termux-server.js"
echo ""
echo "Then open your browser to:"
echo "  http://localhost:8080"
echo ""
echo "📱 TO PLAY FROM ANOTHER DEVICE:"
echo ""
echo "  ifconfig | grep inet"
echo "  (Note your IP, e.g., 192.168.1.xxx)"
echo "  Open: http://192.168.1.xxx:8080"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Optional: Ask to start server
read -p "Start server now? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
  echo ""
  echo "🚀 Starting server..."
  echo ""
  node termux-server.js
fi
