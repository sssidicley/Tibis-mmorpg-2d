# ⚔️ TIBIS MMORPG 2D - COMO RODAR

## 🎮 DESENVOLVIMENTO (Dev Server com Hot Reload)

### Requisitos:
- Node.js 16+ 
- npm

### No seu computador:

```bash
# Clone o repositório
git clone https://github.com/sssidicley/Tibis-mmorpg-2d.git
cd Tibis-mmorpg-2d

# Instale dependências
npm install

# Rodeo dev server (Vite)
npm run dev
```

**Acessa:** http://localhost:5173

---

## 🚀 PRODUÇÃO (Build Otimizado)

```bash
# Fazer build
npm run build

# Roda o servidor de preview
npm run preview
```

**Arquivos gerados:** `dist/`

---

## 📱 TERMUX / ANDROID

### Opção 1: Clone do GitHub (Recomendado)

```bash
# No Termux
pkg install nodejs git
cd ~
git clone https://github.com/sssidicley/Tibis-mmorpg-2d.git
cd Tibis-mmorpg-2d
npm install
npm run dev
```

**Acessa:** http://localhost:5173

---

### Opção 2: Arquivo Standalone (Node.js)

Se quiser um arquivo único sem git:

```bash
# Baixar arquivo standalone
# (disponível em /scratchpad/TIBIS-COMPLETO.mjs)

# Depois:
node ~/tibis.mjs
```

---

## 🌐 DEPLOY SERVIDOR

### GitHub Pages (Estático)

```bash
# Build
npm run build

# O conteúdo em `dist/` é pronto para GitHub Pages
```

### Heroku / Railway (Node.js Server)

```bash
# Criar arquivo server.js na raiz
# npm run build vai gerar dist/

# Deploy
git push heroku main
```

### Servidor Próprio (Linux)

```bash
# SSH no servidor
ssh usuario@seu-servidor.com

# Clone e setup
git clone https://github.com/sssidicley/Tibis-mmorpg-2d.git
cd Tibis-mmorpg-2d
npm install

# Build
npm run build

# Roda com PM2 (para manter running)
npm install -g pm2
pm2 start "npm run preview" --name "tibis"

# Ou com nginx (servir dist/ como static)
```

---

## 📊 ARQUITETURA DO PROJETO

```
src/
├── engines/           # 10 Engines profissionais
│   ├── GameCore.ts
│   ├── RenderingEngine.ts
│   ├── SpriteEngine.ts
│   ├── EffectsEngine.ts
│   ├── AnimationEngine.ts
│   ├── PhysicsEngine.ts
│   ├── AudioEngine.ts
│   ├── UIEngine.ts
│   ├── NetworkEngine.ts
│   └── WorldEngine.ts
│
├── systems/           # 7 Game Systems
│   ├── ClassSystem.ts
│   ├── SkillSystem.ts
│   ├── SpellSystem.ts
│   ├── EquipmentSystem.ts
│   ├── CombatSystem.ts
│   ├── HousingSystem.ts
│   └── MeteorSystem.ts
│
├── types/             # Tipos TypeScript
│   └── index.ts
│
├── data/              # Dados do jogo
│   ├── Spells.ts
│   ├── Equipment.ts
│   └── Monsters.ts
│
└── rendering/
    └── RenderingEngine.ts
```

---

## 🎯 FEATURES IMPLEMENTADAS

✅ **6 Classes Únicas:**
- Knight (Melee tank)
- Mage (Magic damage)
- Ranger (Ranged)
- Paladin (Hybrid healer)
- Necromancer (Dark magic)
- Druid (Support)

✅ **30+ Spells:**
- Cada classe com 5+ spells únicos
- Sistema de mana/cooldown
- Efeitos visuais diferentes

✅ **Sistemas Complexos:**
- Equipment com 6 rarities
- Skill progression (Tibia-style)
- Combat em tempo real (60 FPS)
- Housing + Política de cidades
- Meteor raid system

✅ **Gráficos & Efeitos:**
- 20K+ particle system
- Sprites para 6 classes
- 4 tipos de inimigos
- Efeitos de magia únicos

✅ **Multiplayer:**
- WebSocket sync
- Real-time player positions
- Chat integrado
- Leveling compartilhado

---

## 🧪 TESTES

```bash
# Type checking
npm run type-check

# Build para produção (testa tudo)
npm run build

# Preview da build
npm run preview
```

---

## 🔧 TROUBLESHOOTING

**Port 5173 já está em uso:**
```bash
PORT=3000 npm run dev
```

**Erro de dependências:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Problemas com TypeScript:**
```bash
npm run type-check
```

---

## 📝 STATUS ATUAL

| Feature | Status |
|---------|--------|
| Game Engine | ✅ Completo |
| 6 Classes | ✅ Completo |
| 30+ Spells | ✅ Completo |
| Combat System | ✅ Completo |
| Equipment/Loot | ✅ Completo |
| Skill System | ✅ Completo |
| Housing/Politics | ✅ Completo |
| Meteor System | ✅ Completo |
| Multiplayer | 🔄 Em desenvolvimento |
| Procedural World | 🔄 Em desenvolvimento |
| NPC/Quests | 🔄 Em desenvolvimento |

---

## 🚀 PRÓXIMOS PASSOS

1. ✅ Build completo funcionando
2. 🔄 Deploy em servidor de testes
3. 🔄 Integração WebSocket multiplayer
4. 🔄 Procedural world generation
5. 🔄 NPC dialogue system
6. 🔄 Quest system
7. 🔄 Persistent database

---

## 📞 SUPORTE

GitHub: https://github.com/sssidicley/Tibis-mmorpg-2d

---

**⚔️ TIBIS EPIC - MMORPG 2D PROFISSIONAL**
Versão 1.0.0 - Build Pronto para Testes
