import { Vec2, Monster, Equipment } from "../types/index.js";

export class GameUtils {
  static calculateDistance(a: Vec2, b: Vec2): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  static isInRange(a: Vec2, b: Vec2, range: number): boolean {
    return this.calculateDistance(a, b) <= range;
  }

  static getAngle(from: Vec2, to: Vec2): number {
    return Math.atan2(to.y - from.y, to.x - from.x);
  }

  static moveTowards(from: Vec2, to: Vec2, distance: number): Vec2 {
    const angle = this.getAngle(from, to);
    return {
      x: from.x + Math.cos(angle) * distance,
      y: from.y + Math.sin(angle) * distance
    };
  }

  static clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }

  static lerp(a: number, b: number, t: number): number {
    return a + (b - a) * this.clamp(t, 0, 1);
  }

  static randomRange(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }

  static randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static weightedRandom<T>(items: Array<{ item: T; weight: number }>): T {
    const totalWeight = items.reduce((sum, { weight }) => sum + weight, 0);
    let random = Math.random() * totalWeight;

    for (const { item, weight } of items) {
      random -= weight;
      if (random <= 0) {
        return item;
      }
    }

    return items[0].item;
  }

  static formatNumber(value: number): string {
    if (value >= 1000000) {
      return (value / 1000000).toFixed(1) + "M";
    }
    if (value >= 1000) {
      return (value / 1000).toFixed(1) + "K";
    }
    return Math.floor(value).toString();
  }

  static getMonsterColor(rarity: string): string {
    const colors: Record<string, string> = {
      common: "#FF6347",
      rare: "#4169E1",
      boss: "#FFD700"
    };
    return colors[rarity] || "#FF6347";
  }

  static getEquipmentRarityColor(rarity: string): string {
    const colors: Record<string, string> = {
      common: "#FFFFFF",
      uncommon: "#00FF00",
      rare: "#0070DD",
      epic: "#A335EE",
      legendary: "#FF8000"
    };
    return colors[rarity] || "#FFFFFF";
  }

  static getMonsterDifficulty(playerLevel: number, monsterLevel: number): string {
    const diff = monsterLevel - playerLevel;
    if (diff <= -5) return "Trivial";
    if (diff <= -2) return "Easy";
    if (diff < 2) return "Medium";
    if (diff < 5) return "Hard";
    return "Deadly";
  }

  static validatePlayerName(name: string): boolean {
    const regex = /^[a-zA-Z0-9_\-]{3,20}$/;
    return regex.test(name);
  }

  static validatePassword(password: string): boolean {
    return password.length >= 6;
  }

  static sanitizeInput(input: string): string {
    return input.replace(/[<>\"']/g, "");
  }

  static truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + "...";
  }

  static getTimeString(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    }
    if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`;
    }
    return `${seconds}s`;
  }

  static calculateLevelupReward(level: number): { exp: number; gold: number } {
    return {
      exp: level * level * 100,
      gold: level * 50
    };
  }

  static calculateEquipmentValue(equipment: Equipment): number {
    let value = 100;
    value += equipment.level * 50;

    const rarityMultipliers: Record<string, number> = {
      common: 1,
      uncommon: 1.5,
      rare: 2.5,
      epic: 4,
      legendary: 6
    };

    value *= rarityMultipliers[equipment.rarity] || 1;

    const statValues = equipment.stats;
    const totalStats = Object.values(statValues).reduce((a, b) => a + b, 0);
    value += totalStats * 10;

    return Math.floor(value);
  }

  static getSpellDifficulty(manaCost: number): string {
    if (manaCost <= 20) return "Easy";
    if (manaCost <= 50) return "Medium";
    if (manaCost <= 100) return "Hard";
    return "Very Hard";
  }
}

export class MathUtils {
  static factorial(n: number): number {
    if (n < 0) return -1;
    if (n === 0 || n === 1) return 1;
    return n * this.factorial(n - 1);
  }

  static fibonacci(n: number): number {
    if (n <= 1) return n;
    return this.fibonacci(n - 1) + this.fibonacci(n - 2);
  }

  static perlin2D(x: number, y: number): number {
    const xi = Math.floor(x) & 255;
    const yi = Math.floor(y) & 255;

    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);

    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);

    const a = Math.sin(xi * 12.9898 + yi * 78.233) * 43758.5453;
    const b = Math.sin((xi + 1) * 12.9898 + yi * 78.233) * 43758.5453;
    const c = Math.sin(xi * 12.9898 + (yi + 1) * 78.233) * 43758.5453;
    const d = Math.sin((xi + 1) * 12.9898 + (yi + 1) * 78.233) * 43758.5453;

    const aa = (a - Math.floor(a)) * 2 - 1;
    const bb = (b - Math.floor(b)) * 2 - 1;
    const cc = (c - Math.floor(c)) * 2 - 1;
    const dd = (d - Math.floor(d)) * 2 - 1;

    const p = u * aa + (1 - u) * bb;
    const q = u * cc + (1 - u) * dd;

    return v * p + (1 - v) * q;
  }

  static normalize(value: number, min: number, max: number): number {
    return (value - min) / (max - min);
  }

  static denormalize(value: number, min: number, max: number): number {
    return value * (max - min) + min;
  }
}

export class StringUtils {
  static capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  static toCamelCase(str: string): string {
    return str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
      index === 0 ? word.toLowerCase() : word.toUpperCase()
    ).replace(/\s+/g, "");
  }

  static toTitleCase(str: string): string {
    return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
  }

  static slugify(str: string): string {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
}

export class ColorUtils {
  static hexToRgb(hex: string): { r: number; g: number; b: number } {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  }

  static rgbToHex(r: number, g: number, b: number): string {
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  static lerp(color1: string, color2: string, t: number): string {
    const rgb1 = this.hexToRgb(color1);
    const rgb2 = this.hexToRgb(color2);

    const r = Math.round(rgb1.r + (rgb2.r - rgb1.r) * t);
    const g = Math.round(rgb1.g + (rgb2.g - rgb1.g) * t);
    const b = Math.round(rgb1.b + (rgb2.b - rgb1.b) * t);

    return this.rgbToHex(r, g, b);
  }

  static lighten(hex: string, percent: number): string {
    const rgb = this.hexToRgb(hex);
    rgb.r = Math.min(255, Math.round(rgb.r + 255 * percent));
    rgb.g = Math.min(255, Math.round(rgb.g + 255 * percent));
    rgb.b = Math.min(255, Math.round(rgb.b + 255 * percent));
    return this.rgbToHex(rgb.r, rgb.g, rgb.b);
  }

  static darken(hex: string, percent: number): string {
    return this.lighten(hex, -percent);
  }
}
