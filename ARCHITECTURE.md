# Tibis MMORPG 2D - Architecture Documentation

## Overview

Tibis is a complex, feature-rich 2D MMORPG inspired by Tibia, featuring a vast open world, multiple dungeons, 6 character classes, complex spell systems, equipment progression, and a sophisticated rendering engine.

## Core Engines

### 1. **WorldEngine** (`src/engines/WorldEngine.ts`)

Manages the game world structure, terrain generation, spatial indexing, and entity placement.

**Key Features:**
- Procedural terrain generation (grass, water, stone, sand, snow, lava)
- Spatial chunking system for optimized entity queries
- Tile-based world system (32x32 tile chunks)
- Support for multiple interconnected maps
- Portal system for fast travel between maps
- Efficient entity location queries using spatial hashing

**Key Methods:**
- `createMap()` - Create new game world
- `getTile()` - Get tile at position
- `placeEntity()` - Add entity to world
- `moveEntity()` - Move entity safely
- `getNearbyEntities()` - Spatial query for nearby entities

### 2. **CombatEngine** (`src/engines/CombatEngine.ts`)

Handles combat calculations, damage formulas, spell effects, and status effects.

**Key Features:**
- Dynamic damage calculation with attacker buffs and defender resistances
- Critical strike system (5-50% chance based on DEX)
- Dodge/evasion system (10-30% chance based on DEX)
- Status effect management (durations, stacking)
- Cooldown system for abilities
- Combat logging for debugging

**Damage Calculation:**
- Base damage modified by attacker's INT + WIS
- Defender reduces damage with armor and magic resistance
- 1.5x multiplier for critical hits
- Minimum 1 damage threshold

**Key Methods:**
- `calculateDamage()` - Full damage calculation
- `applyDamage()` - Apply damage to entity
- `applyHealing()` - Heal entity
- `applyStatusEffect()` - Add status to entity
- `canCastSpell()` - Check cooldown
- `updateStatusEffects()` - Advance time for all effects

### 3. **SpellEngine** (`src/engines/SpellEngine.ts`)

Manages spells, spell learning, spell effects, and mana regeneration.

**Key Features:**
- Spell database with 20+ unique spells
- Class-specific spell trees
- Profession upgrade spells (level 100+)
- Range validation for spell casting
- Mana cost system with regeneration
- Visual effect generation

**Spell Categories:**
- **Damage**: Direct damage to targets
- **Heal**: Restore health to allies
- **Buff**: Increase stats temporarily
- **Debuff**: Reduce enemy stats
- **Crowd Control**: Stun/freeze/root enemies

**Key Methods:**
- `createSpell()` - Add spell to database
- `getClassSpells()` - Get learnable spells for class/level
- `getProfessionSpells()` - Get profession-specific spells (100+)
- `calculateSpellDamage()` - Compute spell damage
- `consumeMana()` - Deduct mana for cast

### 4. **EquipmentEngine** (`src/engines/EquipmentEngine.ts`)

Manages equipment, item stats, and stat calculation.

**Key Features:**
- 8 equipment slots (head, chest, legs, feet, hands, back, mainhand, offhand)
- Equipment rarity system (common, uncommon, rare, epic, legendary)
- Level-based equipment progression (every 10 levels)
- Class-specific equipment trees
- Stat aggregation from all equipped items
- Armor reduction and magic resistance calculations

**Equipment Slots:**
- Mainhand: Weapons and staves
- Offhand: Shields and secondary weapons
- Head: Helmets
- Chest: Body armor
- Legs: Leg armor
- Feet: Boots
- Hands: Gloves
- Back: Capes and robes

**Key Methods:**
- `createEquipment()` - Add equipment to database
- `equip()` - Equip item to slot
- `unequip()` - Remove equipment
- `calculateTotalStats()` - Aggregate all stats
- `getEquipmentForClass()` - Get available gear for class/level

### 5. **PlayerEngine** (`src/engines/PlayerEngine.ts`)

Handles player leveling, auras, attribute progression, and profession upgrades.

**Key Features:**
- Experience-based leveling system
- 10 aura levels (20, 40, 60, 80, 100, 120, 140, 160, 180, 200)
- Each aura grants unique visual effects and stat bonuses
- Level-up stat progression
- Profession upgrade system at level 100, 200
- Max health/mana calculations

**Aura System:**
- Level 20: Aura of Beginning (Gold, +2 Vitality)
- Level 40: Aura of Ascension (Orange, +2 STR, +2 VIT)
- Level 60: Aura of Thunder (Blue, +3 DEX, +2 STR)
- Level 80: Aura of Flame (Red, +3 INT, +2 STR, +2 VIT)
- Level 100: Aura of Mastery (Purple, +4 WIS, +3 INT, +5 Armor)
- Level 120: Aura of Radiance (Pink, +4 DEX, +3 VIT, +5 MR)
- Level 140: Aura of Shadow (Gray, +4 STR, +4 INT, +8 Armor)
- Level 160: Aura of Twilight (Dark, +5 WIS, +5 DEX, +8 MR)
- Level 180: Aura of Eternity (Gold, +6 INT, +6 WIS, +5 VIT, +10 Armor)
- Level 200: Aura of Divinity (Pink, +8 STR, +8 DEX, +8 INT, +8 WIS, +8 VIT, +15 Armor, +15 MR)

**Experience Formula:**
- Level N requires: N² × 100 + N × 100 experience

**Key Methods:**
- `gainExperience()` - Add experience, trigger level ups
- `getCurrentAura()` - Get active aura for level
- `getProfessionUpgradeAvailable()` - Check if level 100/200
- `applyProfessionUpgrade()` - Learn new spells

### 6. **RenderingEngine** (`src/rendering/RenderingEngine.ts`)

Canvas-based high-quality graphics rendering with particle effects.

**Key Features:**
- Terrain rendering with detail textures
- Entity rendering with health bars
- Particle effects system
- Aura rendering with glow effects
- Dynamic camera with zoom
- NPC and monster name plates
- Layer-based rendering (terrain → objects → entities → effects)

**Rendering Layers:**
1. Terrain base colors
2. Terrain details (grass patterns, water ripples, lava)
3. Tile borders
4. Tile objects (trees, rocks)
5. Entities (players, monsters)
6. Health bars
7. Names and labels
8. Particle effects
9. UI overlays

**Key Methods:**
- `renderMap()` - Render complete frame
- `renderEntity()` - Draw player or monster
- `emitParticles()` - Create particle effect
- `moveCamera()` - Update camera position
- `zoomCamera()` - Change zoom level

### 7. **GameCore** (`src/engines/GameCore.ts`)

Central game controller that orchestrates all engines.

**Key Features:**
- Game loop management (60 FPS)
- Delta time calculations
- State management
- Performance monitoring
- Input handling integration

**Game Loop Flow:**
1. Calculate delta time since last frame
2. Update game state
3. Update player movement
4. Update combat (handle killed monsters, exp)
5. Update camera follow
6. Render world
7. Render UI
8. Display FPS/metrics

**Key Methods:**
- `startGameLoop()` - Begin game loop
- `createPlayer()` - Spawn player
- `castSpell()` - Execute spell cast
- `movePlayer()` - Handle player movement
- `loadMap()` - Switch maps

## Character Classes

### 1. **Knight**
- Role: Tank/Melee DPS
- Base STR: 25, Base VIT: 20
- Armor Focus: Heavy plate armor
- Weapons: Swords, axes, maces
- Professions: Holy Knight (lvl 100), Champion (lvl 200)

### 2. **Paladin**
- Role: Hybrid (Healing + Offense)
- Base STR: 20, Base WIS: 15
- Armor Focus: Medium plate/leather
- Weapons: Swords, maces, wands
- Professions: Holy Warrior (lvl 100), Divine Protector (lvl 200)

### 3. **Druid**
- Role: Support/Control
- Base INT: 18, Base WIS: 20
- Armor Focus: Light leather
- Weapons: Staves, wands
- Professions: Nature Guardian (lvl 100), Primal Druid (lvl 200)

### 4. **Sorcerer**
- Role: Ranged DPS/CC
- Base INT: 25, Base WIS: 18
- Armor Focus: Robes (minimal)
- Weapons: Staves, wands
- Professions: Archmage (lvl 100), Spellmaster (lvl 200)

### 5. **Ranger**
- Role: Physical DPS/Mobility
- Base DEX: 25, Base STR: 18
- Armor Focus: Leather
- Weapons: Bows, daggers
- Professions: Sharpshooter (lvl 100), Beastmaster (lvl 200)

### 6. **Necromancer**
- Role: Dark Magic/Sustain
- Base INT: 20, Base WIS: 15
- Armor Focus: Dark robes
- Weapons: Staves, wands
- Professions: Death Knight (lvl 100), Plague Lord (lvl 200)

## Stat System

Each player has 10 core stats:

1. **Health (HP)** - Current/max HP pool
2. **Mana** - Magical resource for spells
3. **Stamina** - Resource for physical attacks
4. **Strength (STR)** - Physical damage multiplier (affects damage dealt)
5. **Dexterity (DEX)** - Accuracy, dodge, crit chance (5% per point crit, 2% per point dodge)
6. **Vitality (VIT)** - HP pool size (+5 HP per point)
7. **Intelligence (INT)** - Spell damage multiplier (+2 mana, +1% spell damage per point)
8. **Wisdom (WIS)** - Mana pool, healing effectiveness (+1 mana per point)
9. **Armor** - Physical damage reduction (50% reduction formula)
10. **Magic Resistance (MR)** - Magic damage reduction (33% reduction formula)

## Equipment Progression

Equipment scales with player level in 10-level tiers:

- Level 1-10: Common iron/wood gear
- Level 11-20: Uncommon steel gear
- Level 21-30: Rare enchanted gear
- Level 31-40: Rare upgraded gear
- Level 41-50: Epic gear
- Level 51-60: Epic advanced gear
- Level 61-70: Rare high-tier gear
- ...continuing to level 200

Each equipment rarity:
- **Common**: Basic stats, 10-15 stat points
- **Uncommon**: Better stats, 15-20 stat points
- **Rare**: Good stats, 20-25 stat points
- **Epic**: Excellent stats, 25-30 stat points
- **Legendary**: Exceptional stats, 30+ stat points + special abilities

## Spell System

**Spell Attributes:**
- Mana Cost: Resource cost to cast
- Cooldown: Time between casts (seconds)
- Range: Maximum distance (tiles)
- Cast Time: Time to complete cast (seconds)
- Effect Value: Damage/healing amount or debuff strength
- Area: AoE radius in tiles
- Status Effects: Applied conditions

**Spell Categories:**
1. **Damage Spells**: Direct damage with optional AoE
2. **Healing Spells**: Restore health with range
3. **Buff Spells**: Increase stats temporarily
4. **Debuff Spells**: Reduce enemy stats
5. **Control Spells**: Stun/slow/root enemies

**Visual Effects:**
- Particle systems with custom colors
- Duration-based effect display
- Scale variation for impact

## Data Structure

### JSON-Based Configuration

All game data can be serialized to JSON:

```json
{
  "spell": {
    "id": "fireball",
    "name": "Fireball",
    "manaCost": 25,
    "cooldown": 3,
    "range": 20,
    "effect": {
      "type": "damage",
      "value": 35,
      "area": 3
    }
  }
}
```

## Performance Optimization

1. **Spatial Indexing**: Chunk-based entity queries (O(1) instead of O(n))
2. **Particle Pooling**: Reuse particle objects
3. **Camera Culling**: Only render visible tiles
4. **Lazy Loading**: Load maps on demand
5. **DeltaTime**: Frame-independent physics

## File Structure

```
src/
├── engines/
│   ├── WorldEngine.ts
│   ├── CombatEngine.ts
│   ├── SpellEngine.ts
│   ├── EquipmentEngine.ts
│   ├── PlayerEngine.ts
│   └── GameCore.ts
├── rendering/
│   └── RenderingEngine.ts
├── data/
│   └── ClassDefinitions.ts
├── systems/
│   └── (future quest/achievement systems)
├── ui/
│   └── (future UI components)
├── utils/
│   └── (helper functions)
└── types/
    └── index.ts
```

## Extension Points

Future features easily integrate:

- **Quest System**: Quest data + progress tracking
- **Guilds**: Guild management + benefits
- **PvP**: Player vs Player combat arenas
- **Instances**: Instanced dungeons for groups
- **NPC Trading**: Merchant systems
- **Crafting**: Item creation and upgrades
- **Fishing/Gathering**: Resource collection mini-games
- **Mount System**: Rideable creatures
- **Housing**: Player-owned properties
