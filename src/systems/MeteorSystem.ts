import { Vec2, Monster } from "../types/index.js";

export interface Meteor {
  id: string;
  level: number;
  position: Vec2;
  health: number;
  maxHealth: number;
  color: string;
  essence: string;
  appearance: string;
  spawnedMobs: string[];
  currentMobTier: number;
  lastMobSpawnHp: number;
  spawned_at: number;
  cooldown_until?: number;
  contributors: Map<string, number>; // playerId -> damage
  isActive: boolean;
}

export interface MeteorTier {
  hpThreshold: number;
  mobLevel: number;
  mobCount: number;
}

export interface DivineItem {
  id: string;
  name: string;
  type: "head" | "chest" | "legs" | "feet" | "hands" | "back" | "mainhand" | "offhand";
  level: number;
  rarity: "divine";
  stats: Record<string, number>;
  meteorLevel: number;
  meteorId?: string;
}

export interface LootDrop {
  id: string;
  itemId: string;
  position: Vec2;
  ownerId: string;
  owner_until: number;
  public_until: number;
  claimed: boolean;
}

export class MeteorSystem {
  private meteors: Map<string, Meteor> = new Map();
  private meteorTiers: Map<number, MeteorTier[]> = new Map();
  private activeMeteors: Meteor[] = [];
  private lootDrops: Map<string, LootDrop> = new Map();
  private divineItems: Map<string, DivineItem> = new Map();
  private meteorSpawnCooldown: number = 30 * 60 * 1000; // 30 minutos
  private maxActiveMeteors: number = 5;

  constructor() {
    this.initializeMeteorTiers();
    this.createDefaultMeteors();
  }

  private initializeMeteorTiers() {
    // Tier progressivo: 10% HP cada novo tier
    // Level 100 Meteor
    this.meteorTiers.set(100, [
      { hpThreshold: 100, mobLevel: 10, mobCount: 10 },   // 100% HP
      { hpThreshold: 90, mobLevel: 20, mobCount: 10 },    // 90% HP
      { hpThreshold: 80, mobLevel: 30, mobCount: 10 },    // 80% HP
      { hpThreshold: 70, mobLevel: 40, mobCount: 10 },    // 70% HP
      { hpThreshold: 60, mobLevel: 50, mobCount: 10 },    // 60% HP
      { hpThreshold: 50, mobLevel: 60, mobCount: 10 },    // 50% HP
      { hpThreshold: 40, mobLevel: 70, mobCount: 10 },    // 40% HP
      { hpThreshold: 30, mobLevel: 80, mobCount: 10 },    // 30% HP
      { hpThreshold: 20, mobLevel: 90, mobCount: 10 },    // 20% HP
      { hpThreshold: 10, mobLevel: 100, mobCount: 15 }    // 10% HP - Final wave
    ]);

    // Level 200 Meteor
    this.meteorTiers.set(200, [
      { hpThreshold: 100, mobLevel: 50, mobCount: 10 },
      { hpThreshold: 90, mobLevel: 70, mobCount: 10 },
      { hpThreshold: 80, mobLevel: 90, mobCount: 10 },
      { hpThreshold: 70, mobLevel: 110, mobCount: 10 },
      { hpThreshold: 60, mobLevel: 130, mobCount: 10 },
      { hpThreshold: 50, mobLevel: 150, mobCount: 10 },
      { hpThreshold: 40, mobLevel: 170, mobCount: 10 },
      { hpThreshold: 30, mobLevel: 190, mobCount: 15 },
      { hpThreshold: 20, mobLevel: 200, mobCount: 15 },
      { hpThreshold: 10, mobLevel: 200, mobCount: 20 }
    ]);

    // Level 300 Meteor
    this.meteorTiers.set(300, [
      { hpThreshold: 100, mobLevel: 100, mobCount: 10 },
      { hpThreshold: 90, mobLevel: 130, mobCount: 10 },
      { hpThreshold: 80, mobLevel: 160, mobCount: 10 },
      { hpThreshold: 70, mobLevel: 190, mobCount: 10 },
      { hpThreshold: 60, mobLevel: 220, mobCount: 10 },
      { hpThreshold: 50, mobLevel: 250, mobCount: 15 },
      { hpThreshold: 40, mobLevel: 270, mobCount: 15 },
      { hpThreshold: 30, mobLevel: 290, mobCount: 15 },
      { hpThreshold: 20, mobLevel: 300, mobCount: 20 },
      { hpThreshold: 10, mobLevel: 300, mobCount: 25 }
    ]);

    // Level 400 Meteor
    this.meteorTiers.set(400, [
      { hpThreshold: 100, mobLevel: 150, mobCount: 10 },
      { hpThreshold: 90, mobLevel: 190, mobCount: 10 },
      { hpThreshold: 80, mobLevel: 230, mobCount: 10 },
      { hpThreshold: 70, mobLevel: 270, mobCount: 10 },
      { hpThreshold: 60, mobLevel: 310, mobCount: 15 },
      { hpThreshold: 50, mobLevel: 340, mobCount: 15 },
      { hpThreshold: 40, mobLevel: 360, mobCount: 15 },
      { hpThreshold: 30, mobLevel: 380, mobCount: 20 },
      { hpThreshold: 20, mobLevel: 390, mobCount: 20 },
      { hpThreshold: 10, mobLevel: 400, mobCount: 30 }
    ]);

    // Level 500 Meteor
    this.meteorTiers.set(500, [
      { hpThreshold: 100, mobLevel: 200, mobCount: 10 },
      { hpThreshold: 90, mobLevel: 250, mobCount: 10 },
      { hpThreshold: 80, mobLevel: 300, mobCount: 10 },
      { hpThreshold: 70, mobLevel: 340, mobCount: 10 },
      { hpThreshold: 60, mobLevel: 370, mobCount: 15 },
      { hpThreshold: 50, mobLevel: 390, mobCount: 15 },
      { hpThreshold: 40, mobLevel: 420, mobCount: 20 },
      { hpThreshold: 30, mobLevel: 440, mobCount: 20 },
      { hpThreshold: 20, mobLevel: 460, mobCount: 25 },
      { hpThreshold: 10, mobLevel: 500, mobCount: 50 }
    ]);
  }

  private createDefaultMeteors() {
    const meteorConfig = [
      {
        level: 100,
        color: "#FFD700",
        essence: "Golden Essence",
        appearance: "Golden meteor radiating warm light"
      },
      {
        level: 200,
        color: "#FF6347",
        essence: "Crimson Essence",
        appearance: "Red meteor emanating destructive energy"
      },
      {
        level: 300,
        color: "#9370DB",
        essence: "Void Essence",
        appearance: "Purple meteor with dark aura"
      },
      {
        level: 400,
        color: "#00BFFF",
        essence: "Celestial Essence",
        appearance: "Blue meteor radiating cosmic power"
      },
      {
        level: 500,
        color: "#FF1493",
        essence: "Doomsday Essence",
        appearance: "Pink meteor emanating apocalyptic radiation"
      }
    ];

    for (const config of meteorConfig) {
      this.createMeteor(
        `meteor-${config.level}`,
        config.level,
        config.color,
        config.essence,
        config.appearance
      );
    }
  }

  private createMeteor(
    id: string,
    level: number,
    color: string,
    essence: string,
    appearance: string
  ): Meteor {
    const maxHealth = level * 1000;

    const meteor: Meteor = {
      id,
      level,
      position: { x: 0, y: 0 },
      health: maxHealth,
      maxHealth,
      color,
      essence,
      appearance,
      spawnedMobs: [],
      currentMobTier: 0,
      lastMobSpawnHp: maxHealth,
      spawned_at: 0,
      contributors: new Map(),
      isActive: false
    };

    this.meteors.set(id, meteor);
    return meteor;
  }

  spawnMeteor(meteorId: string, position: Vec2): Meteor | null {
    const meteor = this.meteors.get(meteorId);
    if (!meteor) return null;

    // Verificar se já há meteoro ativo
    if (this.activeMeteors.length >= this.maxActiveMeteors) {
      return null;
    }

    // Resetar meteoro
    meteor.position = position;
    meteor.health = meteor.maxHealth;
    meteor.spawnedMobs = [];
    meteor.currentMobTier = 0;
    meteor.lastMobSpawnHp = meteor.maxHealth;
    meteor.spawned_at = Date.now();
    meteor.cooldown_until = Date.now() + this.meteorSpawnCooldown;
    meteor.contributors.clear();
    meteor.isActive = true;

    this.activeMeteors.push(meteor);

    // Sumonar primeira wave
    this.spawnMobWave(meteorId);

    return meteor;
  }

  private spawnMobWave(meteorId: string) {
    const meteor = this.meteors.get(meteorId);
    if (!meteor) return;

    const hpPercentage = (meteor.health / meteor.maxHealth) * 100;
    const tiers = this.meteorTiers.get(meteor.level) || [];

    for (const tier of tiers) {
      if (hpPercentage <= tier.hpThreshold && hpPercentage > (tiers[tiers.indexOf(tier) - 1]?.hpThreshold || 0)) {
        // Sumonar mobs desta tier
        for (let i = 0; i < tier.mobCount; i++) {
          const mobId = `meteor-mob-${meteorId}-${Date.now()}-${i}`;
          meteor.spawnedMobs.push(mobId);
          // Trigger mob spawn event
        }
        meteor.currentMobTier = tiers.indexOf(tier);
        meteor.lastMobSpawnHp = meteor.health;
        break;
      }
    }
  }

  applyDamage(meteorId: string, playerId: string, damage: number): number {
    const meteor = this.meteors.get(meteorId);
    if (!meteor || !meteor.isActive) return 0;

    const actualDamage = Math.min(damage, meteor.health);
    meteor.health -= actualDamage;

    // Track contributor
    const currentDamage = meteor.contributors.get(playerId) || 0;
    meteor.contributors.set(playerId, currentDamage + actualDamage);

    // Check for new mob tier spawn
    const hpPercentage = (meteor.health / meteor.maxHealth) * 100;
    if (hpPercentage <= (this.meteorTiers.get(meteor.level)?.[meteor.currentMobTier + 1]?.hpThreshold || 0)) {
      this.spawnMobWave(meteorId);
    }

    // Meteor destroyed
    if (meteor.health <= 0) {
      this.destroyMeteor(meteorId);
    }

    return actualDamage;
  }

  private destroyMeteor(meteorId: string) {
    const meteor = this.meteors.get(meteorId);
    if (!meteor) return;

    // Drop divine items to contributors
    this.generateDivineDrops(meteorId);

    // Deactivate meteor
    meteor.isActive = false;
    meteor.health = 0;

    // Remove from active list
    this.activeMeteors = this.activeMeteors.filter(m => m.id !== meteorId);

    // Schedule respawn in 30 minutes
    setTimeout(() => {
      const randomPos = this.getRandomSpawnPosition();
      this.spawnMeteor(meteorId, randomPos);
    }, this.meteorSpawnCooldown);
  }

  private generateDivineDrops(meteorId: string) {
    const meteor = this.meteors.get(meteorId);
    if (!meteor) return;

    const totalDamage = Array.from(meteor.contributors.values()).reduce((a, b) => a + b, 0);

    for (const [playerId, damage] of meteor.contributors.entries()) {
      const damagePercentage = (damage / totalDamage) * 100;
      const dropChance = damagePercentage * 0.5; // Max 50% chance for 100% damage

      if (Math.random() * 100 < dropChance) {
        this.createLootDrop(
          `divine-${meteorId}-${playerId}-${Date.now()}`,
          meteor,
          playerId,
          meteor.position
        );
      }
    }
  }

  private createLootDrop(dropId: string, meteor: Meteor, playerId: string, position: Vec2) {
    const divineItem = this.generateDivineItem(meteor);
    this.divineItems.set(divineItem.id, divineItem);

    const drop: LootDrop = {
      id: dropId,
      itemId: divineItem.id,
      position,
      ownerId: playerId,
      owner_until: Date.now() + 30000, // 30 segundos
      public_until: Date.now() + 60000, // 60 segundos
      claimed: false
    };

    this.lootDrops.set(dropId, drop);
  }

  private generateDivineItem(meteor: Meteor): DivineItem {
    const itemTypes = ["head", "chest", "legs", "feet", "hands", "back", "mainhand", "offhand"] as const;
    const randomType = itemTypes[Math.floor(Math.random() * itemTypes.length)];

    // Gerar stats baseado no nível do meteoro
    const statBonus = meteor.level * 2;
    const stats: Record<string, number> = {
      health: statBonus,
      mana: Math.floor(statBonus * 0.8),
      strength: Math.floor(statBonus * 0.6),
      intelligence: Math.floor(statBonus * 0.6),
      defense: Math.floor(statBonus * 0.5)
    };

    return {
      id: `divine-${meteor.id}-${Date.now()}`,
      name: `Divine ${randomType.charAt(0).toUpperCase() + randomType.slice(1)} of ${meteor.essence}`,
      type: randomType,
      level: meteor.level,
      rarity: "divine",
      stats,
      meteorLevel: meteor.level,
      meteorId: meteor.id
    };
  }

  claimLoot(dropId: string, playerId: string): boolean {
    const drop = this.lootDrops.get(dropId);
    if (!drop) return false;

    const now = Date.now();

    // Owner priority (30s)
    if (now < drop.owner_until && drop.ownerId !== playerId) {
      return false;
    }

    // Public phase (30-60s)
    if (now > drop.public_until) {
      return false; // Loot disappeared
    }

    drop.claimed = true;
    return true;
  }

  mobTeleportCheck(mobId: string, meteorPosition: Vec2, mobPosition: Vec2): boolean {
    const distance = Math.sqrt(
      Math.pow(mobPosition.x - meteorPosition.x, 2) +
      Math.pow(mobPosition.y - meteorPosition.y, 2)
    );

    return distance > 10; // 10 tiles away
  }

  meteorHealMobs(meteorId: string): boolean {
    // 10% chance to heal nearby mobs
    return Math.random() < 0.1;
  }

  meteorFuryMobs(meteorId: string): boolean {
    // 5% chance to trigger fury
    return Math.random() < 0.05;
  }

  getActiveMeteors(): Meteor[] {
    return this.activeMeteors.filter(m => m.isActive);
  }

  getMeteor(meteorId: string): Meteor | undefined {
    return this.meteors.get(meteorId);
  }

  getDivineItem(itemId: string): DivineItem | undefined {
    return this.divineItems.get(itemId);
  }

  private getRandomSpawnPosition(): Vec2 {
    return {
      x: Math.floor(Math.random() * 1000),
      y: Math.floor(Math.random() * 1000)
    };
  }

  getMeteorProgress(meteorId: string): {
    health: number;
    maxHealth: number;
    percentage: number;
    tier: number;
    mobCount: number;
  } | null {
    const meteor = this.meteors.get(meteorId);
    if (!meteor) return null;

    return {
      health: meteor.health,
      maxHealth: meteor.maxHealth,
      percentage: (meteor.health / meteor.maxHealth) * 100,
      tier: meteor.currentMobTier,
      mobCount: meteor.spawnedMobs.length
    };
  }

  getContributorStats(meteorId: string): Map<string, { damage: number; percentage: number; chance: number }> {
    const meteor = this.meteors.get(meteorId);
    if (!meteor) return new Map();

    const totalDamage = Array.from(meteor.contributors.values()).reduce((a, b) => a + b, 0);
    const stats = new Map<string, { damage: number; percentage: number; chance: number }>();

    for (const [playerId, damage] of meteor.contributors.entries()) {
      const percentage = (damage / totalDamage) * 100;
      const dropChance = percentage * 0.5;

      stats.set(playerId, {
        damage,
        percentage,
        chance: dropChance
      });
    }

    return stats;
  }
}
