# Tibis MMORPG 2D - Meteor System & Divine Items

Complete lore and mechanics guide for the Meteor Apocalypse System.

## 🌍 LORE: The Meteor Apocalypse

### The Crisis

The world of Tibis faces an unprecedented catastrophe: **five massive meteors** are falling from the sky, bringing devastation and transformation. These are not mere rocks—they are harbingers of change, carrying cosmic energies that mutate creatures and reshape the land itself.

### The Five Meteors

| Meteor | Level | Essence | Color | Description |
|--------|-------|---------|-------|-------------|
| **Golden Meteor** | 100 | Golden Essence | #FFD700 | Radiates warm light, early waves of corrupted creatures |
| **Crimson Meteor** | 200 | Crimson Essence | #FF6347 | Red hot destruction, increasingly aggressive beasts |
| **Void Meteor** | 300 | Void Essence | #9370DB | Purple darkness, monsters from alternate dimensions |
| **Celestial Meteor** | 400 | Celestial Essence | #00BFFF | Blue cosmic power, ancient beings awakened |
| **Doomsday Meteor** | 500 | Doomsday Essence | #FF1493 | Pink apocalyptic radiation, ultimate threat |

### Effects

**Genetic Mutations:**
- Monsters grow stronger and more aggressive
- Animals become hostile
- New creatures from past and future timelines emerge
- Reality itself warps around impact sites

---

## ☄️ METEOR MECHANICS

### Appearance

Each meteor manifests as:
```
A sharp, pointed stone spike
Lodged into the ground
Emanating intense radiation
Surrounded by an aura of its essence color

Visual Effect:
├─ Pulsating glow
├─ Particle radiation effect
├─ Reality distortion around it
└─ Visible from across the map
```

### Spawning System

**When a Meteor Falls:**
```
1. Random location on map
2. Instant terrain change (crater)
3. All creatures in area die
4. All players in area die
5. 10 initial mobs spawn nearby
6. Meteor becomes raid target
```

**Respawn:**
```
└─ 30 minutes after destruction
└─ New random location
└─ Resets health and all mechanics
└─ New wave of destruction at spawn
```

---

## 🎯 METEOR PHASES

### Health-Based Progression

Each meteor goes through 10 phases, spawning harder mobs as health decreases:

#### Level 100 Meteor (Golden)
```
Health 100%-90%:   10x Level 10 mobs (easy wave)
Health 90%-80%:    10x Level 20 mobs (warming up)
Health 80%-70%:    10x Level 30 mobs
Health 70%-60%:    10x Level 40 mobs
Health 60%-50%:    10x Level 50 mobs (mid-point)
Health 50%-40%:    10x Level 60 mobs
Health 40%-30%:    10x Level 70 mobs
Health 30%-20%:    10x Level 80 mobs
Health 20%-10%:    10x Level 90 mobs
Health 10%-0%:     15x Level 100 mobs (final stand!)
```

#### Level 200 Meteor (Crimson)
```
Health 100%-90%:   10x Level 50 mobs
Health 90%-80%:    10x Level 70 mobs
Health 80%-70%:    10x Level 90 mobs
...
Health 20%-10%:    15x Level 200 mobs
Health 10%-0%:     15x Level 200 mobs
```

Similar progression for all meteors, scaling with difficulty.

### Wave Mechanics

```
├─ Waves spawn automatically
├─ No timer between waves
├─ Mobs spawn when HP threshold crossed
├─ Each wave harder than last
├─ Players must adapt strategy
└─ Final waves are extremely challenging
```

---

## 👹 MOB MECHANICS

### Protection & Binding

```
Mobs spawn to defend the meteor
├─ Attack players who damage meteor
├─ Stay within 10 tiles of meteor
├─ If pushed >10 tiles away → TELEPORT back
└─ Protects the meteor from kiting strategies

Mechanic prevents:
├─ Luring mobs away
├─ Splitting forces
└─ Safe damage from distance
```

### Meteor Abilities

#### Healing Aura (10% chance each second)
```
Effect:
├─ Heal all nearby mobs 5% of their max HP
├─ AoE around meteor (20 tile radius)
├─ All damaged mobs affected
└─ Extends fight duration

Counter:
├─ Focus damage quickly
├─ Don't let fights drag on
└─ Coordinate to burst damage
```

#### Fury Buff (5% chance each second)
```
Effect:
├─ All nearby mobs gain Fury status
├─ +50% attack speed
├─ +30% damage dealt
├─ Duration: 15 seconds
└─ Can stack up to 3 times

Counter:
├─ Increase defense
├─ Avoid melee if possible
├─ Use shields/defensive spells
└─ Heal through the damage
```

---

## 🎁 DIVINE ITEMS SYSTEM

### What Are Divine Items?

**Divine** is the highest rarity tier in the game:

```
Rarity Tiers (ascending):
1. Common
2. Uncommon
3. Rare       ← Drops from regular monsters
4. Epic       ← Drops from regular monsters
5. Legendary  ← Drops from regular monsters
6. DIVINE ✨  ← ONLY from meteors
```

**Divine items are:**
- The best in the game
- Only obtainable from meteors
- Stat-capped by meteor level
- Extremely rare drops
- Highly sought after by players

### Drop System

#### Damage Contribution

```
Drop Chance Formula:
└─ damagePercentage × 50% = drop chance

Example:
├─ Player deals 25% of total damage
├─ Drop chance: 25% × 50% = 12.5%
├─ Player deals 100% of total damage
├─ Drop chance: 100% × 50% = 50%
└─ Player deals 2% of total damage
   └─ Drop chance: 2% × 50% = 1%

Incentive: More damage = more drops
```

#### Multiple Contributors

```
Each contributing player has independent roll:
├─ Player 1: 15% drop chance
├─ Player 2: 8% drop chance
├─ Player 3: 5% drop chance
└─ All three can get different items

Rewards teamwork!
```

### Level Scaling

Meteor level determines item level:

```
Meteor Level 100:
└─ Drops items level 1-100 only

Meteor Level 200:
└─ Drops items level 100-200 only

Meteor Level 300:
└─ Drops items level 200-300 only

Meteor Level 400:
└─ Drops items level 300-400 only

Meteor Level 500:
└─ Drops items level 400-500 only

Higher meteor = stronger items!
```

### Divine Item Stats

Each Divine item has exceptional stats:

```
Example: Divine Helmet of Golden Essence (from Level 100 Meteor)

Stats:
├─ Health: +200
├─ Mana: +160
├─ Strength: +120
├─ Intelligence: +120
├─ Defense: +100
└─ Special ability: 1% chance to reflect damage

Formula: base = level × 2
├─ Health: level × 2 = 200
├─ Mana: level × 1.6 = 160
├─ STR/INT: level × 1.2 = 120
└─ Defense: level × 1 = 100
```

---

## 📦 LOOT MECHANICS

### Drop Visibility

**When a mob or meteor is killed:**
```
Item appears on ground with owner name:
├─ "Golden Helmet [Player_Name]" for 30 seconds
└─ Visible only to owner

After 30 seconds:
├─ Name disappears
├─ Item becomes public
├─ Anyone can pick it up for 30 more seconds

After 60 seconds:
└─ Item disappears permanently
```

### Pickup System

```
Owner window (0-30s):
├─ Only original owner can collect
├─ Automatic loot priority
└─ Click to pick up

Public window (30-60s):
├─ Anyone can collect
├─ First to click gets it
└─ No corpses - just items on ground

Expired (60s+):
└─ Item gone forever
```

### Rarity Drop Chances

```
From Regular Monsters:
├─ Common: 30%
├─ Uncommon: 25%
├─ Rare: 20%
├─ Epic: 15%
└─ Legendary: 10%

From Meteors:
├─ Divine: varies by damage (1-50%)
├─ Legendary: 40%
├─ Epic: 30%
├─ Rare: 20%
└─ Uncommon: 10%
```

---

## 🏆 PROGRESSION & STRATEGY

### Early Game (Fighting Level 100 Meteor)

```
1. Gather group
   ├─ At least 10-20 players recommended
   ├─ Mix of damage dealers and tanks
   └─ Healers essential

2. Survive early waves
   ├─ Mobs 10-50 aren't too hard
   ├─ Focus damage on meteor
   └─ Don't waste time killing mobs

3. Adapt to waves
   ├─ Mobs 60-80 require coordination
   ├─ Mobs 80-100 are very dangerous
   └─ Final wave (15x L100) requires unity

4. Collect divine drops
   ├─ Each player has 1-2 items
   ├─ Coordinate distribution
   └─ Celebrate victory
```

### Mid Game (Fighting Level 200 Meteor)

```
Requires:
├─ Experienced players
├─ Proper gear (some divine)
├─ Excellent coordination
├─ Specialized roles
└─ 30-50 organized players

Strategy:
├─ Meteor tanks absorb damage
├─ DPS focus on meteor
├─ Healers rotate
└─ Mobs are secondary
```

### End Game (Fighting Level 500 Meteor)

```
Requires:
├─ Elite players only
├─ Full divine equipment
├─ Perfect coordination
├─ Guild cooperation
├─ Extreme challenge

Final waves:
├─ 50x Level 500 mobs
├─ All-out warfare
├─ Epic final battle
└─ Legendary rewards
```

---

## 🎮 GAMEPLAY LOOP

### Daily Meteor Cycle

```
1. Check World Map
   └─ Meteor locations visible

2. Gather Guild/Friends
   └─ Based on meteor level

3. Prepare Equipment
   ├─ Best gear available
   ├─ Stock potions
   └─ Coordinate roles

4. Travel to Meteor
   └─ Coordinate meeting point

5. Epic Battle
   ├─ 15-120 minute fight
   ├─ Intense coordination
   ├─ Progressive difficulty
   └─ Death is possible

6. Collect Loot
   ├─ Divine items!
   ├─ Legendary items
   ├─ Rare items
   └─ Equipment upgrades

7. Respawn in 30 minutes
   └─ New location
   └─ Cycle continues
```

---

## 📊 BALANCE MECHANICS

### Damage Scaling

```
More players → More meteors spawn
├─ 10 players: 1 meteor per 30 min
├─ 50 players: 2 meteors per 30 min
├─ 100+ players: Multiple meteors
└─ Prevents server hogging

Resource Balance:
├─ Divine items are precious
├─ Not everyone gets one
├─ Encourages cooperation
└─ Rewards large guilds
```

### Difficulty Progression

```
Level 100 → Level 200 → Level 300 → Level 400 → Level 500
├─ Each doubling in difficulty
├─ Items scale with progression
├─ Elite content for experts
└─ Clear progression path
```

---

## 🌟 SPECIAL EVENTS

### Meteor Storm

```
Rare event: Multiple meteors spawn simultaneously
├─ 5-10 meteors across the map
├─ Chaos and opportunity
├─ Epic guild wars for supremacy
└─ Massive loot available

Triggers:
└─ Random every 7-14 days
```

### Meteor Chain

```
If 3+ meteors destroyed in 1 hour:
├─ Next meteor level increases by 1
├─ Mobs get stronger
├─ Rewards get better
└─ Difficulty escalates

Encourages continuous raiding!
```

---

## 💡 TIPS FOR RAIDERS

### Positioning
```
Spread out to avoid AoE
Tanks form perimeter
DPS stay mid-range
Healers stay safe behind
```

### Resource Management
```
├─ Don't use ultimates early
├─ Manage mana/stamina
├─ Rotate defensive cooldowns
└─ Save revives for critical moments
```

### Coordination
```
├─ Call out dangerous mobs
├─ Coordinate healing
├─ Focus damage on priority targets
└─ Communicate with voice chat
```

### Loot Strategy
```
├─ Establish priority system
├─ Strongest gear → Strongest players
├─ Build up weaker members
└─ Share wealth for guild strength
```

---

## 🎯 FUTURE EXPANSIONS

- **Meteor Alliances**: Guilds compete for meteor supremacy
- **Essence Crafting**: Combine meteor essences into unique items
- **Meteor Dungeons**: Instances inside meteors
- **World Changes**: Permanent map alterations from impacts
- **Player Cities**: Settlements built around meteor impact sites
