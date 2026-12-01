# Tibis MMORPG 2D - A Vast Open World MMO

A comprehensive, feature-rich 2D MMORPG inspired by classic Tibia with a complex engine architecture, detailed graphics, and sophisticated game systems.

## Features

### World
- **Vast Open World**: 500x500+ tile maps with interconnected islands
- **Multiple Biomes**: Grass, water, stone, sand, snow, lava terrain
- **Procedural Generation**: Dynamic terrain creation
- **Portal System**: Fast travel between maps and dungeons
- **Spatial Optimization**: Efficient entity queries using chunk-based indexing

### Combat
- **Dynamic Damage Calculation**: Stat-based formulas with critical strikes and dodges
- **Status Effects**: Stuns, buffs, debuffs with duration management
- **Cooldown System**: Smart ability management
- **Combat Logging**: Detailed combat history

### Character Progression
- **6 Unique Classes**: Knight, Paladin, Druid, Sorcerer, Ranger, Necromancer
- **Experience System**: Level up from 1 to 200+
- **Aura System**: 10 unique auras at every 20 levels with visual effects and stat bonuses
- **Profession Upgrades**: Level 100 and 200 specializations unlock powerful new spells
- **Dynamic Stat System**: 10 stats affecting combat, survivability, and spellcasting

### Spells & Magic
- **20+ Spells**: Damage, healing, buffs, debuffs, crowd control
- **Class-Specific**: Each class has unique spell trees
- **Mana System**: Resource management for casting
- **Visual Effects**: Particle systems with custom colors and animations
- **Range & AoE**: Tactical spell positioning

### Equipment
- **8 Equipment Slots**: Head, chest, legs, feet, hands, back, mainhand, offhand
- **Rarity System**: Common, uncommon, rare, epic, legendary items
- **Level Scaling**: New equipment every 10 levels
- **Stat Bonuses**: Each piece contributes to overall stats
- **Class-Specific Gear**: Equipment tailored to each class

### Rendering
- **High-Quality Canvas**: Detailed, smooth graphics
- **Particle Effects**: Complex visual spell effects
- **Aura Rendering**: Beautiful glowing auras around high-level players
- **Dynamic Camera**: Smooth follow with zoom support
- **Terrain Details**: Layer-based rendering with visual depth

### UI
- **Tibia-Inspired Login**: Classic gold and purple theme
- **Character Creation**: Choose class, gender, appearance
- **In-Game HUD**: Health, mana, level, experience display
- **Tab-Based Interface**: Login, register, character selection

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Starts Vite dev server on `http://localhost:5173`

## Building

```bash
npm run build
```

Outputs optimized build to `dist/`

## Project Structure

```
src/
├── engines/           # Core game logic
│   ├── WorldEngine.ts        - World management & spatial indexing
│   ├── CombatEngine.ts       - Combat calculations & effects
│   ├── SpellEngine.ts        - Spell system & mana
│   ├── EquipmentEngine.ts    - Equipment & stat calculation
│   ├── PlayerEngine.ts       - Leveling, auras, progression
│   └── GameCore.ts           - Game loop & orchestration
├── rendering/        # Graphics
│   └── RenderingEngine.ts    - Canvas rendering & particles
├── data/            # Game data
│   └── ClassDefinitions.ts   - Classes, spells, equipment
├── types/           # TypeScript definitions
│   └── index.ts              - Core type system
└── utils/           # Helper functions
```

## Classes

### Knight
- **Role**: Tank/Melee DPS
- **Strength**: 25, **Vitality**: 20
- **Professions**: Holy Knight (100), Champion (200)

### Paladin
- **Role**: Healing/Support
- **Strength**: 20, **Wisdom**: 15
- **Professions**: Holy Warrior (100), Divine Protector (200)

### Druid
- **Role**: Control/Support
- **Intelligence**: 18, **Wisdom**: 20
- **Professions**: Nature Guardian (100), Primal Druid (200)

### Sorcerer
- **Role**: Ranged DPS
- **Intelligence**: 25, **Wisdom**: 18
- **Professions**: Archmage (100), Spellmaster (200)

### Ranger
- **Role**: Physical DPS
- **Dexterity**: 25, **Strength**: 18
- **Professions**: Sharpshooter (100), Beastmaster (200)

### Necromancer
- **Role**: Dark Magic
- **Intelligence**: 20, **Wisdom**: 15
- **Professions**: Death Knight (100), Plague Lord (200)

## Stat System

- **Health (HP)**: Current/max HP pool
- **Mana**: Magic resource
- **Stamina**: Physical resource
- **Strength (STR)**: Physical damage (+1% per point)
- **Dexterity (DEX)**: Accuracy, dodge, crit (5% crit per point)
- **Vitality (VIT)**: HP pool (+5 HP per point)
- **Intelligence (INT)**: Spell damage (+1% per point)
- **Wisdom (WIS)**: Mana pool, healing (+1 mana per point)
- **Armor**: Physical reduction (reduces incoming damage)
- **Magic Resistance**: Magic reduction

## Aura System

Each 20 levels grants an aura with visual effects and stat bonuses:

- **Level 20**: Aura of Beginning (Gold, +2 Vitality)
- **Level 40**: Aura of Ascension (Orange)
- **Level 60**: Aura of Thunder (Blue)
- **Level 80**: Aura of Flame (Red)
- **Level 100**: Aura of Mastery (Purple)
- **Level 120**: Aura of Radiance (Pink)
- **Level 140**: Aura of Shadow (Gray)
- **Level 160**: Aura of Twilight (Dark)
- **Level 180**: Aura of Eternity (Gold)
- **Level 200**: Aura of Divinity (Pink)

## Spell Examples

### Damage Spells
- **Slash**: Melee attack (1 mana, 1s cooldown)
- **Fireball**: AoE fire damage (25 mana, 3s cooldown)
- **Frostbolt**: Freeze enemies (20 mana, 2.5s cooldown)

### Healing
- **Light Heal**: Restore health (20 mana, 2s cooldown)

### Buffs
- **Bless**: Increase armor (30 mana, 4s cooldown)

### Profession Spells (100+)
- **Meteor Storm**: Massive AoE (100 mana, 10s cooldown)
- **Divine Shield**: Invulnerability (80 mana, 15s cooldown)

## Architecture

The game uses 7 specialized engines:

1. **WorldEngine**: Map management, spatial indexing, entity placement
2. **CombatEngine**: Damage calculation, status effects, cooldowns
3. **SpellEngine**: Spell database, mana system, visual effects
4. **EquipmentEngine**: Item management, stat aggregation
5. **PlayerEngine**: Leveling, auras, progression
6. **RenderingEngine**: Canvas graphics, particles, camera
7. **GameCore**: Game loop, orchestration, state management

See [ARCHITECTURE.md](ARCHITECTURE.md) for detailed technical documentation.

## Performance

- **60 FPS target**: Delta-time based updates
- **Spatial Chunking**: O(1) entity queries
- **Particle Pooling**: Efficient effect rendering
- **Camera Culling**: Only render visible tiles
- **Performance Monitoring**: Built-in FPS counter

## Controls

- **Arrow Keys / WASD**: Move character
- **Click**: Target spells
- **1-9**: Quick spell cast (future)
- **I**: Inventory (future)
- **C**: Character sheet (future)

## Future Features

- Quest system with NPCs
- Guild system
- PvP arenas
- Instanced dungeons
- Crafting system
- Trading system
- Housing
- Mounts
- Fishing/Gathering

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit with descriptive messages
5. Push and create a pull request

## License

© 2026 Tibis MMORPG. All rights reserved.

## Credits

Inspired by Tibia and other classic MMORPGs.
Built with TypeScript, Vite, and Canvas API.
