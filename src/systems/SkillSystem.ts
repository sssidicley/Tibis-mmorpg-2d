import { Player } from "../types/index.js";

export interface Skill {
  id: string;
  name: string;
  category: "combat" | "defense" | "magic" | "utility";
  level: number;
  maxLevel: number;
  currentLevel: number;
  experience: number;
  experienceToNextLevel: number;
  baseBonus: number;
  bonusPerLevel: number;
}

export class SkillSystem {
  private skillDefinitions: Map<string, Skill> = new Map();
  private playerSkills: Map<string, Map<string, Skill>> = new Map();

  createSkill(
    id: string,
    name: string,
    category: "combat" | "defense" | "magic" | "utility",
    maxLevel: number = 100,
    baseBonus: number = 1,
    bonusPerLevel: number = 0.5
  ): Skill {
    const skill: Skill = {
      id,
      name,
      category,
      level: 1,
      maxLevel,
      currentLevel: 1,
      experience: 0,
      experienceToNextLevel: 100,
      baseBonus,
      bonusPerLevel
    };

    this.skillDefinitions.set(id, skill);
    return skill;
  }

  initializePlayerSkills(playerId: string) {
    const playerSkills = new Map<string, Skill>();

    for (const [skillId, skillDef] of this.skillDefinitions.entries()) {
      playerSkills.set(skillId, { ...skillDef });
    }

    this.playerSkills.set(playerId, playerSkills);
  }

  addSkillExperience(playerId: string, skillId: string, amount: number): number {
    let skills = this.playerSkills.get(playerId);
    if (!skills) {
      this.initializePlayerSkills(playerId);
      skills = this.playerSkills.get(playerId)!;
    }

    const skill = skills.get(skillId);
    if (!skill) return 0;

    let levelsGained = 0;
    skill.experience += amount;

    while (skill.experience >= skill.experienceToNextLevel && skill.currentLevel < skill.maxLevel) {
      skill.experience -= skill.experienceToNextLevel;
      skill.currentLevel++;
      skill.experienceToNextLevel = Math.floor(100 * Math.pow(1.1, skill.currentLevel - 1));
      levelsGained++;
    }

    return levelsGained;
  }

  getSkillLevel(playerId: string, skillId: string): number {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return 0;

    const skill = skills.get(skillId);
    return skill ? skill.currentLevel : 0;
  }

  getSkillBonus(playerId: string, skillId: string): number {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return 0;

    const skill = skills.get(skillId);
    if (!skill) return 0;

    return skill.baseBonus + (skill.currentLevel - 1) * skill.bonusPerLevel;
  }

  getPlayerSkills(playerId: string): Skill[] {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return [];

    return Array.from(skills.values());
  }

  getSkillsByCategory(playerId: string, category: string): Skill[] {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return [];

    return Array.from(skills.values()).filter(s => s.category === category);
  }

  getSkillProgress(playerId: string, skillId: string): { current: number; next: number } {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return { current: 0, next: 0 };

    const skill = skills.get(skillId);
    if (!skill) return { current: 0, next: 0 };

    const progress = skill.experience / skill.experienceToNextLevel;
    return {
      current: skill.experience,
      next: skill.experienceToNextLevel
    };
  }

  resetSkill(playerId: string, skillId: string): boolean {
    const skills = this.playerSkills.get(playerId);
    if (!skills) return false;

    const skill = skills.get(skillId);
    if (!skill) return false;

    skill.currentLevel = 1;
    skill.experience = 0;
    skill.experienceToNextLevel = 100;

    return true;
  }

  getAverageSkillLevel(playerId: string): number {
    const skills = this.playerSkills.get(playerId);
    if (!skills || skills.size === 0) return 0;

    const total = Array.from(skills.values()).reduce((sum, s) => sum + s.currentLevel, 0);
    return total / skills.size;
  }

  createDefaultSkills() {
    // Combat Skills
    this.createSkill("sword", "Sword Mastery", "combat", 100, 5, 0.3);
    this.createSkill("axe", "Axe Mastery", "combat", 100, 6, 0.35);
    this.createSkill("bow", "Bow Mastery", "combat", 100, 4, 0.25);
    this.createSkill("unarmed", "Unarmed Combat", "combat", 100, 3, 0.2);

    // Defense Skills
    this.createSkill("armor", "Armor Knowledge", "defense", 100, 3, 0.2);
    this.createSkill("dodge", "Dodge", "defense", 100, 2, 0.15);
    this.createSkill("shield", "Shield Mastery", "defense", 100, 4, 0.25);

    // Magic Skills
    this.createSkill("fire_magic", "Fire Magic", "magic", 100, 4, 0.25);
    this.createSkill("frost_magic", "Frost Magic", "magic", 100, 4, 0.25);
    this.createSkill("nature_magic", "Nature Magic", "magic", 100, 3, 0.2);
    this.createSkill("dark_magic", "Dark Magic", "magic", 100, 5, 0.3);

    // Utility Skills
    this.createSkill("fishing", "Fishing", "utility", 100, 1, 0.1);
    this.createSkill("mining", "Mining", "utility", 100, 1, 0.1);
    this.createSkill("cooking", "Cooking", "utility", 100, 1, 0.1);
    this.createSkill("crafting", "Crafting", "utility", 100, 2, 0.15);
  }
}

export class PerkSystem {
  private perks: Map<string, Perk> = new Map();
  private playerPerks: Map<string, Set<string>> = new Map();

  createPerk(id: string, name: string, description: string, requirements: { skillId: string; level: number }[]): Perk {
    const perk: Perk = {
      id,
      name,
      description,
      requirements
    };

    this.perks.set(id, perk);
    return perk;
  }

  unlockPerk(playerId: string, perkId: string, skills: Map<string, any>): boolean {
    const perk = this.perks.get(perkId);
    if (!perk) return false;

    for (const req of perk.requirements) {
      const skill = skills.get(req.skillId);
      if (!skill || skill.currentLevel < req.level) {
        return false;
      }
    }

    let playerPerks = this.playerPerks.get(playerId);
    if (!playerPerks) {
      playerPerks = new Set();
      this.playerPerks.set(playerId, playerPerks);
    }

    playerPerks.add(perkId);
    return true;
  }

  hasPerk(playerId: string, perkId: string): boolean {
    const perks = this.playerPerks.get(playerId);
    return perks ? perks.has(perkId) : false;
  }

  getPlayerPerks(playerId: string): Perk[] {
    const perkIds = this.playerPerks.get(playerId);
    if (!perkIds) return [];

    return Array.from(perkIds)
      .map(id => this.perks.get(id))
      .filter((p): p is Perk => p !== undefined);
  }

  getPerkBonus(playerId: string, category: string): number {
    const perks = this.getPlayerPerks(playerId);
    let bonus = 0;

    for (const perk of perks) {
      if (perk.id.includes(category)) {
        bonus += 0.1;
      }
    }

    return bonus;
  }
}

interface Perk {
  id: string;
  name: string;
  description: string;
  requirements: { skillId: string; level: number }[];
}
