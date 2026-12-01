import { City } from "../systems/HousingSystem.js";

export const CITIES: Record<string, Omit<City, 'houses' | 'residents' | 'currentMayor' | 'currentViceMayor' | 'voteEndTime' | 'cityVotes'>> = {
  tibia_city: {
    id: "tibia_city",
    name: "Tibia City",
    position: { x: 250, y: 250 },
    level: 5,
    population: 0,
    treasury: 0,
    electionCycle: 30
  },
  venore: {
    id: "venore",
    name: "Venore",
    position: { x: 500, y: 500 },
    level: 4,
    population: 0,
    treasury: 0,
    electionCycle: 30
  },
  ankrahmun: {
    id: "ankrahmun",
    name: "Ankrahmun",
    position: { x: 750, y: 250 },
    level: 3,
    population: 0,
    treasury: 0,
    electionCycle: 30
  },
  port_hope: {
    id: "port_hope",
    name: "Port Hope",
    position: { x: 100, y: 400 },
    level: 2,
    population: 0,
    treasury: 0,
    electionCycle: 30
  },
  thais: {
    id: "thais",
    name: "Thais",
    position: { x: 350, y: 150 },
    level: 5,
    population: 0,
    treasury: 0,
    electionCycle: 30
  },
  carlin: {
    id: "carlin",
    name: "Carlin",
    position: { x: 600, y: 100 },
    level: 4,
    population: 0,
    treasury: 0,
    electionCycle: 30
  }
};

export const FURNITURE_DEFINITIONS = {
  basic_bed: {
    id: "basic-bed",
    name: "Basic Bed",
    type: "bed" as const,
    cost: 500,
    usable: true,
    effects: { health_regen: 2, mana_regen: 1 }
  },

  luxury_bed: {
    id: "luxury-bed",
    name: "Luxury Bed",
    type: "bed" as const,
    cost: 2000,
    usable: true,
    effects: { health_regen: 5, mana_regen: 3, stamina_regen: 2 }
  },

  wooden_table: {
    id: "wooden-table",
    name: "Wooden Table",
    type: "table" as const,
    cost: 300,
    usable: false,
    effects: {}
  },

  oak_table: {
    id: "oak-table",
    name: "Oak Table",
    type: "table" as const,
    cost: 800,
    usable: false,
    effects: {}
  },

  wooden_chair: {
    id: "wooden-chair",
    name: "Wooden Chair",
    type: "chair" as const,
    cost: 100,
    usable: false,
    effects: {}
  },

  leather_chair: {
    id: "leather-chair",
    name: "Leather Chair",
    type: "chair" as const,
    cost: 400,
    usable: false,
    effects: {}
  },

  storage_chest: {
    id: "storage-chest",
    name: "Storage Chest",
    type: "storage" as const,
    cost: 1500,
    usable: true,
    effects: { inventory_slots: 50 }
  },

  crafting_table: {
    id: "crafting-table",
    name: "Crafting Table",
    type: "crafting" as const,
    cost: 2500,
    usable: true,
    effects: { crafting_bonus: 1.1 }
  },

  alchemy_lab: {
    id: "alchemy-lab",
    name: "Alchemy Lab",
    type: "crafting" as const,
    cost: 5000,
    usable: true,
    effects: { alchemy_bonus: 1.25 }
  },

  fireplace: {
    id: "fireplace",
    name: "Fireplace",
    type: "other" as const,
    cost: 1000,
    usable: false,
    effects: { light: 1, warmth: 1 }
  },

  chandelier: {
    id: "chandelier",
    name: "Chandelier",
    type: "other" as const,
    cost: 2000,
    usable: false,
    effects: { light: 3 }
  },

  bookshelf: {
    id: "bookshelf",
    name: "Bookshelf",
    type: "other" as const,
    cost: 1200,
    usable: false,
    effects: { knowledge: 1 }
  }
};

export const DECORATION_DEFINITIONS = {
  painting_landscape: {
    id: "painting-landscape",
    name: "Landscape Painting",
    cost: 500,
    rarity: "common" as const,
    spriteId: "painting_landscape"
  },

  statue_gold: {
    id: "statue-gold",
    name: "Gold Statue",
    cost: 5000,
    rarity: "rare" as const,
    spriteId: "statue_gold"
  },

  crystal_orb: {
    id: "crystal-orb",
    name: "Crystal Orb",
    cost: 3000,
    rarity: "rare" as const,
    spriteId: "crystal_orb"
  },

  moonlight_fountain: {
    id: "moonlight-fountain",
    name: "Moonlight Fountain",
    cost: 8000,
    rarity: "epic" as const,
    spriteId: "moonlight_fountain"
  },

  dragon_skull: {
    id: "dragon-skull",
    name: "Dragon Skull",
    cost: 10000,
    rarity: "epic" as const,
    spriteId: "dragon_skull"
  },

  void_crystal: {
    id: "void-crystal",
    name: "Void Crystal",
    cost: 25000,
    rarity: "legendary" as const,
    spriteId: "void_crystal"
  }
};

export const HOUSE_TEMPLATES = {
  small_house: {
    name: "Small House",
    level: 1,
    maxFurniture: 10,
    rentPrice: 100,
    description: "A cozy cottage perfect for beginners"
  },

  medium_house: {
    name: "Medium House",
    level: 2,
    maxFurniture: 20,
    rentPrice: 300,
    description: "A comfortable home with multiple rooms"
  },

  large_house: {
    name: "Large House",
    level: 3,
    maxFurniture: 35,
    rentPrice: 800,
    description: "A spacious mansion for those with refined taste"
  },

  estate: {
    name: "Estate",
    level: 4,
    maxFurniture: 50,
    rentPrice: 2000,
    description: "An impressive estate for nobility"
  },

  castle: {
    name: "Castle",
    level: 5,
    maxFurniture: 100,
    rentPrice: 5000,
    description: "A magnificent castle for the elite"
  }
};
