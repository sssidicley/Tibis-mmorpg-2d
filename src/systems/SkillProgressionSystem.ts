import { Player, PlayerClass, Monster } from "../types/index.js";

export interface SkillData {
  level: number;
  experience: number;
  experienceToNextLevel: number;
  baseChance: number;
  lastGainTime: number;
  totalGains: number;
}

export interface PlayerSkills {
  meleeCombat: SkillData;
  distanceCombat: SkillData;
  magicLevel: SkillData;
  defense: SkillData;
  shielding: SkillData;
}

export interface ClassSkillMultipliers {
  meleeCombat: number;
  distanceCombat: number;
  magicLevel: number;
  defense: number;
  shielding: number;
}

export class SkillProgressionSystem {
  private playerSkills: Map<string, PlayerSkills> = new Map();
  private skillMultipliers: Map<PlayerClass, ClassSkillMultipliers> = new Map();
  private maxSkillLevel: number = 300;
  private minGainLevel: number = 1;
  private maxGainLevel: number = 50;

  constructor() {
    this.initializeMultipliers();
  }

  private initializeMultipliers() {
    // Mago - Especialista em Magic
    this.skillMultipliers.set(PlayerClass.SORCERER, {
      meleeCombat: 0.2,
      distanceCombat: 0.2,
      magicLevel: 3.0,
      defense: 0.3,
      shielding: 0.1
    });

    // Druida - Equilibrado Magic e Defense
    this.skillMultipliers.set(PlayerClass.DRUID, {
      meleeCombat: 0.4,
      distanceCombat: 0.4,
      magicLevel: 2.5,
      defense: 1.0,
      shielding: 0.3
    });

    // Necromante - Magic + Dark Magic
    this.skillMultipliers.set(PlayerClass.NECROMANCER, {
      meleeCombat: 0.3,
      distanceCombat: 0.3,
      magicLevel: 3.0,
      defense: 0.5,
      shielding: 0.2
    });

    // Guerreiro - Melee + Defense especialista
    this.skillMultipliers.set(PlayerClass.KNIGHT, {
      meleeCombat: 3.0,
      distanceCombat: 0.3,
      magicLevel: 0.1,
      defense: 2.5,
      shielding: 2.0
    });

    // Ninja/Ranger - Distance specialist
    this.skillMultipliers.set(PlayerClass.RANGER, {
      meleeCombat: 1.5,
      distanceCombat: 3.0,
      magicLevel: 0.1,
      defense: 1.0,
      shielding: 0.0 // Não usa escudo
    });

    // Paladino - Balanced melee, distance, defense
    this.skillMultipliers.set(PlayerClass.PALADIN, {
      meleeCombat: 1.5,
      distanceCombat: 2.0,
      magicLevel: 1.0,
      defense: 1.5,
      shielding: 1.5
    });
  }

  createPlayerSkills(playerId: string, playerClass: PlayerClass) {
    const skills: PlayerSkills = {
      meleeCombat: this.createBaseSkill(),
      distanceCombat: this.createBaseSkill(),
      magicLevel: this.createBaseSkill(),
      defense: this.createBaseSkill(),
      shielding: this.createBaseSkill()
    };

    this.playerSkills.set(playerId, skills);
  }

  private createBaseSkill(): SkillData {
    return {
      level: 10,
      experience: 0,
      experienceToNextLevel: this.calculateExperienceForLevel(10),
      baseChance: 0,
      lastGainTime: 0,
      totalGains: 0
    };
  }

  private calculateExperienceForLevel(level: number): number {
    if (level < 10) return 0;
    // Fórmula de crescimento exponencial (similar ao Tibia)
    // Cada nível fica progressivamente mais difícil
    return Math.floor(Math.pow(1.1, level - 10) * 1000);
  }

  gainMeleeExperience(playerId: string, playerClass: PlayerClass, monsterLevel: number, damage: number) {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return;

    const multiplier = this.skillMultipliers.get(playerClass)?.meleeCombat || 1;
    const experienceGain = this.calculateExperienceGain(
      skills.meleeCombat.level,
      monsterLevel,
      multiplier,
      damage / 10
    );

    this.addExperienceToSkill(playerId, 'meleeCombat', experienceGain);
  }

  gainDistanceExperience(playerId: string, playerClass: PlayerClass, monsterLevel: number, damage: number) {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return;

    const multiplier = this.skillMultipliers.get(playerClass)?.distanceCombat || 1;
    const experienceGain = this.calculateExperienceGain(
      skills.distanceCombat.level,
      monsterLevel,
      multiplier,
      damage / 10
    );

    this.addExperienceToSkill(playerId, 'distanceCombat', experienceGain);
  }

  gainMagicExperience(playerId: string, playerClass: PlayerClass, monsterLevel: number, manaCost: number) {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return;

    const multiplier = this.skillMultipliers.get(playerClass)?.magicLevel || 1;
    const experienceGain = this.calculateExperienceGain(
      skills.magicLevel.level,
      monsterLevel,
      multiplier,
      manaCost / 10
    );

    this.addExperienceToSkill(playerId, 'magicLevel', experienceGain);
  }

  gainDefenseExperience(playerId: string, playerClass: PlayerClass, monsterLevel: number, damageReceived: number, hasShield: boolean = false) {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return;

    const multiplier = this.skillMultipliers.get(playerClass)?.defense || 1;
    const experienceGain = this.calculateExperienceGain(
      skills.defense.level,
      monsterLevel,
      multiplier,
      damageReceived / 10
    );

    this.addExperienceToSkill(playerId, 'defense', experienceGain);

    // Se tem escudo, também ganha shielding
    if (hasShield) {
      this.gainShieldingExperience(playerId, playerClass, monsterLevel, damageReceived);
    }
  }

  private gainShieldingExperience(playerId: string, playerClass: PlayerClass, monsterLevel: number, damageReceived: number) {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return;

    const multiplier = this.skillMultipliers.get(playerClass)?.shielding || 1;

    // Se multiplicador é 0, não ganha (Ranger não usa escudo)
    if (multiplier === 0) return;

    const experienceGain = this.calculateExperienceGain(
      skills.shielding.level,
      monsterLevel,
      multiplier,
      damageReceived / 15
    );

    this.addExperienceToSkill(playerId, 'shielding', experienceGain);
  }

  private calculateExperienceGain(
    skillLevel: number,
    monsterLevel: number,
    classMultiplier: number,
    baseAmount: number
  ): number {
    // Sem ganho contra inimigos muito fáceis (> 50 níveis abaixo)
    const levelDifference = monsterLevel - skillLevel;
    if (levelDifference < -50) return 0;

    // Reduz ganho para inimigos fáceis
    let multiplier = 1;
    if (levelDifference < -10) {
      multiplier = 0.5 + (levelDifference + 50) * 0.01;
    }

    // Bônus para inimigos mais difíceis (até 2x)
    if (levelDifference > 10) {
      multiplier = 1 + Math.min(1, (levelDifference - 10) * 0.05);
    }

    const experience = baseAmount * classMultiplier * multiplier;
    return Math.floor(Math.max(1, experience));
  }

  private addExperienceToSkill(playerId: string, skillName: keyof PlayerSkills, amount: number) {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return;

    const skill = skills[skillName];
    skill.experience += amount;
    skill.baseChance = skill.experience / skill.experienceToNextLevel;

    // Chance de ganho de nível
    const chancePercentage = skill.baseChance * 100;
    if (Math.random() * 100 < chancePercentage && skill.level < this.maxSkillLevel) {
      this.gainSkillLevel(playerId, skillName);
    }

    skill.lastGainTime = Date.now();
  }

  private gainSkillLevel(playerId: string, skillName: keyof PlayerSkills) {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return;

    const skill = skills[skillName];

    if (skill.level >= this.maxSkillLevel) return;

    skill.level++;
    skill.experience = 0;
    skill.experienceToNextLevel = this.calculateExperienceForLevel(skill.level);
    skill.baseChance = 0;
    skill.totalGains++;
  }

  getSkillLevel(playerId: string, skillName: keyof PlayerSkills): number {
    const skills = this.playerSkills.get(playerId);
    return skills ? skills[skillName].level : 0;
  }

  getSkillProgress(playerId: string, skillName: keyof PlayerSkills): {
    level: number;
    experience: number;
    nextLevel: number;
    percentage: number;
    chance: number;
  } {
    const skills = this.playerSkills.get(playerId);
    if (!skills) {
      return { level: 0, experience: 0, nextLevel: 0, percentage: 0, chance: 0 };
    }

    const skill = skills[skillName];
    return {
      level: skill.level,
      experience: skill.experience,
      nextLevel: skill.experienceToNextLevel,
      percentage: (skill.experience / skill.experienceToNextLevel) * 100,
      chance: Math.min(100, skill.baseChance * 100)
    };
  }

  getPlayerSkills(playerId: string): PlayerSkills | undefined {
    return this.playerSkills.get(playerId);
  }

  getDamageBonus(playerId: string): number {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return 1;

    const meleeLevel = skills.meleeCombat.level;
    return 1 + (meleeLevel - 10) * 0.01; // 1% por nível acima de 10
  }

  getDefenseBonus(playerId: string): number {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return 1;

    const defenseLevel = skills.defense.level;
    return 1 + (defenseLevel - 10) * 0.015; // 1.5% por nível
  }

  getSpellDamageBonus(playerId: string): number {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return 1;

    const magicLevel = skills.magicLevel.level;
    return 1 + (magicLevel - 10) * 0.02; // 2% por nível
  }

  getDistanceDamageBonus(playerId: string): number {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return 1;

    const distanceLevel = skills.distanceCombat.level;
    return 1 + (distanceLevel - 10) * 0.012; // 1.2% por nível
  }

  getShieldingBonus(playerId: string): number {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return 1;

    const shieldingLevel = skills.shielding.level;
    return 1 + (shieldingLevel - 10) * 0.015; // 1.5% de redução por nível
  }

  // Resetar skills (para debug ou reset de personagem)
  resetSkill(playerId: string, skillName: keyof PlayerSkills) {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return;

    skills[skillName] = this.createBaseSkill();
  }

  // Comparação de skills entre jogadores
  compareSkills(playerId1: string, playerId2: string): {
    meleeDiff: number;
    distanceDiff: number;
    magicDiff: number;
    defenseDiff: number;
    shieldingDiff: number;
  } {
    const skills1 = this.playerSkills.get(playerId1);
    const skills2 = this.playerSkills.get(playerId2);

    if (!skills1 || !skills2) {
      return {
        meleeDiff: 0,
        distanceDiff: 0,
        magicDiff: 0,
        defenseDiff: 0,
        shieldingDiff: 0
      };
    }

    return {
      meleeDiff: skills1.meleeCombat.level - skills2.meleeCombat.level,
      distanceDiff: skills1.distanceCombat.level - skills2.distanceCombat.level,
      magicDiff: skills1.magicLevel.level - skills2.magicLevel.level,
      defenseDiff: skills1.defense.level - skills2.defense.level,
      shieldingDiff: skills1.shielding.level - skills2.shielding.level
    };
  }

  // Obter estatísticas de habilidade
  getSkillStats(playerId: string) {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return null;

    return {
      meleeCombat: {
        level: skills.meleeCombat.level,
        progress: (skills.meleeCombat.experience / skills.meleeCombat.experienceToNextLevel) * 100,
        chance: Math.min(100, skills.meleeCombat.baseChance * 100),
        totalGains: skills.meleeCombat.totalGains
      },
      distanceCombat: {
        level: skills.distanceCombat.level,
        progress: (skills.distanceCombat.experience / skills.distanceCombat.experienceToNextLevel) * 100,
        chance: Math.min(100, skills.distanceCombat.baseChance * 100),
        totalGains: skills.distanceCombat.totalGains
      },
      magicLevel: {
        level: skills.magicLevel.level,
        progress: (skills.magicLevel.experience / skills.magicLevel.experienceToNextLevel) * 100,
        chance: Math.min(100, skills.magicLevel.baseChance * 100),
        totalGains: skills.magicLevel.totalGains
      },
      defense: {
        level: skills.defense.level,
        progress: (skills.defense.experience / skills.defense.experienceToNextLevel) * 100,
        chance: Math.min(100, skills.defense.baseChance * 100),
        totalGains: skills.defense.totalGains
      },
      shielding: {
        level: skills.shielding.level,
        progress: (skills.shielding.experience / skills.shielding.experienceToNextLevel) * 100,
        chance: Math.min(100, skills.shielding.baseChance * 100),
        totalGains: skills.shielding.totalGains
      }
    };
  }
}
