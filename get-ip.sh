#!/bin/bash

echo ""
echo "╔════════════════════════════════════════════════╗"
echo "║        🎮 TIBIS MMORPG - FIND YOUR IP        ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Get IP from ifconfig
IP=$(ifconfig 2>/dev/null | grep -oP '(?<=inet )\d+\.\d+\.\d+\.\d+' | grep -v '127.0.0.1' | head -1)

if [ -z "$IP" ]; then
  # Try alternative method
  IP=$(hostname -I 2>/dev/null | awk '{print $1}')
fi

if [ -z "$IP" ]; then
  # Try ip command
  IP=$(ip addr 2>/dev/null | grep 'inet ' | grep -v '127.0.0.1' | awk '{print $2}' | cut -d'/' -f1 | head -1)
fi

echo "📱 YOUR DEVICE IP:"
echo ""

if [ -n "$IP" ]; then
  echo "   ✅ $IP"
  echo ""
  echo "🌐 PLAY FROM ANOTHER DEVICE:"
  echo ""
  echo "   📱 Termux:        http://localhost:8080"
  echo "   💻 PC/Network:    http://$IP:8080"
  echo ""
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo ""
  echo "📋 COPY THIS:"
  echo ""
  echo "   http://$IP:8080"
  echo ""
else
  echo "   ❌ Could not detect IP"
  echo ""
  echo "🔧 TRY THESE COMMANDS:"
  echo ""
  echo "   ifconfig"
  echo "   hostname -I"
  echo "   ip addr"
  echo ""
  echo "Look for a line like: inet 192.168.x.x"
  echo ""
fi

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
