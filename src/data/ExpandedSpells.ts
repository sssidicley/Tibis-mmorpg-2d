import { Spell, PlayerClass } from "../types/index.js";

export const EXPANDED_SPELLS: Record<string, Spell> = {
  // Knight Spells
  holy_strike: {
    id: "holy-strike",
    name: "Holy Strike",
    description: "Strike with divine power",
    classes: [PlayerClass.KNIGHT, PlayerClass.PALADIN],
    level: 20,
    manaCost: 15,
    cooldown: 2,
    range: 2,
    castTime: 0.8,
    effect: {
      type: "damage",
      value: 40,
      area: 1
    },
    visualEffect: {
      type: "divine",
      duration: 0.6,
      color: "#FFD700",
      particles: 20,
      scale: 1.2
    }
  },

  whirlwind_attack: {
    id: "whirlwind-attack",
    name: "Whirlwind Attack",
    description: "Spin and hit all nearby enemies",
    classes: [PlayerClass.KNIGHT, PlayerClass.RANGER],
    level: 35,
    manaCost: 40,
    cooldown: 5,
    range: 3,
    castTime: 1.2,
    effect: {
      type: "damage",
      value: 50,
      area: 5
    },
    visualEffect: {
      type: "whirlwind",
      duration: 1,
      color: "#FF6347",
      particles: 60,
      scale: 2
    }
  },

  // Paladin Spells
  holy_light: {
    id: "holy-light",
    name: "Holy Light",
    description: "Heal allies with divine power",
    classes: [PlayerClass.PALADIN],
    level: 15,
    manaCost: 35,
    cooldown: 3,
    range: 20,
    castTime: 1.5,
    effect: {
      type: "heal",
      value: 60
    },
    visualEffect: {
      type: "heal",
      duration: 1,
      color: "#FFD700",
      particles: 40,
      scale: 1.5
    }
  },

  consecration: {
    id: "consecration",
    name: "Consecration",
    description: "Holy ground damages enemies and heals allies",
    classes: [PlayerClass.PALADIN],
    level: 50,
    manaCost: 50,
    cooldown: 6,
    range: 0,
    castTime: 2,
    effect: {
      type: "damage",
      value: 40,
      area: 8,
      duration: 10
    },
    visualEffect: {
      type: "holy_ground",
      duration: 10,
      color: "#FFD700",
      particles: 100,
      scale: 2.5
    }
  },

  // Druid Spells
  swarm_of_insects: {
    id: "swarm-of-insects",
    name: "Swarm of Insects",
    description: "Release a swarm to damage enemies",
    classes: [PlayerClass.DRUID],
    level: 25,
    manaCost: 30,
    cooldown: 3.5,
    range: 15,
    castTime: 1,
    effect: {
      type: "damage",
      value: 35,
      area: 4
    },
    visualEffect: {
      type: "swarm",
      duration: 1.5,
      color: "#90EE90",
      particles: 50,
      scale: 1.8
    }
  },

  thorns: {
    id: "thorns",
    name: "Thorns",
    description: "Reflect damage back to attackers",
    classes: [PlayerClass.DRUID],
    level: 40,
    manaCost: 45,
    cooldown: 5,
    range: 0,
    castTime: 1.5,
    effect: {
      type: "buff",
      value: 20,
      duration: 20
    },
    visualEffect: {
      type: "thorns",
      duration: 1,
      color: "#228B22",
      particles: 30,
      scale: 1.5
    }
  },

  // Sorcerer Spells
  ice_storm: {
    id: "ice-storm",
    name: "Ice Storm",
    description: "Summon a devastating ice storm",
    classes: [PlayerClass.SORCERER],
    level: 45,
    manaCost: 80,
    cooldown: 7,
    range: 25,
    castTime: 2.5,
    effect: {
      type: "damage",
      value: 85,
      area: 6,
      statusEffect: {
        type: "freeze",
        duration: 8,
        value: 1
      }
    },
    visualEffect: {
      type: "ice_storm",
      duration: 2,
      color: "#00BFFF",
      particles: 100,
      scale: 3
    }
  },

  inferno: {
    id: "inferno",
    name: "Inferno",
    description: "Engulf area in flames",
    classes: [PlayerClass.SORCERER],
    level: 60,
    manaCost: 100,
    cooldown: 10,
    range: 20,
    castTime: 3,
    effect: {
      type: "damage",
      value: 120,
      area: 7,
      duration: 5
    },
    visualEffect: {
      type: "inferno",
      duration: 3,
      color: "#FF4500",
      particles: 150,
      scale: 3.5
    }
  },

  // Ranger Spells
  barrage: {
    id: "barrage",
    name: "Barrage",
    description: "Fire multiple arrows rapidly",
    classes: [PlayerClass.RANGER],
    level: 30,
    manaCost: 25,
    cooldown: 2.5,
    range: 20,
    castTime: 0.8,
    effect: {
      type: "damage",
      value: 30,
      area: 1
    },
    visualEffect: {
      type: "arrows",
      duration: 0.8,
      color: "#8B4513",
      particles: 60,
      scale: 1.5
    }
  },

  poison_arrow: {
    id: "poison-arrow",
    name: "Poison Arrow",
    description: "Arrow that poisons target",
    classes: [PlayerClass.RANGER],
    level: 42,
    manaCost: 35,
    cooldown: 4,
    range: 20,
    castTime: 1.2,
    effect: {
      type: "damage",
      value: 45,
      statusEffect: {
        type: "poison",
        duration: 15,
        value: 5
      }
    },
    visualEffect: {
      type: "poison",
      duration: 0.8,
      color: "#00FF00",
      particles: 25,
      scale: 1
    }
  },

  // Necromancer Spells
  curse: {
    id: "curse",
    name: "Curse",
    description: "Reduce enemy stats",
    classes: [PlayerClass.NECROMANCER],
    level: 28,
    manaCost: 40,
    cooldown: 4,
    range: 15,
    castTime: 1.5,
    effect: {
      type: "debuff",
      value: 25,
      duration: 20
    },
    visualEffect: {
      type: "curse",
      duration: 1.2,
      color: "#8B008B",
      particles: 35,
      scale: 1.4
    }
  },

  undead_minion: {
    id: "undead-minion",
    name: "Undead Minion",
    description: "Summon undead to fight for you",
    classes: [PlayerClass.NECROMANCER],
    level: 55,
    manaCost: 70,
    cooldown: 8,
    range: 15,
    castTime: 2,
    effect: {
      type: "buff",
      value: 1,
      duration: 60
    },
    visualEffect: {
      type: "summon",
      duration: 1.5,
      color: "#2F4F4F",
      particles: 80,
      scale: 2
    }
  },

  // Shared Spells
  teleport: {
    id: "teleport",
    name: "Teleport",
    description: "Move instantly to location",
    classes: [PlayerClass.SORCERER, PlayerClass.DRUID, PlayerClass.NECROMANCER],
    level: 40,
    manaCost: 60,
    cooldown: 10,
    range: 20,
    castTime: 1.5,
    effect: {
      type: "crowd-control",
      value: 0
    },
    visualEffect: {
      type: "teleport",
      duration: 0.8,
      color: "#9370DB",
      particles: 50,
      scale: 2
    }
  },

  mirror_image: {
    id: "mirror-image",
    name: "Mirror Image",
    description: "Create a copy of yourself",
    classes: [PlayerClass.SORCERER, PlayerClass.RANGER],
    level: 65,
    manaCost: 80,
    cooldown: 12,
    range: 0,
    castTime: 2,
    effect: {
      type: "buff",
      value: 1,
      duration: 30
    },
    visualEffect: {
      type: "mirror",
      duration: 1.5,
      color: "#87CEEB",
      particles: 70,
      scale: 2
    }
  },

  time_slow: {
    id: "time-slow",
    name: "Time Slow",
    description: "Slow enemy movement and attacks",
    classes: [PlayerClass.SORCERER],
    level: 70,
    manaCost: 90,
    cooldown: 15,
    range: 20,
    castTime: 2.5,
    effect: {
      type: "crowd-control",
      value: 50,
      duration: 15,
      statusEffect: {
        type: "slow",
        duration: 15,
        value: 50
      }
    },
    visualEffect: {
      type: "time_slow",
      duration: 2,
      color: "#1E90FF",
      particles: 100,
      scale: 2.5
    }
  }
};
