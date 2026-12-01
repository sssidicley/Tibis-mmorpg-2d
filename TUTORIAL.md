# Tibis MMORPG 2D - Developer Tutorial

A comprehensive guide to using the Tibis engine systems.

## Quick Start

### Initialize the Game

```typescript
import { GameCore } from './src/engines/GameCore';
import { PlayerClass, Gender } from './src/types';

const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const game = new GameCore(canvas);

// Initialize all systems
game.initialize();

// Create a player
const player = game.createPlayer('MyCharacter', PlayerClass.KNIGHT, Gender.MALE);

// Load the first map
game.loadMap('island-1');

// Start the game loop
game.startGameLoop();
```

## World Engine

### Creating and Managing Maps

```typescript
const { world } = game.getEngines();

// Create a new map
const myMap = world.createMap('dungeon-1', 'Dark Dungeon', 200, 200);

// Get a tile
const tile = world.getTile('dungeon-1', 50, 50);
console.log(tile.terrain); // "grass", "water", etc.

// Check if a tile is walkable
const canWalk = world.getWalkableTile('dungeon-1', 50, 50);

// Place an entity
world.placeEntity('dungeon-1', {
  id: player.id,
  position: { x: 100, y: 100 },
  type: 'player',
  data: player
});

// Move entity
world.moveEntity('dungeon-1', player.id, { x: 101, y: 100 });

// Get nearby entities
const nearbyEntities = world.getNearbyEntities('dungeon-1', player.position, 15);
for (const entity of nearbyEntities) {
  console.log(entity.data.name);
}
```

## Combat System

### Casting Spells

```typescript
const { combat, spells } = game.getEngines();

// Get a spell
const spell = spells.getSpell('fireball');

// Check if spell can be cast
if (combat.canCastSpell(player.id, spell)) {
  // Calculate damage
  const monster = /* some monster */;
  const damage = combat.calculateDamage(player, monster, spell);

  if (!damage.isDodged) {
    console.log(`Hit for ${damage.finalDamage} damage!`);
    if (damage.isCritical) {
      console.log('CRITICAL HIT!');
    }

    combat.applyDamage(monster, damage.finalDamage);
    combat.setCooldown(player.id, spell);
  } else {
    console.log('Attack dodged!');
  }

  // Apply status effect if spell has one
  if (spell.effect.statusEffect) {
    combat.applyStatusEffect(monster.id, spell.effect.statusEffect);
  }
}
```

### Status Effects

```typescript
// Apply a status effect
combat.applyStatusEffect(monster.id, {
  type: 'stun',
  duration: 5,
  value: 1
});

// Get active effects
const effects = combat.getStatusEffects(monster.id);
for (const effect of effects) {
  console.log(`${effect.type} for ${effect.duration}s`);
}

// Remove a status effect
combat.removeStatusEffect(monster.id, 'stun');

// Update effects over time (called each frame)
combat.updateStatusEffects(deltaTime);
```

## Spell System

### Learning and Using Spells

```typescript
const { spells } = game.getEngines();

// Get available spells for class and level
const availableSpells = spells.getClassSpells(PlayerClass.SORCERER, player.level);
for (const spell of availableSpells) {
  player.spells.push(spell);
  console.log(`Learned: ${spell.name}`);
}

// Get profession spells (level 100+)
if (player.level >= 100) {
  const professionSpells = spells.getProfessionSpells(player.class, player.level);
  for (const spell of professionSpells) {
    console.log(`Profession spell available: ${spell.name}`);
  }
}

// Cast a spell
game.castSpell('fireball', { x: 150, y: 150 });

// Generate visual effect
const effect = spells.generateVisualEffect(spell, { x: 150, y: 150 });
console.log(`Particles: ${effect.particles}, Color: ${effect.color}`);

// Regenerate mana
spells.regenerateMana(player, 10);
console.log(`Mana: ${player.mana}`);
```

## Equipment System

### Equipping and Managing Items

```typescript
const { equipment } = game.getEngines();

// Get available equipment for class and level
const availableGear = equipment.getEquipmentForClass(player.class, player.level);

// Get specific slot equipment
const swords = equipment.getEquipmentBySlot(player.class, 'mainhand', player.level);

// Equip an item
const sword = swords[0];
if (equipment.canEquip(player, sword)) {
  equipment.equip(player, sword);
  console.log(`Equipped: ${sword.name}`);
}

// Unequip
const unequipped = equipment.unequip(player, 'mainhand');

// Calculate total stats from all equipped items
const totalStats = equipment.calculateTotalStats(player);
console.log(`Total HP: ${totalStats.health}`);
console.log(`Total Armor: ${totalStats.armor}`);
```

## Player Engine

### Leveling and Progression

```typescript
const { player: playerEngine } = game.getEngines();

// Gain experience and level up
const levelsGained = playerEngine.gainExperience(player, 1000);
if (levelsGained > 0) {
  console.log(`${levelsGained} levels gained!`);
  console.log(`Now level ${player.level}`);
}

// Check current aura
const aura = playerEngine.getCurrentAura(player.level);
if (aura) {
  console.log(`Active Aura: ${aura.name}`);
  console.log(`Color: ${aura.color}`);
  console.log(`Glow: ${aura.glowIntensity}`);
}

// Get all available auras
const allAuras = playerEngine.getAllAuras(player.class);
for (const aura of allAuras) {
  console.log(`Level ${aura.level}: ${aura.name}`);
}

// Check profession upgrade
if (playerEngine.getProfessionUpgradeAvailable(player.level)) {
  console.log('Profession upgrade available!');
  playerEngine.applyProfessionUpgrade(player, professionSpells);
}

// Calculate max health/mana
const maxHP = playerEngine.calculateMaxHealth(player);
const maxMana = playerEngine.calculateMaxMana(player);
```

## Monster System

### Spawning and Managing Monsters

```typescript
import { MonsterSystem } from './src/systems/MonsterSystem';

const monsterSystem = new MonsterSystem();

// Create a common monster
const goblin = monsterSystem.createCommonMonster('Goblin', 10, { x: 100, y: 100 });
game.spawnMonster('island-1', goblin);

// Create a rare monster
const dragon = monsterSystem.createRareMonster('Dragon', 50, { x: 200, y: 200 });

// Create a boss
const boss = monsterSystem.createBossMonster('Demon Lord', 100, { x: 500, y: 500 });

// Add loot
monsterSystem.addLoot(goblin.id, 'gold_coin', 100, { min: 10, max: 50 });
monsterSystem.addLoot(goblin.id, 'goblin_dagger', 25, { min: 1, max: 1 });

// Generate loot
const droppedLoot = monsterSystem.generateLoot(goblin);
for (const [itemId, quantity] of droppedLoot.entries()) {
  console.log(`${itemId} x${quantity}`);
}

// Get monster AI
const ai = monsterSystem.getMonsterAI(goblin.id);
console.log(`Current state: ${ai.getState()}`);

// Update AI each frame
monsterSystem.updateMonsterAI(deltaTime);
```

## NPC System

### Creating and Interacting with NPCs

```typescript
import { NPCSystem } from './src/systems/NPCSystem';

const npcSystem = new NPCSystem();

// Create a merchant
const merchant = npcSystem.createDefaultMerchant(
  'merchant-1',
  'The Trader',
  { x: 100, y: 100 }
);

// Create a trainer
const trainer = npcSystem.createDefaultTrainer(
  'trainer-1',
  'Master Knight',
  { x: 110, y: 110 },
  'Knight'
);

// Get nearby NPCs
const nearbyNPCs = npcSystem.getNearbyNPCs(player.position, 10);

// Start dialogue
const firstDialogue = npcSystem.startDialogue(player.id, merchant.id);
console.log(firstDialogue.text);
console.log(firstDialogue.options.map(o => o.text));

// Select dialogue option
const nextDialogue = npcSystem.selectDialogueOption(player.id, 0);
if (nextDialogue) {
  console.log(nextDialogue.text);
}
```

## Quest System

### Managing Player Quests

```typescript
import { QuestSystem } from './src/systems/QuestSystem';

const questSystem = new QuestSystem();

// Create a kill quest
const goblinQuest = questSystem.createDefaultKillQuest(
  'quest-kill-goblins',
  'Goblin',
  10,
  5
);

// Create a collect quest
const questSystem.createDefaultCollectQuest(
  'quest-collect-herbs',
  'Healing Herb',
  5,
  3,
  herbArmor // optional reward
);

// Start a quest
questSystem.startQuest(player.id, 'quest-kill-goblins');

// Update objective progress
questSystem.updateObjective(player.id, 'quest-kill-goblins', 0, 1);
questSystem.updateObjective(player.id, 'quest-kill-goblins', 0, 1);
// ... player kills 10 goblins

// Check active quests
const activeQuests = questSystem.getActiveQuests(player.id);

// Complete quest and get rewards
const reward = questSystem.completeQuest(player.id, 'quest-kill-goblins');
console.log(`Experience reward: ${reward?.experience}`);
console.log(`Gold reward: ${reward?.gold}`);

// Abandon a quest
questSystem.abandonQuest(player.id, 'quest-kill-goblins');
```

## Rendering

### Drawing and Camera Control

```typescript
const { rendering } = game.getEngines();
const currentMap = game.getGameState().currentMap;

// Update camera to follow player
rendering.moveCamera(player.position);

// Zoom in/out
rendering.zoomCamera(1.5); // 1.0 is normal

// Emit particle effect
rendering.emitParticles(
  { x: 150, y: 150 },
  50, // number of particles
  '#FF0000', // color
  1.0 // duration in seconds
);

// The rendering engine renders each frame automatically
// Just call startGameLoop() to begin rendering
```

## Game Flow Example

```typescript
// 1. Initialize
const game = new GameCore(canvas);
game.initialize();
const player = game.createPlayer('Hero', PlayerClass.SORCERER, Gender.MALE);
game.loadMap('island-1');

// 2. Create some content
const { world, spells, combat } = game.getEngines();
const monster = new MonsterSystem().createCommonMonster('Goblin', 5, { x: 100, y: 100 });
game.spawnMonster('island-1', monster);

// Add spells
const fireballSpell = spells.getSpell('fireball');
player.spells.push(fireballSpell);

// 3. Start game
game.startGameLoop();

// 4. Handle user input
document.addEventListener('click', (e) => {
  const targetPos = {
    x: (e.clientX / canvas.width) * 100,
    y: (e.clientY / canvas.height) * 100
  };
  game.castSpell('fireball', targetPos);
});

// 5. Game loop runs automatically
// - Updates player movement
// - Checks for combat
// - Manages particles
// - Renders everything
```

## Tips and Best Practices

1. **Always check cooldowns before casting spells**
   ```typescript
   if (combat.canCastSpell(player.id, spell)) {
     // Cast spell
   }
   ```

2. **Validate spell range**
   ```typescript
   const validation = spells.validateSpellCast(player, spell, targetPos);
   if (!validation.valid) {
     console.log(validation.reason);
   }
   ```

3. **Update systems each frame**
   ```typescript
   combat.updateStatusEffects(deltaTime);
   monsterSystem.updateMonsterAI(deltaTime);
   ```

4. **Cache entity queries**
   ```typescript
   const nearbyEntities = world.getNearbyEntities(mapId, pos, 20);
   // Use this list instead of querying again
   ```

5. **Use utility functions**
   ```typescript
   import { GameUtils } from './src/utils/GameUtils';
   
   const distance = GameUtils.calculateDistance(pos1, pos2);
   if (GameUtils.isInRange(pos1, pos2, 20)) {
     // Player in range
   }
   ```

## Next Steps

- Implement AI for monsters
- Add PvP combat
- Create guild system
- Build quest chains
- Add crafting system
- Implement housing
- Create instanced dungeons
- Add seasonal events
