import { Monster, PlayerStats } from "../types/index.js";

export const MONSTER_DEFINITIONS = {
  goblin: {
    name: "Goblin",
    baseLevel: 5,
    baseHealth: 40,
    baseStats: {
      health: 40,
      mana: 10,
      stamina: 50,
      strength: 8,
      dexterity: 10,
      vitality: 6,
      intelligence: 3,
      wisdom: 3,
      armor: 2,
      magicResistance: 1
    },
    experience: 50,
    rarity: "common" as const,
    loot: [
      { itemId: "gold", chance: 100, min: 10, max: 30 },
      { itemId: "leather_armor", chance: 20, min: 1, max: 1 }
    ]
  },

  orc: {
    name: "Orc",
    baseLevel: 15,
    baseHealth: 100,
    baseStats: {
      health: 100,
      mana: 20,
      stamina: 80,
      strength: 20,
      dexterity: 10,
      vitality: 15,
      intelligence: 5,
      wisdom: 5,
      armor: 8,
      magicResistance: 2
    },
    experience: 200,
    rarity: "common" as const,
    loot: [
      { itemId: "gold", chance: 100, min: 50, max: 100 },
      { itemId: "orc_sword", chance: 15, min: 1, max: 1 },
      { itemId: "mana_potion", chance: 30, min: 1, max: 2 }
    ]
  },

  skeletal_warrior: {
    name: "Skeletal Warrior",
    baseLevel: 25,
    baseHealth: 150,
    baseStats: {
      health: 150,
      mana: 30,
      stamina: 100,
      strength: 25,
      dexterity: 15,
      vitality: 18,
      intelligence: 8,
      wisdom: 8,
      armor: 15,
      magicResistance: 5
    },
    experience: 400,
    rarity: "common" as const,
    loot: [
      { itemId: "gold", chance: 100, min: 100, max: 250 },
      { itemId: "bone_wand", chance: 20, min: 1, max: 1 },
      { itemId: "mana_potion", chance: 40, min: 2, max: 3 }
    ]
  },

  fire_elemental: {
    name: "Fire Elemental",
    baseLevel: 30,
    baseHealth: 120,
    baseStats: {
      health: 120,
      mana: 100,
      stamina: 60,
      strength: 15,
      dexterity: 12,
      vitality: 10,
      intelligence: 30,
      wisdom: 20,
      armor: 5,
      magicResistance: 25
    },
    experience: 500,
    rarity: "rare" as const,
    loot: [
      { itemId: "gold", chance: 100, min: 200, max: 400 },
      { itemId: "fire_staff", chance: 30, min: 1, max: 1 },
      { itemId: "ruby", chance: 25, min: 1, max: 2 }
    ]
  },

  ice_wizard: {
    name: "Ice Wizard",
    baseLevel: 35,
    baseHealth: 100,
    baseStats: {
      health: 100,
      mana: 150,
      stamina: 50,
      strength: 10,
      dexterity: 15,
      vitality: 8,
      intelligence: 35,
      wisdom: 25,
      armor: 3,
      magicResistance: 20
    },
    experience: 600,
    rarity: "rare" as const,
    loot: [
      { itemId: "gold", chance: 100, min: 300, max: 500 },
      { itemId: "ice_staff", chance: 35, min: 1, max: 1 },
      { itemId: "mana_crystal", chance: 30, min: 1, max: 2 }
    ]
  },

  shadow_knight: {
    name: "Shadow Knight",
    baseLevel: 50,
    baseHealth: 250,
    baseStats: {
      health: 250,
      mana: 80,
      stamina: 150,
      strength: 35,
      dexterity: 25,
      vitality: 25,
      intelligence: 15,
      wisdom: 12,
      armor: 25,
      magicResistance: 15
    },
    experience: 1000,
    rarity: "rare" as const,
    loot: [
      { itemId: "gold", chance: 100, min: 500, max: 800 },
      { itemId: "shadow_sword", chance: 25, min: 1, max: 1 },
      { itemId: "shadow_cloak", chance: 20, min: 1, max: 1 }
    ]
  },

  ancient_dragon: {
    name: "Ancient Dragon",
    baseLevel: 100,
    baseHealth: 1000,
    baseStats: {
      health: 1000,
      mana: 200,
      stamina: 300,
      strength: 60,
      dexterity: 40,
      vitality: 80,
      intelligence: 50,
      wisdom: 40,
      armor: 60,
      magicResistance: 50
    },
    experience: 5000,
    rarity: "boss" as const,
    loot: [
      { itemId: "gold", chance: 100, min: 2000, max: 5000 },
      { itemId: "dragon_scale", chance: 60, min: 3, max: 5 },
      { itemId: "dragon_sword", chance: 40, min: 1, max: 1 },
      { itemId: "legendary_scroll", chance: 20, min: 1, max: 2 }
    ]
  },

  lich_lord: {
    name: "Lich Lord",
    baseLevel: 120,
    baseHealth: 800,
    baseStats: {
      health: 800,
      mana: 300,
      stamina: 100,
      strength: 30,
      dexterity: 30,
      vitality: 40,
      intelligence: 70,
      wisdom: 60,
      armor: 30,
      magicResistance: 70
    },
    experience: 8000,
    rarity: "boss" as const,
    loot: [
      { itemId: "gold", chance: 100, min: 3000, max: 6000 },
      { itemId: "mana_crystal", chance: 100, min: 5, max: 10 },
      { itemId: "lich_staff", chance: 50, min: 1, max: 1 },
      { itemId: "soul_gem", chance: 30, min: 1, max: 3 }
    ]
  },

  void_beast: {
    name: "Void Beast",
    baseLevel: 150,
    baseHealth: 1200,
    baseStats: {
      health: 1200,
      mana: 400,
      stamina: 200,
      strength: 80,
      dexterity: 50,
      vitality: 100,
      intelligence: 60,
      wisdom: 50,
      armor: 70,
      magicResistance: 80
    },
    experience: 10000,
    rarity: "boss" as const,
    loot: [
      { itemId: "gold", chance: 100, min: 5000, max: 10000 },
      { itemId: "void_shard", chance: 80, min: 3, max: 7 },
      { itemId: "void_armor", chance: 40, min: 1, max: 1 },
      { itemId: "legendary_gem", chance: 30, min: 1, max: 2 }
    ]
  }
};

export const MONSTER_SPAWN_ZONES = {
  "island-1": [
    { monsterType: "goblin", density: 10, levelRange: { min: 1, max: 10 } },
    { monsterType: "orc", density: 5, levelRange: { min: 10, max: 25 } }
  ],
  "dungeon-1": [
    { monsterType: "skeletal_warrior", density: 8, levelRange: { min: 20, max: 35 } },
    { monsterType: "fire_elemental", density: 3, levelRange: { min: 25, max: 40 } }
  ],
  "dungeon-2": [
    { monsterType: "ice_wizard", density: 6, levelRange: { min: 30, max: 50 } },
    { monsterType: "shadow_knight", density: 4, levelRange: { min: 45, max: 60 } }
  ],
  "dragon-lair": [
    { monsterType: "ancient_dragon", density: 1, levelRange: { min: 90, max: 120 } }
  ],
  "lich-tomb": [
    { monsterType: "lich_lord", density: 1, levelRange: { min: 110, max: 140 } }
  ],
  "void-realm": [
    { monsterType: "void_beast", density: 1, levelRange: { min: 140, max: 200 } }
  ]
};

export function createMonsterFromDefinition(
  definition: typeof MONSTER_DEFINITIONS.goblin,
  level: number,
  position: { x: number; y: number }
): Monster {
  const levelFactor = level / definition.baseLevel;
  const health = Math.floor(definition.baseHealth * levelFactor);

  const stats: PlayerStats = {
    health: Math.floor(definition.baseStats.health * levelFactor),
    mana: Math.floor(definition.baseStats.mana * levelFactor),
    stamina: Math.floor(definition.baseStats.stamina * levelFactor),
    strength: Math.floor(definition.baseStats.strength * levelFactor),
    dexterity: Math.floor(definition.baseStats.dexterity * levelFactor),
    vitality: Math.floor(definition.baseStats.vitality * levelFactor),
    intelligence: Math.floor(definition.baseStats.intelligence * levelFactor),
    wisdom: Math.floor(definition.baseStats.wisdom * levelFactor),
    armor: Math.floor(definition.baseStats.armor * levelFactor),
    magicResistance: Math.floor(definition.baseStats.magicResistance * levelFactor)
  };

  const monster: Monster = {
    id: `${definition.name.toLowerCase()}-${Date.now()}`,
    name: definition.name,
    level,
    experience: Math.floor(definition.experience * levelFactor),
    health,
    maxHealth: health,
    stats,
    spells: [],
    loot: definition.loot.map(l => ({
      itemId: l.itemId,
      chance: l.chance,
      quantity: { min: l.min, max: l.max }
    })),
    rarity: definition.rarity,
    behavior: definition.rarity === "boss" ? "defensive" : "aggressive",
    position
  };

  return monster;
}
