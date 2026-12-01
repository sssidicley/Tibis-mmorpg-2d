import { Map, Entity, Camera, Vec2, Tile, AuraDefinition } from "../types/index.js";

export interface RenderingContext {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  camera: Camera;
  tileSize: number;
}

export class RenderingEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private tileSize: number = 32;
  private camera: Camera;
  private spriteCache: Map<string, HTMLImageElement> = new Map();
  private effectParticles: Particle[] = [];

  constructor(canvasElement: HTMLCanvasElement) {
    this.canvas = canvasElement;
    const ctx = this.canvas.getContext("2d");
    if (!ctx) throw new Error("Failed to get canvas context");
    this.ctx = ctx;

    this.camera = {
      position: { x: 0, y: 0 },
      zoom: 1,
      viewport: {
        x: 0,
        y: 0,
        width: this.canvas.width,
        height: this.canvas.height
      }
    };

    this.setupHighQualityRendering();
  }

  private setupHighQualityRendering() {
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = "high";
    this.ctx.antialias = "subpixel";
    this.canvas.style.imageRendering = "auto";
  }

  renderMap(map: Map) {
    this.clearCanvas();
    this.renderTerrainLayers(map);
    this.renderTileObjects(map);
    this.renderEntities(map);
    this.renderEffects();
  }

  private clearCanvas() {
    this.ctx.fillStyle = "#1a1a1a";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private renderTerrainLayers(map: Map) {
    const startX = Math.floor(this.camera.position.x / this.tileSize);
    const startY = Math.floor(this.camera.position.y / this.tileSize);
    const endX = startX + Math.ceil(this.canvas.width / this.tileSize) + 1;
    const endY = startY + Math.ceil(this.canvas.height / this.tileSize) + 1;

    for (let x = startX; x < endX; x++) {
      for (let y = startY; y < endY; y++) {
        if (x >= 0 && x < map.width && y >= 0 && y < map.height) {
          const tile = map.tiles.get(`${x},${y}`);
          if (tile) {
            this.renderTile(tile);
          }
        }
      }
    }
  }

  private renderTile(tile: Tile) {
    const screenX = (tile.x * this.tileSize - this.camera.position.x) * this.camera.zoom;
    const screenY = (tile.y * this.tileSize - this.camera.position.y) * this.camera.zoom;
    const size = this.tileSize * this.camera.zoom;

    const terrainColors: Record<string, string> = {
      grass: "#2d5016",
      water: "#0a3f7f",
      stone: "#8b8680",
      sand: "#c2b280",
      snow: "#f0f8ff",
      lava: "#ff4500"
    };

    const baseColor = terrainColors[tile.terrain] || "#666666";
    this.ctx.fillStyle = baseColor;
    this.ctx.fillRect(screenX, screenY, size, size);

    this.renderTileDetails(tile, screenX, screenY, size);
    this.renderTileBorder(screenX, screenY, size);
  }

  private renderTileDetails(tile: Tile, screenX: number, screenY: number, size: number) {
    if (tile.terrain === "grass") {
      this.ctx.fillStyle = "rgba(100, 200, 100, 0.1)";
      this.ctx.fillRect(screenX, screenY, size / 2, size / 2);
    } else if (tile.terrain === "water") {
      this.ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
      this.ctx.lineWidth = 1;
      this.ctx.strokeRect(screenX + 2, screenY + 2, size - 4, size - 4);
    } else if (tile.terrain === "lava") {
      this.ctx.fillStyle = "rgba(255, 165, 0, 0.3)";
      this.ctx.beginPath();
      this.ctx.arc(screenX + size / 2, screenY + size / 2, size / 4, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  private renderTileBorder(screenX: number, screenY: number, size: number) {
    this.ctx.strokeStyle = "rgba(0, 0, 0, 0.1)";
    this.ctx.lineWidth = 0.5;
    this.ctx.strokeRect(screenX, screenY, size, size);
  }

  private renderTileObjects(map: Map) {
    for (const tile of map.tiles.values()) {
      if (tile.objects.length > 0) {
        for (const obj of tile.objects) {
          this.renderObject(tile, obj);
        }
      }
    }
  }

  private renderObject(tile: Tile, obj: any) {
    const screenX = (tile.x * this.tileSize - this.camera.position.x) * this.camera.zoom;
    const screenY = (tile.y * this.tileSize - this.camera.position.y) * this.camera.zoom;
    const size = this.tileSize * this.camera.zoom;

    this.ctx.fillStyle = "#8b4513";
    this.ctx.fillRect(screenX + 4, screenY + 4, size - 8, size - 8);
    this.ctx.strokeStyle = "#654321";
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(screenX + 4, screenY + 4, size - 8, size - 8);
  }

  private renderEntities(map: Map) {
    for (const entity of map.entities) {
      this.renderEntity(entity);
    }
  }

  private renderEntity(entity: Entity) {
    const screenX = (entity.position.x * this.tileSize - this.camera.position.x) * this.camera.zoom;
    const screenY = (entity.position.y * this.tileSize - this.camera.position.y) * this.camera.zoom;
    const size = this.tileSize * this.camera.zoom;

    if (entity.type === "player") {
      this.renderPlayer(screenX, screenY, size, entity.data);
    } else if (entity.type === "monster") {
      this.renderMonster(screenX, screenY, size, entity.data);
    }
  }

  private renderPlayer(screenX: number, screenY: number, size: number, player: any) {
    this.ctx.fillStyle = "#FFD700";
    this.ctx.beginPath();
    this.ctx.arc(screenX + size / 2, screenY + size / 2, size / 2.5, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.strokeStyle = "#DAA520";
    this.ctx.lineWidth = 2;
    this.ctx.stroke();

    this.renderHealthBar(screenX, screenY - 10, size, player.health, player.maxHealth);
    this.renderPlayerName(screenX, screenY - 25, player.name);

    if (player.currentAuraLevel >= 20) {
      this.renderAura(screenX + size / 2, screenY + size / 2, size / 2.5, player.currentAuraLevel);
    }
  }

  private renderMonster(screenX: number, screenY: number, size: number, monster: any) {
    const colorMap: Record<string, string> = {
      common: "#FF6347",
      rare: "#4169E1",
      boss: "#FFD700"
    };

    this.ctx.fillStyle = colorMap[monster.rarity] || "#FF6347";
    this.ctx.beginPath();
    this.ctx.arc(screenX + size / 2, screenY + size / 2, size / 2.2, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.strokeStyle = "#000000";
    this.ctx.lineWidth = 1.5;
    this.ctx.stroke();

    this.renderHealthBar(screenX, screenY - 10, size, monster.health, monster.maxHealth);
    this.renderMonsterName(screenX, screenY - 25, monster.name, monster.level);
  }

  private renderHealthBar(x: number, y: number, width: number, health: number, maxHealth: number) {
    const barHeight = 4;
    const percentage = health / maxHealth;

    this.ctx.fillStyle = "#333333";
    this.ctx.fillRect(x, y, width, barHeight);

    const healthColor = percentage > 0.5 ? "#00FF00" : percentage > 0.25 ? "#FFAA00" : "#FF0000";
    this.ctx.fillStyle = healthColor;
    this.ctx.fillRect(x, y, width * percentage, barHeight);

    this.ctx.strokeStyle = "#000000";
    this.ctx.lineWidth = 1;
    this.ctx.strokeRect(x, y, width, barHeight);
  }

  private renderPlayerName(x: number, y: number, name: string) {
    this.ctx.fillStyle = "#FFFF00";
    this.ctx.font = "bold 12px Arial";
    this.ctx.textAlign = "center";
    this.ctx.fillText(name, x, y);
  }

  private renderMonsterName(x: number, y: number, name: string, level: number) {
    this.ctx.fillStyle = "#FFFFFF";
    this.ctx.font = "bold 11px Arial";
    this.ctx.textAlign = "center";
    this.ctx.fillText(`${name} (${level})`, x, y);
  }

  private renderAura(centerX: number, centerY: number, radius: number, level: number) {
    const auras: Record<number, { color: string; intensity: number }> = {
      20: { color: "#FFD700", intensity: 0.3 },
      40: { color: "#FF8C00", intensity: 0.4 },
      60: { color: "#00BFFF", intensity: 0.5 },
      80: { color: "#FF4500", intensity: 0.6 },
      100: { color: "#9370DB", intensity: 0.7 },
      120: { color: "#FFB6C1", intensity: 0.75 },
      140: { color: "#2F4F4F", intensity: 0.8 },
      160: { color: "#696969", intensity: 0.85 },
      180: { color: "#FFD700", intensity: 0.9 },
      200: { color: "#FF1493", intensity: 1.0 }
    };

    const auraLevel = Math.floor(level / 20) * 20;
    const aura = auras[auraLevel];
    if (!aura) return;

    for (let i = 0; i < 3; i++) {
      this.ctx.strokeStyle = aura.color;
      this.ctx.globalAlpha = aura.intensity * (1 - i * 0.3);
      this.ctx.lineWidth = 2 - i * 0.5;
      this.ctx.beginPath();
      this.ctx.arc(centerX, centerY, radius + i * 8, 0, Math.PI * 2);
      this.ctx.stroke();
    }

    this.ctx.globalAlpha = 1;
  }

  private renderEffects() {
    for (let i = this.effectParticles.length - 1; i >= 0; i--) {
      const particle = this.effectParticles[i];
      particle.update();

      if (particle.isAlive()) {
        this.renderParticle(particle);
      } else {
        this.effectParticles.splice(i, 1);
      }
    }
  }

  private renderParticle(particle: Particle) {
    const screenX = (particle.x - this.camera.position.x) * this.camera.zoom;
    const screenY = (particle.y - this.camera.position.y) * this.camera.zoom;

    this.ctx.fillStyle = particle.color;
    this.ctx.globalAlpha = particle.alpha;
    this.ctx.beginPath();
    this.ctx.arc(screenX, screenY, particle.size, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.globalAlpha = 1;
  }

  moveCamera(position: Vec2) {
    this.camera.position = position;
  }

  zoomCamera(zoom: number) {
    this.camera.zoom = Math.max(0.5, Math.min(3, zoom));
  }

  emitParticles(position: Vec2, count: number, color: string, duration: number) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const velocity = Math.random() * 2 + 1;
      const particle = new Particle(
        position.x,
        position.y,
        Math.cos(angle) * velocity,
        Math.sin(angle) * velocity,
        color,
        duration
      );
      this.effectParticles.push(particle);
    }
  }

  resizeCanvas(width: number, height: number) {
    this.canvas.width = width;
    this.canvas.height = height;
    this.camera.viewport = { x: 0, y: 0, width, height };
  }
}

class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number = 2;
  alpha: number = 1;
  age: number = 0;
  maxAge: number;

  constructor(x: number, y: number, vx: number, vy: number, color: string, duration: number) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.maxAge = duration;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.1;
    this.age += 1;
    this.alpha = Math.max(0, 1 - this.age / this.maxAge);
    this.size = Math.max(0.5, 2 * this.alpha);
  }

  isAlive(): boolean {
    return this.age < this.maxAge;
  }
}
