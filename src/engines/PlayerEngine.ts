import { Player, PlayerStats, AuraDefinition, PlayerClass } from "../types/index.js";

export class PlayerEngine {
  private auraDefinitions: Map<number, AuraDefinition> = new Map();
  private classAuras: Map<PlayerClass, AuraDefinition[]> = new Map();

  constructor() {
    this.initializeAuras();
  }

  private initializeAuras() {
    for (let level = 20; level <= 200; level += 20) {
      const aura = this.createAura(level);
      this.auraDefinitions.set(level, aura);
    }

    Object.values(PlayerClass).forEach(playerClass => {
      const auras = Array.from(this.auraDefinitions.values())
        .sort((a, b) => a.level - b.level);
      this.classAuras.set(playerClass, auras);
    });
  }

  private createAura(level: number): AuraDefinition {
    const aurasConfig: Record<number, Partial<AuraDefinition>> = {
      20: {
        name: "Aura of Beginning",
        color: "#FFD700",
        glowIntensity: 0.3,
        stats: { vitality: 2 }
      },
      40: {
        name: "Aura of Ascension",
        color: "#FF8C00",
        glowIntensity: 0.4,
        stats: { strength: 2, vitality: 2 }
      },
      60: {
        name: "Aura of Thunder",
        color: "#00BFFF",
        glowIntensity: 0.5,
        stats: { dexterity: 3, strength: 2 }
      },
      80: {
        name: "Aura of Flame",
        color: "#FF4500",
        glowIntensity: 0.6,
        stats: { intelligence: 3, strength: 2, vitality: 2 }
      },
      100: {
        name: "Aura of Mastery",
        color: "#9370DB",
        glowIntensity: 0.7,
        stats: { wisdom: 4, intelligence: 3, armor: 5 }
      },
      120: {
        name: "Aura of Radiance",
        color: "#FFB6C1",
        glowIntensity: 0.75,
        stats: { dexterity: 4, vitality: 3, magicResistance: 5 }
      },
      140: {
        name: "Aura of Shadow",
        color: "#2F4F4F",
        glowIntensity: 0.8,
        stats: { strength: 4, intelligence: 4, armor: 8 }
      },
      160: {
        name: "Aura of Twilight",
        color: "#696969",
        glowIntensity: 0.85,
        stats: { wisdom: 5, dexterity: 5, magicResistance: 8 }
      },
      180: {
        name: "Aura of Eternity",
        color: "#FFD700",
        glowIntensity: 0.9,
        stats: { intelligence: 6, wisdom: 6, vitality: 5, armor: 10 }
      },
      200: {
        name: "Aura of Divinity",
        color: "#FF1493",
        glowIntensity: 1.0,
        stats: {
          strength: 8,
          dexterity: 8,
          intelligence: 8,
          wisdom: 8,
          vitality: 8,
          armor: 15,
          magicResistance: 15
        }
      }
    };

    const config = aurasConfig[level] || {};
    return {
      level,
      name: config.name || `Aura Level ${level}`,
      color: config.color || "#FFFFFF",
      glowIntensity: config.glowIntensity || 0.5,
      particleCount: level / 20 * 20,
      stats: config.stats || {}
    };
  }

  getCurrentAura(level: number): AuraDefinition | undefined {
    if (level < 20) return undefined;
    const auraLevel = Math.floor(level / 20) * 20;
    return this.auraDefinitions.get(auraLevel);
  }

  getAllAuras(playerClass: PlayerClass): AuraDefinition[] {
    return this.classAuras.get(playerClass) || [];
  }

  gainExperience(player: Player, amount: number): number {
    player.experience += amount;
    const previousLevel = player.level;

    while (player.experience >= this.getExperienceForLevel(player.level + 1)) {
      player.experience -= this.getExperienceForLevel(player.level + 1);
      this.levelUp(player);
    }

    return player.level - previousLevel;
  }

  private levelUp(player: Player) {
    player.level += 1;
    this.applyLevelUpStats(player);
  }

  private applyLevelUpStats(player: Player) {
    const levelBonus = this.getLevelStats(player.level);
    player.stats = this.addStats(player.stats, levelBonus);

    const maxHealth = this.calculateMaxHealth(player);
    if (player.health < maxHealth) {
      player.health = maxHealth;
    }

    const maxMana = this.calculateMaxMana(player);
    if (player.mana < maxMana) {
      player.mana = maxMana;
    }

    if (player.level % 20 === 0) {
      this.updateAura(player);
    }
  }

  private updateAura(player: Player) {
    const newAura = this.getCurrentAura(player.level);
    if (newAura) {
      player.currentAuraLevel = player.level;
    }
  }

  private addStats(stats1: PlayerStats, stats2: PlayerStats): PlayerStats {
    return {
      health: stats1.health + stats2.health,
      mana: stats1.mana + stats2.mana,
      stamina: stats1.stamina + stats2.stamina,
      strength: stats1.strength + stats2.strength,
      dexterity: stats1.dexterity + stats2.dexterity,
      vitality: stats1.vitality + stats2.vitality,
      intelligence: stats1.intelligence + stats2.intelligence,
      wisdom: stats1.wisdom + stats2.wisdom,
      armor: stats1.armor + stats2.armor,
      magicResistance: stats1.magicResistance + stats2.magicResistance
    };
  }

  private getLevelStats(level: number): PlayerStats {
    return {
      health: 5,
      mana: 2,
      stamina: 3,
      strength: 0.5,
      dexterity: 0.5,
      vitality: 0.4,
      intelligence: 0.5,
      wisdom: 0.4,
      armor: 0.3,
      magicResistance: 0.25
    };
  }

  private getExperienceForLevel(level: number): number {
    if (level <= 1) return 0;
    return Math.floor(level * level * 100 + level * 100);
  }

  calculateMaxHealth(player: Player): number {
    return Math.floor(100 + player.stats.vitality * 5);
  }

  calculateMaxMana(player: Player): number {
    return Math.floor(50 + player.stats.intelligence * 2 + player.stats.wisdom);
  }

  getProfessionUpgradeAvailable(level: number): boolean {
    return level >= 100 && level % 100 === 0;
  }

  applyProfessionUpgrade(player: Player, spells: any[]): boolean {
    if (!this.getProfessionUpgradeAvailable(player.level)) {
      return false;
    }

    for (const spell of spells) {
      if (!player.spells.some(s => s.id === spell.id)) {
        player.spells.push(spell);
      }
    }

    return true;
  }
}
