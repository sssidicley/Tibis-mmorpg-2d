# Tibis MMORPG 2D - Advanced Integration Guide

Complete guide for integrating all systems together.

## Complete Game Flow Example

```typescript
import { GameCore } from './src/engines/GameCore';
import { NPCSystem } from './src/systems/NPCSystem';
import { MonsterSystem } from './src/systems/MonsterSystem';
import { QuestSystem } from './src/systems/QuestSystem';
import { InventorySystem } from './src/systems/InventorySystem';
import { SkillSystem } from './src/systems/SkillSystem';
import { AchievementSystem } from './src/systems/AchievementSystem';
import { PvPSystem } from './src/systems/PvPSystem';
import { PlayerClass, Gender } from './src/types';

// Initialize Game
const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const game = new GameCore(canvas);
game.initialize();

// Create Player
const player = game.createPlayer('Hero', PlayerClass.SORCERER, Gender.MALE);
game.loadMap('island-1');

// Initialize all systems
const npcSystem = new NPCSystem();
const monsterSystem = new MonsterSystem();
const questSystem = new QuestSystem();
const inventorySystem = new InventorySystem();
const skillSystem = new SkillSystem();
const achievementSystem = new AchievementSystem();
const pvpSystem = new PvPSystem();

// Set up systems
skillSystem.createDefaultSkills();
skillSystem.initializePlayerSkills(player.id);

achievementSystem.createDefaultAchievements();
achievementSystem.initializePlayerAchievements(player.id);

inventorySystem.createInventory(player.id);

// Create NPCs
const merchant = npcSystem.createDefaultMerchant('merchant-1', 'Trader', { x: 100, y: 100 });
const questGiver = npcSystem.createDefaultTrainer('trainer-1', 'Quest Master', { x: 110, y: 110 }, 'Sorcerer');

// Create Quests
const killQuest = questSystem.createDefaultKillQuest('quest-1', 'Goblin', 10, 5);
questSystem.startQuest(player.id, 'quest-1');

// Spawn Monsters
for (let i = 0; i < 20; i++) {
  const goblin = monsterSystem.createCommonMonster('Goblin', 5, { 
    x: Math.random() * 500, 
    y: Math.random() * 500 
  });
  game.spawnMonster('island-1', goblin);
}

// Start Game Loop
game.startGameLoop();

// Handle Combat
function handleCombat(monster) {
  const { combat, spells } = game.getEngines();
  const spell = spells.getSpell('fireball');

  if (combat.canCastSpell(player.id, spell)) {
    const damage = combat.calculateDamage(player, monster, spell);

    if (!damage.isDodged) {
      combat.applyDamage(monster, damage.finalDamage);
      
      // Award experience
      if (monster.health <= 0) {
        skillSystem.addSkillExperience(player.id, 'fire_magic', 50);
        achievementSystem.updateProgress(player.id, 'monster_slayer', 1);
        
        // Check for kill quest objective
        questSystem.updateObjective(player.id, 'quest-1', 0, 1);
        
        // Add loot to inventory
        const loot = monsterSystem.generateLoot(monster);
        for (const [itemId, quantity] of loot.entries()) {
          inventorySystem.addItem(player.id, itemId, quantity);
        }
      }
    }
  }
}

// Handle NPC Interaction
function handleNPCTalk(npc) {
  const dialogue = npcSystem.startDialogue(player.id, npc.id);
  console.log(dialogue.text);
  
  // Handle dialogue options
  for (let i = 0; i < dialogue.options.length; i++) {
    console.log(`${i}: ${dialogue.options[i].text}`);
  }
}

// Handle Trading
function handleTrade(itemId, quantity) {
  if (inventorySystem.hasItem(player.id, itemId, quantity)) {
    inventorySystem.removeItem(player.id, itemId, quantity);
    // Add gold or other items
    inventorySystem.addItem(player.id, 'gold', 100 * quantity);
  }
}

// Handle Skill Training
function trainSkill(skillId, duration) {
  const experience = Math.floor(100 * duration);
  const levelsGained = skillSystem.addSkillExperience(player.id, skillId, experience);
  
  if (levelsGained > 0) {
    console.log(`${skillId} leveled up ${levelsGained} times!`);
  }
}

// Handle PvP
function joinPvPArena() {
  if (pvpSystem.joinQueue(player.id)) {
    console.log('Joined PvP queue');
  } else {
    console.log('Queue position: ' + (pvpSystem.getQueuePosition(player.id) + 1));
  }
}

function handlePvPCombat(matchId, enemy) {
  const match = pvpSystem.getMatch(matchId);
  if (!match) return;

  const { combat, spells } = game.getEngines();
  const spell = spells.getSpell('fireball');

  if (combat.canCastSpell(player.id, spell)) {
    const damage = combat.calculateDamage(player, enemy, spell);
    pvpSystem.applyDamageInMatch(matchId, enemy.id, damage.finalDamage);
  }
}
```

## Multi-System Integration

### Economy System Integration

```typescript
class EconomySystem {
  constructor(
    private inventorySystem: InventorySystem,
    private questSystem: QuestSystem
  ) {}

  handlePlayerTransaction(playerId: string, npcId: string, itemId: string, price: number) {
    // Check inventory
    if (this.inventorySystem.getItemQuantity(playerId, 'gold') >= price) {
      // Remove gold
      this.inventorySystem.removeItem(playerId, 'gold', price);
      // Add item
      this.inventorySystem.addItem(playerId, itemId, 1);
      return true;
    }
    return false;
  }

  rewardQuestCompletion(playerId: string, questId: string) {
    const quest = this.questSystem.getQuest(questId);
    if (quest) {
      this.inventorySystem.addItem(playerId, 'gold', quest.rewards.gold);
      for (const item of quest.rewards.items) {
        this.inventorySystem.addItem(playerId, item.id, 1, item);
      }
    }
  }
}

const economy = new EconomySystem(inventorySystem, questSystem);
economy.handlePlayerTransaction(player.id, 'merchant-1', 'mana_potion', 50);
```

### Progression System Integration

```typescript
class ProgressionTracker {
  constructor(
    private playerEngine: any,
    private skillSystem: SkillSystem,
    private achievementSystem: AchievementSystem
  ) {}

  updatePlayerProgress(playerId: string, stats: any) {
    // Update level
    const levelsGained = this.playerEngine.gainExperience(playerId, stats.expGained);
    
    if (levelsGained > 0) {
      // Check level achievements
      const level = stats.currentLevel + levelsGained;
      if (level === 10) this.achievementSystem.unlockAchievement(playerId, 'level_10');
      if (level === 50) this.achievementSystem.unlockAchievement(playerId, 'level_50');
      if (level === 100) this.achievementSystem.unlockAchievement(playerId, 'level_100');
    }

    // Update skills
    for (const [skillId, exp] of Object.entries(stats.skillExp)) {
      const skillLevels = this.skillSystem.addSkillExperience(playerId, skillId, exp as number);
      if (skillLevels > 0) {
        console.log(`Skill ${skillId} increased by ${skillLevels} levels`);
      }
    }
  }
}

const progression = new ProgressionTracker(playerEngine, skillSystem, achievementSystem);
progression.updatePlayerProgress(player.id, {
  expGained: 1000,
  currentLevel: 5,
  skillExp: { 'fire_magic': 100, 'sword': 50 }
});
```

### Loot System Integration

```typescript
class LootSystem {
  constructor(
    private monsterSystem: MonsterSystem,
    private inventorySystem: InventorySystem,
    private achievementSystem: AchievementSystem
  ) {}

  handleMonsterKill(playerId: string, monster: any) {
    const loot = this.monsterSystem.generateLoot(monster);
    
    for (const [itemId, quantity] of loot.entries()) {
      this.inventorySystem.addItem(playerId, itemId, quantity);
      
      // Track rare items
      if (monster.rarity === 'rare' || monster.rarity === 'boss') {
        this.achievementSystem.updateProgress(playerId, 'treasure_hunter', 1);
      }
    }
  }

  generateScaledLoot(monsterLevel: number, rarity: string): Map<string, number> {
    const loot = new Map<string, number>();
    
    // Scale gold with level and rarity
    const goldMultiplier = rarity === 'boss' ? 3 : rarity === 'rare' ? 2 : 1;
    loot.set('gold', monsterLevel * 10 * goldMultiplier);
    
    // Chance for rare items
    const rareChance = rarity === 'boss' ? 0.5 : rarity === 'rare' ? 0.2 : 0.05;
    if (Math.random() < rareChance) {
      loot.set('rare_item', 1);
    }
    
    return loot;
  }
}

const lootSystem = new LootSystem(monsterSystem, inventorySystem, achievementSystem);
lootSystem.handleMonsterKill(player.id, goblin);
```

## Event System Pattern

```typescript
interface GameEvent {
  type: string;
  playerId: string;
  data: any;
  timestamp: number;
}

class EventManager {
  private listeners: Map<string, Function[]> = new Map();

  on(eventType: string, callback: Function) {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, []);
    }
    this.listeners.get(eventType)!.push(callback);
  }

  emit(event: GameEvent) {
    const callbacks = this.listeners.get(event.type);
    if (callbacks) {
      callbacks.forEach(cb => cb(event));
    }
  }
}

// Usage
const eventManager = new EventManager();

eventManager.on('monster_killed', (event) => {
  skillSystem.addSkillExperience(event.playerId, 'combat', 50);
  achievementSystem.updateProgress(event.playerId, 'monster_slayer', 1);
  lootSystem.handleMonsterKill(event.playerId, event.data.monster);
});

eventManager.on('quest_completed', (event) => {
  inventorySystem.addItem(event.playerId, 'gold', 100);
  achievementSystem.updateProgress(event.playerId, 'first_quest', 1);
});

// Emit events
eventManager.emit({
  type: 'monster_killed',
  playerId: player.id,
  data: { monster: goblin },
  timestamp: Date.now()
});
```

## Performance Optimization

```typescript
class PerformanceMonitor {
  private metrics: Map<string, number[]> = new Map();

  measureOperation(name: string, fn: Function): any {
    const start = performance.now();
    const result = fn();
    const duration = performance.now() - start;

    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    this.metrics.get(name)!.push(duration);

    return result;
  }

  getAverageTime(name: string): number {
    const times = this.metrics.get(name);
    if (!times) return 0;
    return times.reduce((a, b) => a + b, 0) / times.length;
  }

  reportMetrics() {
    for (const [name, times] of this.metrics.entries()) {
      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      console.log(`${name}: ${avg.toFixed(2)}ms`);
    }
  }
}

const monitor = new PerformanceMonitor();

// Measure combat operations
monitor.measureOperation('calculate_damage', () => {
  return combat.calculateDamage(player, monster, spell);
});

monitor.measureOperation('apply_damage', () => {
  return combat.applyDamage(monster, 50);
});

monitor.reportMetrics();
```

## State Management

```typescript
class GameStateManager {
  private states: Map<string, any> = new Map();
  private history: any[] = [];

  setState(key: string, value: any) {
    this.history.push({ key, value: this.states.get(key), timestamp: Date.now() });
    this.states.set(key, value);
  }

  getState(key: string) {
    return this.states.get(key);
  }

  saveState(): string {
    return JSON.stringify(Array.from(this.states.entries()));
  }

  loadState(json: string) {
    const entries = JSON.parse(json);
    this.states = new Map(entries);
  }

  getHistory(limit: number = 10) {
    return this.history.slice(-limit);
  }
}

const stateManager = new GameStateManager();

// Save player state
stateManager.setState('player', player);
stateManager.setState('inventory', inventorySystem.getInventory(player.id));
stateManager.setState('skills', skillSystem.getPlayerSkills(player.id));

// Save to localStorage
localStorage.setItem('game_state', stateManager.saveState());

// Load from localStorage
const saved = localStorage.getItem('game_state');
if (saved) {
  stateManager.loadState(saved);
}
```

## Network Integration Ready

```typescript
interface GameMessage {
  type: string;
  playerId: string;
  data: any;
  timestamp: number;
}

class NetworkHandler {
  constructor(private socket: WebSocket) {
    this.socket.onmessage = (e) => this.handleMessage(JSON.parse(e.data));
  }

  private handleMessage(msg: GameMessage) {
    switch (msg.type) {
      case 'player_move':
        // Handle remote player movement
        break;
      case 'spell_cast':
        // Handle remote spell cast
        break;
      case 'pvp_damage':
        // Handle PvP damage
        pvpSystem.applyDamageInMatch(msg.data.matchId, msg.data.targetId, msg.data.damage);
        break;
      case 'quest_update':
        // Handle quest updates
        questSystem.updateObjective(msg.playerId, msg.data.questId, 0, msg.data.amount);
        break;
    }
  }

  sendMessage(type: string, data: any) {
    const msg: GameMessage = {
      type,
      playerId: player.id,
      data,
      timestamp: Date.now()
    };
    this.socket.send(JSON.stringify(msg));
  }
}
```

## Next Steps

1. **Persistence**: Save/load game state
2. **Network**: Multiplayer server integration
3. **Audio**: Sound effects and music
4. **Animations**: Sprite animations
5. **UI**: Complete UI implementation
6. **Content**: More spells, items, areas
7. **Balancing**: Game balance tuning
8. **Testing**: Unit and integration tests
