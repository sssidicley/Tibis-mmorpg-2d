import { Player } from "../types/index.js";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: "combat" | "exploration" | "social" | "progression" | "special";
  icon: string;
  rewardExperience: number;
  rewardGold: number;
  difficulty: "easy" | "medium" | "hard" | "legendary";
  hidden: boolean;
}

export interface PlayerAchievementProgress {
  achievementId: string;
  unlockedAt?: number;
  progress: number;
  goal: number;
}

export class AchievementSystem {
  private achievements: Map<string, Achievement> = new Map();
  private playerProgress: Map<string, Map<string, PlayerAchievementProgress>> = new Map();
  private unlockedAchievements: Map<string, Set<string>> = new Map();

  createAchievement(
    id: string,
    name: string,
    description: string,
    category: "combat" | "exploration" | "social" | "progression" | "special",
    rewardExperience: number = 0,
    rewardGold: number = 0,
    difficulty: "easy" | "medium" | "hard" | "legendary" = "medium",
    hidden: boolean = false
  ): Achievement {
    const achievement: Achievement = {
      id,
      name,
      description,
      category,
      icon: id,
      rewardExperience,
      rewardGold,
      difficulty,
      hidden
    };

    this.achievements.set(id, achievement);
    return achievement;
  }

  initializePlayerAchievements(playerId: string) {
    const progressMap = new Map<string, PlayerAchievementProgress>();

    for (const [achievementId, _] of this.achievements.entries()) {
      progressMap.set(achievementId, {
        achievementId,
        progress: 0,
        goal: 1
      });
    }

    this.playerProgress.set(playerId, progressMap);
    this.unlockedAchievements.set(playerId, new Set());
  }

  updateProgress(playerId: string, achievementId: string, amount: number = 1): boolean {
    let progress = this.playerProgress.get(playerId);
    if (!progress) {
      this.initializePlayerAchievements(playerId);
      progress = this.playerProgress.get(playerId)!;
    }

    const achievementProgress = progress.get(achievementId);
    if (!achievementProgress) return false;

    achievementProgress.progress += amount;

    if (achievementProgress.progress >= achievementProgress.goal) {
      this.unlockAchievement(playerId, achievementId);
      return true;
    }

    return false;
  }

  unlockAchievement(playerId: string, achievementId: string): boolean {
    let unlocked = this.unlockedAchievements.get(playerId);
    if (!unlocked) {
      unlocked = new Set();
      this.unlockedAchievements.set(playerId, unlocked);
    }

    if (unlocked.has(achievementId)) return false;

    const progress = this.playerProgress.get(playerId);
    if (progress) {
      const achievementProgress = progress.get(achievementId);
      if (achievementProgress) {
        achievementProgress.unlockedAt = Date.now();
      }
    }

    unlocked.add(achievementId);
    return true;
  }

  hasAchievement(playerId: string, achievementId: string): boolean {
    const unlocked = this.unlockedAchievements.get(playerId);
    return unlocked ? unlocked.has(achievementId) : false;
  }

  getUnlockedAchievements(playerId: string): Achievement[] {
    const unlocked = this.unlockedAchievements.get(playerId);
    if (!unlocked) return [];

    return Array.from(unlocked)
      .map(id => this.achievements.get(id))
      .filter((a): a is Achievement => a !== undefined);
  }

  getAllAchievements(): Achievement[] {
    return Array.from(this.achievements.values());
  }

  getAchievementsByCategory(category: string): Achievement[] {
    return Array.from(this.achievements.values()).filter(a => a.category === category);
  }

  getPlayerProgress(playerId: string, achievementId: string): PlayerAchievementProgress | undefined {
    const progress = this.playerProgress.get(playerId);
    return progress ? progress.get(achievementId) : undefined;
  }

  getCompletionPercentage(playerId: string): number {
    const unlocked = this.unlockedAchievements.get(playerId);
    if (!unlocked || this.achievements.size === 0) return 0;

    return (unlocked.size / this.achievements.size) * 100;
  }

  getAchievementStats(playerId: string) {
    const unlocked = this.unlockedAchievements.get(playerId);
    const unlockedCount = unlocked ? unlocked.size : 0;
    const totalCount = this.achievements.size;

    let totalExperience = 0;
    let totalGold = 0;

    for (const achievementId of (unlocked || [])) {
      const achievement = this.achievements.get(achievementId);
      if (achievement) {
        totalExperience += achievement.rewardExperience;
        totalGold += achievement.rewardGold;
      }
    }

    return {
      unlockedCount,
      totalCount,
      completionPercentage: (unlockedCount / totalCount) * 100,
      totalRewardExperience: totalExperience,
      totalRewardGold: totalGold
    };
  }

  createDefaultAchievements() {
    // Combat Achievements
    this.createAchievement(
      "first_blood",
      "First Blood",
      "Defeat your first monster",
      "combat",
      100,
      50,
      "easy"
    );

    this.createAchievement(
      "monster_slayer",
      "Monster Slayer",
      "Defeat 100 monsters",
      "combat",
      500,
      300,
      "medium"
    );

    this.createAchievement(
      "boss_killer",
      "Boss Killer",
      "Defeat a boss monster",
      "combat",
      1000,
      500,
      "hard"
    );

    // Progression Achievements
    this.createAchievement(
      "level_10",
      "Rising Star",
      "Reach level 10",
      "progression",
      200,
      100,
      "easy"
    );

    this.createAchievement(
      "level_50",
      "Legendary",
      "Reach level 50",
      "progression",
      1000,
      500,
      "medium"
    );

    this.createAchievement(
      "level_100",
      "Immortal",
      "Reach level 100 and unlock your profession",
      "progression",
      5000,
      2500,
      "hard"
    );

    this.createAchievement(
      "level_200",
      "Deity",
      "Reach the maximum level 200",
      "progression",
      10000,
      5000,
      "legendary",
      false
    );

    // Exploration Achievements
    this.createAchievement(
      "explorer",
      "Explorer",
      "Visit all maps",
      "exploration",
      300,
      200,
      "medium"
    );

    this.createAchievement(
      "treasure_hunter",
      "Treasure Hunter",
      "Find 50 rare items",
      "exploration",
      500,
      300,
      "medium"
    );

    // Special Achievements
    this.createAchievement(
      "first_quest",
      "Quest Master",
      "Complete your first quest",
      "special",
      150,
      100,
      "easy"
    );

    this.createAchievement(
      "quest_completionist",
      "Completionist",
      "Complete 50 quests",
      "special",
      2000,
      1000,
      "hard"
    );

    this.createAchievement(
      "wealthy",
      "Wealthy",
      "Accumulate 1,000,000 gold",
      "progression",
      1000,
      1000,
      "medium"
    );
  }
}
