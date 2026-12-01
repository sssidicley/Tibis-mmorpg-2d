import { Equipment, PlayerStats, PlayerClass, Player } from "../types/index.js";

interface EquipmentSet {
  head?: Equipment;
  chest?: Equipment;
  legs?: Equipment;
  feet?: Equipment;
  hands?: Equipment;
  back?: Equipment;
  mainhand?: Equipment;
  offhand?: Equipment;
}

export class EquipmentEngine {
  private equipmentDatabase: Map<string, Equipment> = new Map();
  private classEquipment: Map<PlayerClass, Equipment[]> = new Map();

  constructor() {
    this.initializeEquipmentSlots();
  }

  private initializeEquipmentSlots() {
    Object.values(PlayerClass).forEach(playerClass => {
      this.classEquipment.set(playerClass, []);
    });
  }

  createEquipment(equipment: Equipment) {
    this.equipmentDatabase.set(equipment.id, equipment);
    for (const playerClass of equipment.classes) {
      const classEquips = this.classEquipment.get(playerClass) || [];
      classEquips.push(equipment);
      this.classEquipment.set(playerClass, classEquips);
    }
  }

  getEquipment(id: string): Equipment | undefined {
    return this.equipmentDatabase.get(id);
  }

  getEquipmentForClass(playerClass: PlayerClass, level: number): Equipment[] {
    const equipment = this.classEquipment.get(playerClass) || [];
    return equipment
      .filter(e => e.level <= level)
      .sort((a, b) => a.level - b.level);
  }

  getEquipmentBySlot(playerClass: PlayerClass, slot: Equipment["type"], level: number): Equipment[] {
    return this.getEquipmentForClass(playerClass, level)
      .filter(e => e.type === slot);
  }

  canEquip(player: Player, equipment: Equipment): boolean {
    if (!equipment.classes.includes(player.class)) {
      return false;
    }

    if (equipment.level > player.level) {
      return false;
    }

    return true;
  }

  equip(player: Player, equipment: Equipment): boolean {
    if (!this.canEquip(player, equipment)) {
      return false;
    }

    player.equipment[equipment.type] = equipment;
    return true;
  }

  unequip(player: Player, slot: Equipment["type"]): Equipment | undefined {
    const equipment = player.equipment[slot];
    if (equipment) {
      delete player.equipment[slot];
      return equipment;
    }
    return undefined;
  }

  calculateTotalStats(player: Player): PlayerStats {
    const baseStats = this.getBaseStats(player.class);
    const levelBonus = this.getLevelBonus(player.level);

    let totalStats: PlayerStats = {
      health: baseStats.health + levelBonus.health,
      mana: baseStats.mana + levelBonus.mana,
      stamina: baseStats.stamina + levelBonus.stamina,
      strength: baseStats.strength + levelBonus.strength,
      dexterity: baseStats.dexterity + levelBonus.dexterity,
      vitality: baseStats.vitality + levelBonus.vitality,
      intelligence: baseStats.intelligence + levelBonus.intelligence,
      wisdom: baseStats.wisdom + levelBonus.wisdom,
      armor: baseStats.armor + levelBonus.armor,
      magicResistance: baseStats.magicResistance + levelBonus.magicResistance
    };

    for (const equipment of Object.values(player.equipment)) {
      if (equipment) {
        totalStats = this.addStats(totalStats, equipment.stats);
      }
    }

    return totalStats;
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

  private getBaseStats(playerClass: PlayerClass): PlayerStats {
    const baseStats: Record<PlayerClass, PlayerStats> = {
      [PlayerClass.KNIGHT]: {
        health: 150,
        mana: 50,
        stamina: 100,
        strength: 25,
        dexterity: 15,
        vitality: 20,
        intelligence: 5,
        wisdom: 10,
        armor: 15,
        magicResistance: 5
      },
      [PlayerClass.PALADIN]: {
        health: 120,
        mana: 80,
        stamina: 90,
        strength: 20,
        dexterity: 15,
        vitality: 18,
        intelligence: 10,
        wisdom: 15,
        armor: 12,
        magicResistance: 10
      },
      [PlayerClass.DRUID]: {
        health: 90,
        mana: 120,
        stamina: 70,
        strength: 10,
        dexterity: 15,
        vitality: 12,
        intelligence: 18,
        wisdom: 20,
        armor: 5,
        magicResistance: 15
      },
      [PlayerClass.SORCERER]: {
        health: 70,
        mana: 150,
        stamina: 60,
        strength: 5,
        dexterity: 15,
        vitality: 8,
        intelligence: 25,
        wisdom: 18,
        armor: 2,
        magicResistance: 12
      },
      [PlayerClass.RANGER]: {
        health: 100,
        mana: 60,
        stamina: 110,
        strength: 18,
        dexterity: 25,
        vitality: 14,
        intelligence: 10,
        wisdom: 12,
        armor: 8,
        magicResistance: 8
      },
      [PlayerClass.NECROMANCER]: {
        health: 95,
        mana: 110,
        stamina: 75,
        strength: 12,
        dexterity: 15,
        vitality: 13,
        intelligence: 20,
        wisdom: 15,
        armor: 6,
        magicResistance: 18
      }
    };

    return baseStats[playerClass];
  }

  private getLevelBonus(level: number): PlayerStats {
    return {
      health: level * 5,
      mana: level * 2,
      stamina: level * 3,
      strength: level * 0.5,
      dexterity: level * 0.5,
      vitality: level * 0.4,
      intelligence: level * 0.5,
      wisdom: level * 0.4,
      armor: level * 0.3,
      magicResistance: level * 0.25
    };
  }

  getArmorReduction(totalArmor: number): number {
    return Math.min(70, totalArmor / 2);
  }

  getMagicResistanceReduction(totalMagicResistance: number): number {
    return Math.min(50, totalMagicResistance / 3);
  }
}
