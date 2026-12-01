# Tibis MMORPG 2D - Skill Progression System (Tibia-Style)

Complete guide to the dynamic skill progression system based on Tibia mechanics.

## Overview

The skill system mimics Tibia's design where skills improve through use. Each action grants experience, and when experience reaches a threshold, the skill levels up with a chance-based system.

## Skills Available

### 1. **Melee Combat** (Luta Corpo a Corpo)
- Increases when attacking with swords, axes, clubs
- Base level: 10
- Max level: 300

### 2. **Distance Combat** (Distância)
- Increases when attacking with bows, crossbows
- Base level: 10
- Max level: 300

### 3. **Magic Level** (Nível Mágico)
- Increases when casting spells
- Base level: 10
- Max level: 300

### 4. **Defense** (Defesa)
- Increases when receiving damage
- Base level: 10
- Max level: 300

### 5. **Shielding** (Escudaria)
- Increases when blocking damage with shield
- Base level: 10
- Max level: 300

---

## Class-Specific Multipliers

Each class has different gain rates for each skill:

### Sorcerer (Mago)
```
Melee Combat:    0.2x (Muito lento)
Distance Combat: 0.2x (Muito lento)
Magic Level:     3.0x (Muito rápido) ⭐
Defense:         0.3x (Muito lento)
Shielding:       0.1x (Não usa escudo)

Especialista em Magic!
```

### Druid (Druida)
```
Melee Combat:    0.4x
Distance Combat: 0.4x
Magic Level:     2.5x (Rápido) ⭐
Defense:         1.0x (Normal)
Shielding:       0.3x

Equilibrado Magic + Defense
```

### Necromancer (Necromante)
```
Melee Combat:    0.3x
Distance Combat: 0.3x
Magic Level:     3.0x (Muito rápido) ⭐
Defense:         0.5x
Shielding:       0.2x

Dark Magic specialist
```

### Knight (Guerreiro)
```
Melee Combat:    3.0x (Muito rápido) ⭐
Distance Combat: 0.3x
Magic Level:     0.1x (Quase não sobe)
Defense:         2.5x (Muito rápido) ⭐
Shielding:       2.0x (Muito rápido) ⭐

Master of melee and defense!
```

### Ranger (Ninja/Arqueiro)
```
Melee Combat:    1.5x (Rápido)
Distance Combat: 3.0x (Muito rápido) ⭐
Magic Level:     0.1x (Quase não sobe)
Defense:         1.0x (Normal)
Shielding:       0.0x (NÃO USA ESCUDO) ❌

Distance specialist!
```

### Paladin (Paladino)
```
Melee Combat:    1.5x (Rápido)
Distance Combat: 2.0x (Rápido) ⭐
Magic Level:     1.0x (Normal)
Defense:         1.5x (Rápido)
Shielding:       1.5x (Rápido) ⭐

Balanced warrior
```

---

## Experience Gain Formula

```
baseExperience = actionAmount / 10
levelDifference = monsterLevel - skillLevel

If levelDifference < -50:
  → NO EXPERIENCE (inimigo muito fraco)

If levelDifference < -10:
  → 50% + extra 1% per level
  → Incentiva combater inimigos apropriados

If levelDifference > 10:
  → Até 2x bônus por dificuldade
  → Mas mais difícil ganhar

finalExperience = baseExperience * classMultiplier * levelMultiplier
```

---

## Skill Level Progression

### Experience Required

```
Level 10:  1,000 XP
Level 11:  1,100 XP
Level 12:  1,210 XP
...
Level 50:  ~137,000 XP
Level 100: ~20,000,000 XP
Level 200: Bilhões de XP!

Cada nível fica ~10% mais difícil (exponencial)
```

### Gain Chance

```
Chance % = (Current XP / XP to Next Level) * 100

Exemplo:
├─ 20% de XP = 20% de chance de ganho
├─ 50% de XP = 50% de chance de ganho
└─ 100% de XP = 100% de chance de ganho (sobe garantido)

Cada ação tem uma nova chance baseada no progresso!
```

---

## Combat Integration

### Melee Gain Example

```typescript
// Guerreiro atacando goblin (nível 5) com espada
const player = { level: 10, class: KNIGHT };
const monster = { level: 5 };
const damage = 15;

// Cálculo
baseExp = 15 / 10 = 1.5
levelDiff = 5 - 10 = -5 (inimigo mais fácil)
multiplier = 0.5 + (-5 + 50) * 0.01 = 0.95
classMultiplier = 3.0 (Knight especial em melee)

finalExp = 1.5 * 0.95 * 3.0 = 4.275 → 4 XP

// Guerreiro ganha 4 XP em Melee Combat
// Se chance de ganho ≥ valor aleatório → Level Up!
```

### Magic Gain Example

```typescript
// Mago castando Fireball (custa 25 mana)
const player = { level: 10, class: SORCERER };
const monster = { level: 5 };
const manaCost = 25;

// Cálculo
baseExp = 25 / 10 = 2.5
levelDiff = 5 - 10 = -5
multiplier = 0.95
classMultiplier = 3.0 (Sorcerer especialista)

finalExp = 2.5 * 0.95 * 3.0 = 7.125 → 7 XP

// Mago ganha 7 XP em Magic Level
// Muito mais do que guerreiro ganharia!
```

### Defense Gain Example

```typescript
// Guerreiro recebendo 20 dano de goblin
const player = { level: 10, class: KNIGHT };
const monster = { level: 5 };
const damageReceived = 20;
const hasShield = true;

// Defense
defenseExp = 20 / 10 = 2 * 2.5 = 5 XP
// Guerreiro ganha em Defense

// Shielding (porque tem escudo)
shieldingExp = 20 / 15 = 1.33 * 2.0 = 2.66 → 2 XP
// Guerreiro ganha em Shielding também!
```

---

## Real-World Progression Comparison

### Sorcerer vs Knight fighting same Goblin

**Sorcerer Strategy**: Cast magic spells
```
Cast Fireball (25 mana):
└─ Ganha ~7 XP em Magic Level
└─ Ganha ~0.6 XP em Melee (praticamente nada)

20 Fireballs:
├─ Magic Level: +140 XP
└─ Melee Combat: +12 XP

RESULTADO: Especialista em Magic, péssimo em melee
```

**Knight Strategy**: Melee + Shield
```
Attack (15 damage):
├─ Ganha ~4 XP em Melee Combat
├─ Ganha ~2 XP em Defense (recebe 10 dano)
└─ Ganha ~1 XP em Shielding (escudo bloqueia)

20 Attacks:
├─ Melee Combat: +80 XP
├─ Defense: +40 XP
└─ Shielding: +20 XP

RESULTADO: Guerreiro versátil e balanceado!
```

---

## Skill Bonuses

Each skill level provides combat bonuses:

### Melee Combat Bonus
```
Damage Multiplier = 1 + (skillLevel - 10) * 0.01

Level 10:  1.0x damage
Level 20:  1.1x damage (10% bônus)
Level 50:  1.4x damage (40% bônus)
Level 100: 1.9x damage (90% bônus)
Level 200: 2.9x damage (190% bônus)
```

### Defense Bonus
```
Defense Multiplier = 1 + (skillLevel - 10) * 0.015

Level 10:  1.0x defense
Level 20:  1.15x defense
Level 50:  1.6x defense
Level 100: 2.35x defense
Level 200: 3.85x defense
```

### Magic Level Bonus
```
Spell Damage = 1 + (magicLevel - 10) * 0.02

Level 10:  1.0x spell damage
Level 20:  1.2x spell damage
Level 50:  1.8x spell damage
Level 100: 2.8x spell damage
Level 200: 4.8x spell damage
```

### Distance Combat Bonus
```
Distance Damage = 1 + (skillLevel - 10) * 0.012

Level 10:  1.0x damage
Level 20:  1.12x damage
Level 50:  1.48x damage
Level 100: 2.08x damage
Level 200: 3.28x damage
```

### Shielding Bonus
```
Damage Reduction = 1 - (skillLevel - 10) * 0.015

Level 10:  1.0x damage (0% reduction)
Level 20:  0.85x damage (15% reduction)
Level 50:  0.4x damage (60% reduction)
Level 100: -1.35x damage (135% reduction - immune!)
Level 200: -2.85x damage (fully protected)

(Capped at reasonable values in practice)
```

---

## Implementation Example

```typescript
import { SkillProgressionSystem } from './src/systems/SkillProgressionSystem';
import { CombatEngine } from './src/engines/CombatEngine';

const skillSystem = new SkillProgressionSystem();
const combatEngine = new CombatEngine();

// Initialize player skills
skillSystem.createPlayerSkills(player.id, player.class);

// During combat
function handlePlayerAttack(player, target, weapon) {
  const damage = calculateDamage(player, target, weapon);
  
  // Apply damage
  combatEngine.applyDamage(target, damage);
  
  // Gain melee skill
  if (weapon.type === 'melee') {
    skillSystem.gainMeleeExperience(
      player.id,
      player.class,
      target.level,
      damage
    );
  } else if (weapon.type === 'distance') {
    skillSystem.gainDistanceExperience(
      player.id,
      player.class,
      target.level,
      damage
    );
  }
}

function handlePlayerCastSpell(player, target, spell) {
  // Apply spell
  const damage = combatEngine.calculateDamage(player, target, spell);
  combatEngine.applyDamage(target, damage);
  
  // Gain magic skill
  skillSystem.gainMagicExperience(
    player.id,
    player.class,
    target.level,
    spell.manaCost
  );
}

function handleDamageReceived(player, damageAmount, hasShield) {
  // Apply damage reduction based on defense
  const defenseBonus = skillSystem.getDefenseBonus(player.id);
  const actualDamage = damageAmount / defenseBonus;
  
  // Gain defense skill
  skillSystem.gainDefenseExperience(
    player.id,
    player.class,
    attacker.level,
    damageAmount,
    hasShield
  );
}

// Apply skill bonuses to combat
function applySkillBonuses(player, baseDamage, skillType) {
  if (skillType === 'melee') {
    return baseDamage * skillSystem.getDamageBonus(player.id);
  } else if (skillType === 'distance') {
    return baseDamage * skillSystem.getDistanceDamageBonus(player.id);
  } else if (skillType === 'magic') {
    return baseDamage * skillSystem.getSpellDamageBonus(player.id);
  }
  return baseDamage;
}
```

---

## UI Display

### Skills Screen

```
╔════════════════════════════════════════╗
║          SKILL PROGRESSION             ║
╠════════════════════════════════════════╣
║ Melee Combat:      Level 42            ║
║ ████████░░░░░░░░░░░░░  45% (18% chance)║
║ Total gains: 127                        ║
║                                        ║
║ Distance Combat:   Level 10            ║
║ ░░░░░░░░░░░░░░░░░░░░░   2% (2% chance)║
║ Total gains: 0                          ║
║                                        ║
║ Magic Level:       Level 8              ║
║ ░░░░░░░░░░░░░░░░░░░░░   1% (1% chance)║
║ Total gains: 0                          ║
║                                        ║
║ Defense:           Level 38             ║
║ ██████░░░░░░░░░░░░░░░  32% (12% chance)║
║ Total gains: 98                         ║
║                                        ║
║ Shielding:         Level 35             ║
║ █████░░░░░░░░░░░░░░░░  28% (10% chance)║
║ Total gains: 85                         ║
╚════════════════════════════════════════╝
```

---

## Progression Timeline

### New Knight (Level 1)
```
Day 1-5:   Fighting slimes/rats
├─ Melee Combat: 10→15
├─ Defense: 10→12
└─ Shielding: 10→11

Week 1:    Fighting goblins
├─ Melee Combat: 15→25
├─ Defense: 12→18
└─ Shielding: 11→15

Week 2:    Fighting stronger monsters
├─ Melee Combat: 25→35
├─ Defense: 18→28
└─ Shielding: 15→25

Month 1:   Skilled fighter
├─ Melee Combat: ~50
├─ Defense: ~45
└─ Shielding: ~40
```

### New Sorcerer (Level 1)
```
Day 1-5:   Learning spells, weak magic
├─ Magic Level: 10→16
├─ Distance Combat: 10→10 (não usa)
└─ Melee Combat: 10→10 (evita)

Week 1:    Spamming Fireball
├─ Magic Level: 16→28
└─ Outros: praticamente sem mudança

Week 2:    Fighting with spells
├─ Magic Level: 28→42
└─ Outros: lentíssimo ganho

Month 1:   Powerful mage
├─ Magic Level: ~60
└─ Melee Combat: ~12 (praticamente nunca usa)
```

---

## Soft-Capping & Diminishing Returns

```
O sistema naturalmente cria "soft caps":

- Muito fácil ganhar nos primeiros 50 níveis
- Muito difícil chegar a 100+
- Praticamente impossível alcançar 200+

Incentiva:
├─ Progressão consistente no começo
├─ Buscar novos desafios
├─ Especialização de classe
└─ Gameplay variado (não camp um inimigo)
```

---

## Comparison with Tibia

This system faithfully replicates Tibia's skill mechanics:

✅ Skill levels 10-300  
✅ Experience-based progression  
✅ Chance-based level up  
✅ Class-specific multipliers  
✅ No gain against trivial enemies  
✅ Bonus vs difficulty  
✅ Combat bonuses scale with skill  
✅ Different skills for different actions  

Perfect for creating immersive character progression!
