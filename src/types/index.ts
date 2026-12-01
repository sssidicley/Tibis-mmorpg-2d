export interface Vec2 {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export enum PlayerClass {
  KNIGHT = "KNIGHT",
  PALADIN = "PALADIN",
  DRUID = "DRUID",
  SORCERER = "SORCERER",
  RANGER = "RANGER",
  NECROMANCER = "NECROMANCER"
}

export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE"
}

export interface PlayerStats {
  health: number;
  mana: number;
  stamina: number;
  strength: number;
  dexterity: number;
  vitality: number;
  intelligence: number;
  wisdom: number;
  armor: number;
  magicResistance: number;
}

export interface AuraDefinition {
  level: number;
  name: string;
  color: string;
  glowIntensity: number;
  particleCount: number;
  stats: Partial<PlayerStats>;
}

export interface Spell {
  id: string;
  name: string;
  description: string;
  classes: PlayerClass[];
  level: number;
  professionLevel?: number;
  manaCost: number;
  cooldown: number;
  range: number;
  castTime: number;
  effect: SpellEffect;
  visualEffect: VisualEffect;
}

export interface SpellEffect {
  type: "damage" | "heal" | "buff" | "debuff" | "crowd-control";
  value: number;
  duration?: number;
  area?: number;
  statusEffect?: StatusEffect;
}

export interface StatusEffect {
  type: string;
  duration: number;
  value: number;
}

export interface VisualEffect {
  type: string;
  duration: number;
  color: string;
  particles: number;
  scale: number;
}

export interface Equipment {
  id: string;
  name: string;
  type: "head" | "chest" | "legs" | "feet" | "hands" | "back" | "mainhand" | "offhand";
  classes: PlayerClass[];
  level: number;
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
  stats: PlayerStats;
  spellBonus?: {
    spellId: string;
    cooldownReduction: number;
    damageBonus: number;
  };
}

export interface Monster {
  id: string;
  name: string;
  level: number;
  experience: number;
  health: number;
  maxHealth: number;
  stats: PlayerStats;
  spells: Spell[];
  loot: LootTable[];
  rarity: "common" | "rare" | "boss";
  behavior: "aggressive" | "defensive" | "neutral";
}

export interface LootTable {
  itemId: string;
  chance: number;
  quantity: { min: number; max: number };
}

export interface Player {
  id: string;
  name: string;
  class: PlayerClass;
  gender: Gender;
  level: number;
  experience: number;
  stats: PlayerStats;
  health: number;
  mana: number;
  stamina: number;
  position: Vec2;
  equipment: Partial<Record<Equipment["type"], Equipment>>;
  inventory: InventoryItem[];
  spells: Spell[];
  currentAuraLevel: number;
  skills: Partial<Record<string, number>>;
}

export interface InventoryItem {
  id: string;
  quantity: number;
  equipment?: Equipment;
}

export interface Tile {
  x: number;
  y: number;
  terrain: "grass" | "water" | "stone" | "sand" | "snow" | "lava";
  layer: number;
  walkable: boolean;
  objects: TileObject[];
  effects: TileEffect[];
}

export interface TileObject {
  id: string;
  type: string;
  spriteId: string;
  blocking: boolean;
  interactive: boolean;
  data?: Record<string, any>;
}

export interface TileEffect {
  type: string;
  particles: number;
  duration: number;
  color: string;
}

export interface Map {
  id: string;
  name: string;
  width: number;
  height: number;
  tiles: Map<string, Tile>;
  entities: Entity[];
  npcs: NPC[];
  portals: Portal[];
}

export interface Entity {
  id: string;
  position: Vec2;
  type: "player" | "monster";
  data: Player | Monster;
}

export interface NPC {
  id: string;
  name: string;
  position: Vec2;
  spriteId: string;
  dialogues: Dialogue[];
  quests?: Quest[];
}

export interface Dialogue {
  id: string;
  text: string;
  options: DialogueOption[];
}

export interface DialogueOption {
  text: string;
  nextDialogueId?: string;
  action?: string;
}

export interface Quest {
  id: string;
  name: string;
  description: string;
  objectives: QuestObjective[];
  rewards: QuestReward;
  level: number;
}

export interface QuestObjective {
  type: "kill" | "collect" | "deliver" | "explore";
  target: string;
  quantity: number;
}

export interface QuestReward {
  experience: number;
  items: Equipment[];
  gold: number;
}

export interface Portal {
  id: string;
  position: Vec2;
  targetMap: string;
  targetPosition: Vec2;
  level: number;
}

export interface Sprite {
  id: string;
  name: string;
  imageUrl: string;
  frameWidth: number;
  frameHeight: number;
  frames: number;
  animations: SpriteAnimation[];
}

export interface SpriteAnimation {
  name: string;
  frames: number[];
  duration: number;
  loop: boolean;
}

export interface Camera {
  position: Vec2;
  zoom: number;
  viewport: Rect;
}

export interface GameState {
  player?: Player;
  currentMap?: Map;
  camera: Camera;
  time: number;
  paused: boolean;
  ui: UIState;
}

export interface UIState {
  inventory: boolean;
  spells: boolean;
  equipment: boolean;
  map: boolean;
  chat: boolean;
  mainMenu: boolean;
}
