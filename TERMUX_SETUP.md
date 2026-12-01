# 🎮 TIBIS MMORPG 2D - TERMUX SETUP GUIDE

Complete guide to run the game on Termux (Android).

---

## 📱 QUICK START (3 Steps)

### Step 1: Install Termux

1. Download **Termux** from [F-Droid](https://f-droid.org/en/packages/com.termux/) (NOT Google Play - outdated)
2. Open Termux
3. Grant storage permissions when prompted

### Step 2: Setup Environment

```bash
# Update packages
pkg update && pkg upgrade -y

# Install Node.js (LTS)
pkg install nodejs-lts -y

# Install git
pkg install git -y

# Verify installations
node --version  # Should be v18+ or v20+
npm --version   # Should be v9+
```

### Step 3: Clone & Run Game

```bash
# Navigate to home
cd ~

# Clone the repository
git clone https://github.com/sssidicley/Tibis-mmorpg-2d.git
cd Tibis-mmorpg-2d

# Install dependencies
npm install

# Start the server
node termux-server.js
```

### Step 4: Open in Browser

Open your Termux device's browser and go to:
```
http://localhost:8080
```

✨ **GAME LOADED!**

---

## 🌐 PLAY FROM ANOTHER DEVICE

If you want to play on a different device (PC, tablet, etc.):

1. Find your Android device's IP:
```bash
# In Termux, run:
ifconfig | grep inet
# Look for something like: inet 192.168.1.xxx
```

2. Open on another device:
```
http://192.168.1.xxx:8080
```

---

## 🎮 GAME CONTROLS

### Desktop/Tablet
- **Arrow Keys** or **WASD**: Move character
- **Click**: Target enemies
- **Space**: Use selected spell/skill
- **1-9**: Select spell/skill slots
- **I**: Inventory
- **C**: Character sheet
- **M**: Map

### Touch (Mobile)
- **Tap arrows**: Movement
- **Tap enemies**: Target
- **Tap bottom buttons**: Use abilities

---

## ⚙️ TROUBLESHOOTING

### Problem: "npm: command not found"
**Solution:**
```bash
pkg install nodejs-lts npm -y
```

### Problem: "git: command not found"
**Solution:**
```bash
pkg install git -y
```

### Problem: "Port 8080 already in use"
**Solution:**
```bash
# Use different port
PORT=8888 node termux-server.js

# Then open: http://localhost:8888
```

### Problem: "Cannot connect from PC"
**Solution:**
1. Make sure both devices on same WiFi
2. Check IP with `ifconfig`
3. Allow firewall if prompted
4. Try: `http://192.168.x.x:8080` (replace with actual IP)

### Problem: "Game runs but very slow"
**Solution:**
- Lower graphics quality in settings
- Close other apps
- Use WiFi instead of mobile data
- Try on a faster device

---

## 🔧 ADVANCED SETUP

### Auto-Start on Termux Launch

Create `~/.termux/boot/start-game.sh`:

```bash
mkdir -p ~/.termux/boot

cat > ~/.termux/boot/start-game.sh << 'EOF'
#!/bin/bash
cd ~/Tibis-mmorpg-2d
node termux-server.js
EOF

chmod +x ~/.termux/boot/start-game.sh
```

### Keep Server Running in Background

```bash
# Start with nohup
nohup node termux-server.js > game.log 2>&1 &

# Save PID for later
echo $! > game.pid

# Stop server later
kill $(cat game.pid)
```

### Access Logs

```bash
# View real-time logs
tail -f game.log

# View last 50 lines
tail -50 game.log
```

---

## 📊 SYSTEM REQUIREMENTS

| Requirement | Minimum | Recommended |
|------------|---------|------------|
| Android | 8.0 | 12.0+ |
| RAM | 2GB | 4GB+ |
| Storage | 500MB | 1GB+ |
| Connection | 4G | WiFi |

---

## 🎮 GAME FEATURES (AVAILABLE)

✅ **Core Systems**
- 6 character classes (Knight, Sorcerer, Ranger, etc.)
- 10 aura levels (20-200)
- 30+ spells
- Full combat system
- Skill progression (Tibia-style)

✅ **World**
- Procedural terrain generation
- 6 cities with NPCs
- 9 monster types
- Dynamic lighting & effects

✅ **Player Systems**
- Full inventory system
- Equipment with 8 slots
- Quest system
- Achievement system
- PvP arena

✅ **Housing & Politics** (NEW)
- Rentable houses (30-day cycles)
- Furniture & decoration system
- Democratic city government
- Mayor voting system
- Daily gold bonuses

✅ **End-Game Content** (NEW)
- 5 meteors (Levels 100-500)
- Divine items (rarest tier)
- Epic raid encounters
- Contribution-based drops

---

## 🚀 WHAT'S NEXT?

**Future expansions planned:**
- Guild system
- Crafting system
- Trading post
- More dungeons
- PvP tournaments
- Seasonal events
- Mobile UI optimizations

---

## 📞 SUPPORT

**Problems?**
1. Check troubleshooting section above
2. Review terminal output for errors
3. Try fresh clone: `rm -rf ~/Tibis-mmorpg-2d && git clone ...`

**Contributing?**
- Repository: https://github.com/sssidicley/Tibis-mmorpg-2d
- Found a bug? Open an issue!
- Have ideas? Create a discussion!

---

## 📝 NOTES

- Game saves locally in browser storage
- No internet required after initial load
- Works offline (single-player)
- Support for multiplayer coming soon
- Cross-platform compatible (PC/Mobile)

**Enjoy the game! 🎉**
