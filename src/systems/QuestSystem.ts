import { Quest, QuestObjective, QuestReward, Equipment } from "../types/index.js";

interface PlayerQuestProgress {
  questId: string;
  objectives: Map<number, number>;
  status: "active" | "completed" | "abandoned";
  startTime: number;
  completionTime?: number;
}

export class QuestSystem {
  private quests: Map<string, Quest> = new Map();
  private playerProgress: Map<string, PlayerQuestProgress[]> = new Map();

  createQuest(id: string, name: string, description: string, level: number): Quest {
    const quest: Quest = {
      id,
      name,
      description,
      objectives: [],
      rewards: {
        experience: 0,
        items: [],
        gold: 0
      },
      level
    };

    this.quests.set(id, quest);
    return quest;
  }

  addObjective(questId: string, objective: QuestObjective) {
    const quest = this.quests.get(questId);
    if (quest) {
      quest.objectives.push(objective);
    }
  }

  setReward(questId: string, reward: QuestReward) {
    const quest = this.quests.get(questId);
    if (quest) {
      quest.rewards = reward;
    }
  }

  getQuest(id: string): Quest | undefined {
    return this.quests.get(id);
  }

  startQuest(playerId: string, questId: string): boolean {
    const quest = this.quests.get(questId);
    if (!quest) return false;

    if (!this.playerProgress.has(playerId)) {
      this.playerProgress.set(playerId, []);
    }

    const playerQuests = this.playerProgress.get(playerId)!;

    if (playerQuests.some(p => p.questId === questId && p.status === "active")) {
      return false;
    }

    const progress: PlayerQuestProgress = {
      questId,
      objectives: new Map(),
      status: "active",
      startTime: Date.now()
    };

    for (let i = 0; i < quest.objectives.length; i++) {
      progress.objectives.set(i, 0);
    }

    playerQuests.push(progress);
    return true;
  }

  updateObjective(playerId: string, questId: string, objectiveIndex: number, value: number): boolean {
    const playerQuests = this.playerProgress.get(playerId);
    if (!playerQuests) return false;

    const questProgress = playerQuests.find(p => p.questId === questId && p.status === "active");
    if (!questProgress) return false;

    const quest = this.quests.get(questId);
    if (!quest || objectiveIndex >= quest.objectives.length) return false;

    const objective = quest.objectives[objectiveIndex];
    const currentValue = questProgress.objectives.get(objectiveIndex) || 0;
    const newValue = Math.min(currentValue + value, objective.quantity);

    questProgress.objectives.set(objectiveIndex, newValue);

    if (this.isQuestComplete(questId, questProgress)) {
      questProgress.status = "completed";
      questProgress.completionTime = Date.now();
      return true;
    }

    return false;
  }

  private isQuestComplete(questId: string, progress: PlayerQuestProgress): boolean {
    const quest = this.quests.get(questId);
    if (!quest) return false;

    for (let i = 0; i < quest.objectives.length; i++) {
      const currentValue = progress.objectives.get(i) || 0;
      if (currentValue < quest.objectives[i].quantity) {
        return false;
      }
    }

    return true;
  }

  getPlayerQuests(playerId: string): PlayerQuestProgress[] {
    return this.playerProgress.get(playerId) || [];
  }

  getActiveQuests(playerId: string): Quest[] {
    const playerQuests = this.playerProgress.get(playerId) || [];
    const activeQuestIds = playerQuests
      .filter(p => p.status === "active")
      .map(p => p.questId);

    return activeQuestIds
      .map(id => this.quests.get(id))
      .filter((q): q is Quest => q !== undefined);
  }

  getCompletedQuests(playerId: string): Quest[] {
    const playerQuests = this.playerProgress.get(playerId) || [];
    const completedQuestIds = playerQuests
      .filter(p => p.status === "completed")
      .map(p => p.questId);

    return completedQuestIds
      .map(id => this.quests.get(id))
      .filter((q): q is Quest => q !== undefined);
  }

  completeQuest(playerId: string, questId: string): QuestReward | null {
    const playerQuests = this.playerProgress.get(playerId);
    if (!playerQuests) return null;

    const questProgress = playerQuests.find(p => p.questId === questId && p.status === "completed");
    if (!questProgress) return null;

    const quest = this.quests.get(questId);
    if (!quest) return null;

    questProgress.status = "completed";
    return quest.rewards;
  }

  abandonQuest(playerId: string, questId: string): boolean {
    const playerQuests = this.playerProgress.get(playerId);
    if (!playerQuests) return false;

    const questProgress = playerQuests.find(p => p.questId === questId && p.status === "active");
    if (!questProgress) return false;

    questProgress.status = "abandoned";
    return true;
  }

  createDefaultKillQuest(id: string, monsterName: string, quantity: number, level: number): Quest {
    const quest = this.createQuest(
      id,
      `Slay ${quantity} ${monsterName}s`,
      `The realm needs your help. Please slay ${quantity} ${monsterName}s.`,
      level
    );

    this.addObjective(quest.id, {
      type: "kill",
      target: monsterName,
      quantity
    });

    this.setReward(quest.id, {
      experience: level * level * 100,
      items: [],
      gold: level * 50
    });

    return quest;
  }

  createDefaultCollectQuest(
    id: string,
    itemName: string,
    quantity: number,
    level: number,
    reward?: Equipment
  ): Quest {
    const quest = this.createQuest(
      id,
      `Collect ${quantity} ${itemName}`,
      `I need ${quantity} ${itemName}. Can you help me find them?`,
      level
    );

    this.addObjective(quest.id, {
      type: "collect",
      target: itemName,
      quantity
    });

    const rewards: QuestReward = {
      experience: level * level * 80,
      items: reward ? [reward] : [],
      gold: level * 30
    };

    this.setReward(quest.id, rewards);
    return quest;
  }

  getQuestProgress(playerId: string, questId: string): PlayerQuestProgress | undefined {
    const playerQuests = this.playerProgress.get(playerId);
    return playerQuests?.find(p => p.questId === questId);
  }
}
