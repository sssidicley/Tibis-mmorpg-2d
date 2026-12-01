import { PlayerClass, Spell, Equipment, PlayerStats } from "../types/index.js";

export const CLASS_DEFINITIONS = {
  [PlayerClass.KNIGHT]: {
    name: "Knight",
    description: "Master of melee combat and heavy armor",
    baseStats: {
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
    startingSpells: ["slash", "protect", "holy-strike"],
    professionUpgrade: {
      level: 100,
      newSpells: ["execute", "divine-shield", "counter-attack"]
    }
  },
  [PlayerClass.PALADIN]: {
    name: "Paladin",
    description: "Holy warrior balancing offense and healing",
    baseStats: {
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
    startingSpells: ["smite", "heal-light", "bless"],
    professionUpgrade: {
      level: 100,
      newSpells: ["resurrection", "holy-aura", "divine-judgment"]
    }
  },
  [PlayerClass.DRUID]: {
    name: "Druid",
    description: "Nature guardian with healing and crowd control",
    baseStats: {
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
    startingSpells: ["nature-bolt", "heal-major", "entangle"],
    professionUpgrade: {
      level: 100,
      newSpells: ["forest-wrath", "mass-heal", "roots-of-ancients"]
    }
  },
  [PlayerClass.SORCERER]: {
    name: "Sorcerer",
    description: "Master of destructive arcane magic",
    baseStats: {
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
    startingSpells: ["fireball", "frostbolt", "arcane-missile"],
    professionUpgrade: {
      level: 100,
      newSpells: ["meteor-storm", "time-warp", "spell-amplification"]
    }
  },
  [PlayerClass.RANGER]: {
    name: "Ranger",
    description: "Swift archer with precision strikes",
    baseStats: {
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
    startingSpells: ["arrow-shot", "aimed-strike", "multishot"],
    professionUpgrade: {
      level: 100,
      newSpells: ["meteor-strike", "piercing-arrow", "rain-of-arrows"]
    }
  },
  [PlayerClass.NECROMANCER]: {
    name: "Necromancer",
    description: "Dark caster commanding death and undeath",
    baseStats: {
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
    },
    startingSpells: ["death-bolt", "drain-life", "bone-armor"],
    professionUpgrade: {
      level: 100,
      newSpells: ["death-coil", "raise-undead", "soul-rend"]
    }
  }
};

export const SPELL_LIBRARY: Record<string, Spell> = {
  slash: {
    id: "slash",
    name: "Slash",
    description: "A basic melee attack",
    classes: [PlayerClass.KNIGHT, PlayerClass.PALADIN, PlayerClass.RANGER],
    level: 1,
    manaCost: 0,
    cooldown: 1,
    range: 2,
    castTime: 0.5,
    effect: {
      type: "damage",
      value: 10
    },
    visualEffect: {
      type: "slash",
      duration: 0.3,
      color: "#FF6347",
      particles: 10,
      scale: 1
    }
  },

  fireball: {
    id: "fireball",
    name: "Fireball",
    description: "Cast a fiery projectile that explodes on impact",
    classes: [PlayerClass.SORCERER, PlayerClass.DRUID],
    level: 5,
    manaCost: 25,
    cooldown: 3,
    range: 20,
    castTime: 1,
    effect: {
      type: "damage",
      value: 35,
      area: 3
    },
    visualEffect: {
      type: "fireball",
      duration: 1,
      color: "#FF4500",
      particles: 50,
      scale: 2
    }
  },

  heal_light: {
    id: "heal-light",
    name: "Light Heal",
    description: "Restore a small amount of health",
    classes: [PlayerClass.PALADIN, PlayerClass.DRUID],
    level: 3,
    manaCost: 20,
    cooldown: 2,
    range: 10,
    castTime: 1,
    effect: {
      type: "heal",
      value: 25
    },
    visualEffect: {
      type: "heal",
      duration: 0.8,
      color: "#90EE90",
      particles: 20,
      scale: 1
    }
  },

  bless: {
    id: "bless",
    name: "Bless",
    description: "Increase target's armor temporarily",
    classes: [PlayerClass.PALADIN, PlayerClass.KNIGHT],
    level: 8,
    manaCost: 30,
    cooldown: 4,
    range: 15,
    castTime: 1.5,
    effect: {
      type: "buff",
      value: 15,
      duration: 30
    },
    visualEffect: {
      type: "buff",
      duration: 1,
      color: "#FFD700",
      particles: 30,
      scale: 1.5
    }
  },

  frostbolt: {
    id: "frostbolt",
    name: "Frostbolt",
    description: "Freeze enemies in place temporarily",
    classes: [PlayerClass.SORCERER],
    level: 6,
    manaCost: 20,
    cooldown: 2.5,
    range: 15,
    castTime: 0.8,
    effect: {
      type: "crowd-control",
      value: 2,
      duration: 5
    },
    visualEffect: {
      type: "frost",
      duration: 0.6,
      color: "#00BFFF",
      particles: 25,
      scale: 1.2
    }
  },

  multishot: {
    id: "multishot",
    name: "Multishot",
    description: "Fire multiple arrows at enemies",
    classes: [PlayerClass.RANGER],
    level: 10,
    manaCost: 15,
    cooldown: 2,
    range: 18,
    castTime: 0.6,
    effect: {
      type: "damage",
      value: 20,
      area: 2
    },
    visualEffect: {
      type: "arrows",
      duration: 0.5,
      color: "#8B4513",
      particles: 40,
      scale: 1
    }
  },

  drain_life: {
    id: "drain-life",
    name: "Drain Life",
    description: "Steal health from target",
    classes: [PlayerClass.NECROMANCER],
    level: 8,
    manaCost: 25,
    cooldown: 3,
    range: 12,
    castTime: 1.2,
    effect: {
      type: "damage",
      value: 30
    },
    visualEffect: {
      type: "drain",
      duration: 0.8,
      color: "#8B008B",
      particles: 35,
      scale: 1.5
    }
  },

  meteor_storm: {
    id: "meteor-storm",
    name: "Meteor Storm",
    description: "Call meteors from the sky",
    classes: [PlayerClass.SORCERER],
    level: 100,
    professionLevel: 100,
    manaCost: 100,
    cooldown: 10,
    range: 25,
    castTime: 3,
    effect: {
      type: "damage",
      value: 150,
      area: 5
    },
    visualEffect: {
      type: "meteor",
      duration: 2,
      color: "#FF6347",
      particles: 100,
      scale: 3
    }
  },

  divine_shield: {
    id: "divine-shield",
    name: "Divine Shield",
    description: "Create an impenetrable magical barrier",
    classes: [PlayerClass.PALADIN, PlayerClass.KNIGHT],
    level: 100,
    professionLevel: 100,
    manaCost: 80,
    cooldown: 15,
    range: 0,
    castTime: 1.5,
    effect: {
      type: "buff",
      value: 100,
      duration: 10
    },
    visualEffect: {
      type: "shield",
      duration: 1.5,
      color: "#FFD700",
      particles: 80,
      scale: 2
    }
  }
};

export const EQUIPMENT_LIBRARY: Record<string, Equipment> = {
  knight_starter_sword: {
    id: "knight_starter_sword",
    name: "Iron Sword",
    type: "mainhand",
    classes: [PlayerClass.KNIGHT, PlayerClass.PALADIN],
    level: 1,
    rarity: "common",
    stats: {
      health: 10,
      mana: 0,
      stamina: 5,
      strength: 8,
      dexterity: 2,
      vitality: 0,
      intelligence: 0,
      wisdom: 0,
      armor: 0,
      magicResistance: 0
    }
  },

  knight_plate_armor: {
    id: "knight_plate_armor",
    name: "Iron Plate Armor",
    type: "chest",
    classes: [PlayerClass.KNIGHT],
    level: 1,
    rarity: "common",
    stats: {
      health: 20,
      mana: 0,
      stamina: 0,
      strength: 0,
      dexterity: 0,
      vitality: 5,
      intelligence: 0,
      wisdom: 0,
      armor: 15,
      magicResistance: 2
    }
  },

  sorcerer_staff: {
    id: "sorcerer_staff",
    name: "Apprentice Staff",
    type: "mainhand",
    classes: [PlayerClass.SORCERER, PlayerClass.DRUID, PlayerClass.NECROMANCER],
    level: 1,
    rarity: "common",
    stats: {
      health: 0,
      mana: 15,
      stamina: 0,
      strength: 0,
      dexterity: 0,
      vitality: 0,
      intelligence: 10,
      wisdom: 5,
      armor: 0,
      magicResistance: 5
    }
  },

  ranger_bow: {
    id: "ranger_bow",
    name: "Wooden Bow",
    type: "mainhand",
    classes: [PlayerClass.RANGER],
    level: 1,
    rarity: "common",
    stats: {
      health: 5,
      mana: 0,
      stamina: 10,
      strength: 4,
      dexterity: 10,
      vitality: 0,
      intelligence: 0,
      wisdom: 0,
      armor: 0,
      magicResistance: 0
    }
  },

  leather_armor_light: {
    id: "leather_armor_light",
    name: "Leather Armor",
    type: "chest",
    classes: [PlayerClass.RANGER, PlayerClass.DRUID, PlayerClass.SORCERER],
    level: 1,
    rarity: "common",
    stats: {
      health: 10,
      mana: 0,
      stamina: 5,
      strength: 0,
      dexterity: 5,
      vitality: 2,
      intelligence: 0,
      wisdom: 0,
      armor: 8,
      magicResistance: 3
    }
  },

  knight_shield: {
    id: "knight_shield",
    name: "Iron Shield",
    type: "offhand",
    classes: [PlayerClass.KNIGHT, PlayerClass.PALADIN],
    level: 1,
    rarity: "common",
    stats: {
      health: 15,
      mana: 0,
      stamina: 0,
      strength: 0,
      dexterity: 0,
      vitality: 5,
      intelligence: 0,
      wisdom: 0,
      armor: 20,
      magicResistance: 5
    }
  },

  rare_dragon_sword: {
    id: "rare_dragon_sword",
    name: "Dragon Slayer Sword",
    type: "mainhand",
    classes: [PlayerClass.KNIGHT, PlayerClass.PALADIN],
    level: 50,
    rarity: "rare",
    stats: {
      health: 40,
      mana: 10,
      stamina: 20,
      strength: 30,
      dexterity: 10,
      vitality: 15,
      intelligence: 5,
      wisdom: 5,
      armor: 5,
      magicResistance: 10
    },
    spellBonus: {
      spellId: "divine-judgment",
      cooldownReduction: 0.2,
      damageBonus: 0.3
    }
  },

  epic_arcane_staff: {
    id: "epic_arcane_staff",
    name: "Arcane Staff of Eternity",
    type: "mainhand",
    classes: [PlayerClass.SORCERER],
    level: 80,
    rarity: "epic",
    stats: {
      health: 20,
      mana: 80,
      stamina: 10,
      strength: 5,
      dexterity: 10,
      vitality: 10,
      intelligence: 50,
      wisdom: 30,
      armor: 5,
      magicResistance: 30
    },
    spellBonus: {
      spellId: "meteor-storm",
      cooldownReduction: 0.3,
      damageBonus: 0.5
    }
  }
};
