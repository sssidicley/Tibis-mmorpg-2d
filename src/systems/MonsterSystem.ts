import { Monster, PlayerStats, Spell, LootTable, Vec2 } from "../types/index.js";

export class MonsterSystem {
  private monsters: Map<string, Monster> = new Map();
  private monsterAI: Map<string, MonsterAI> = new Map();

  createMonster(
    id: string,
    name: string,
    level: number,
    position: Vec2,
    rarity: "common" | "rare" | "boss" = "common"
  ): Monster {
    const stats = this.generateStatsForLevel(level);
    const maxHealth = Math.floor(50 + level * 10 + stats.vitality * 5);

    const monster: Monster = {
      id,
      name,
      level,
      experience: this.calculateExperience(level),
      health: maxHealth,
      maxHealth,
      stats,
      spells: [],
      loot: [],
      rarity,
      behavior: rarity === "boss" ? "defensive" : "aggressive",
      position
    };

    this.monsters.set(id, monster);
    this.monsterAI.set(id, new MonsterAI(id));

    return monster;
  }

  private generateStatsForLevel(level: number): PlayerStats {
    const baseMultiplier = 1 + (level - 1) * 0.1;

    return {
      health: Math.floor(50 * baseMultiplier),
      mana: Math.floor(20 * baseMultiplier),
      stamina: Math.floor(50 * baseMultiplier),
      strength: Math.floor(10 + level * 0.8),
      dexterity: Math.floor(8 + level * 0.5),
      vitality: Math.floor(10 + level * 0.7),
      intelligence: Math.floor(8 + level * 0.5),
      wisdom: Math.floor(8 + level * 0.4),
      armor: Math.floor(level * 0.5),
      magicResistance: Math.floor(level * 0.3)
    };
  }

  private calculateExperience(level: number): number {
    return Math.floor(level * level * 50 + level * 50);
  }

  addLoot(monsterId: string, itemId: string, chance: number, quantity: { min: number; max: number }) {
    const monster = this.monsters.get(monsterId);
    if (monster) {
      monster.loot.push({ itemId, chance, quantity });
    }
  }

  addSpell(monsterId: string, spell: Spell) {
    const monster = this.monsters.get(monsterId);
    if (monster) {
      monster.spells.push(spell);
    }
  }

  getMonster(id: string): Monster | undefined {
    return this.monsters.get(id);
  }

  updateMonsterAI(deltaTime: number) {
    for (const [monsterId, ai] of this.monsterAI.entries()) {
      ai.update(deltaTime);
    }
  }

  getMonsterAI(monsterId: string): MonsterAI | undefined {
    return this.monsterAI.get(monsterId);
  }

  generateLoot(monster: Monster): Map<string, number> {
    const loot = new Map<string, number>();

    for (const lootEntry of monster.loot) {
      if (Math.random() * 100 < lootEntry.chance) {
        const quantity = Math.floor(
          Math.random() * (lootEntry.quantity.max - lootEntry.quantity.min + 1) +
          lootEntry.quantity.min
        );

        loot.set(lootEntry.itemId, (loot.get(lootEntry.itemId) || 0) + quantity);
      }
    }

    return loot;
  }

  createCommonMonster(name: string, level: number, position: Vec2): Monster {
    const id = `monster-${Date.now()}-${Math.random()}`;
    return this.createMonster(id, name, level, position, "common");
  }

  createRareMonster(name: string, level: number, position: Vec2): Monster {
    const id = `rare-${Date.now()}-${Math.random()}`;
    return this.createMonster(id, name, level, position, "rare");
  }

  createBossMonster(name: string, level: number, position: Vec2): Monster {
    const id = `boss-${Date.now()}-${Math.random()}`;
    const boss = this.createMonster(id, name, level, position, "boss");
    boss.stats.vitality *= 2;
    boss.stats.strength *= 1.5;
    boss.maxHealth = Math.floor(boss.maxHealth * 2.5);
    boss.health = boss.maxHealth;
    boss.experience *= 3;
    return boss;
  }
}

class MonsterAI {
  private monsterId: string;
  private state: "idle" | "chasing" | "attacking" | "fleeing" = "idle";
  private targetId: string | null = null;
  private stateTimer: number = 0;
  private decisionInterval: number = 2;

  constructor(monsterId: string) {
    this.monsterId = monsterId;
  }

  update(deltaTime: number) {
    this.stateTimer += deltaTime;

    if (this.stateTimer >= this.decisionInterval) {
      this.makeDecision();
      this.stateTimer = 0;
    }
  }

  private makeDecision() {
    switch (this.state) {
      case "idle":
        // 20% chance to start hunting
        if (Math.random() < 0.2) {
          this.state = "chasing";
        }
        break;
      case "chasing":
        // 30% chance to attack or return to idle
        if (Math.random() < 0.3) {
          this.state = this.targetId ? "attacking" : "idle";
        }
        break;
      case "attacking":
        // 50% chance to continue or flee
        if (Math.random() < 0.5) {
          this.state = "fleeing";
        }
        break;
      case "fleeing":
        // Always return to idle after fleeing
        this.state = "idle";
        this.targetId = null;
        break;
    }
  }

  setState(state: "idle" | "chasing" | "attacking" | "fleeing") {
    this.state = state;
  }

  getState() {
    return this.state;
  }

  setTarget(targetId: string | null) {
    this.targetId = targetId;
  }

  getTarget(): string | null {
    return this.targetId;
  }

  shouldAttack(): boolean {
    return this.state === "attacking";
  }

  shouldFlee(healthPercent: number): boolean {
    return healthPercent < 0.3 && this.state !== "fleeing";
  }
}
