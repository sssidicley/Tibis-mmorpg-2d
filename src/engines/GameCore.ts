import { WorldEngine } from "./WorldEngine.js";
import { CombatEngine } from "./CombatEngine.js";
import { SpellEngine } from "./SpellEngine.js";
import { EquipmentEngine } from "./EquipmentEngine.js";
import { PlayerEngine } from "./PlayerEngine.js";
import { RenderingEngine } from "../rendering/RenderingEngine.js";
import { GameState, Player, Monster, Vec2 } from "../types/index.js";

export class GameCore {
  private world: WorldEngine;
  private combat: CombatEngine;
  private spells: SpellEngine;
  private equipment: EquipmentEngine;
  private player: PlayerEngine;
  private rendering: RenderingEngine;
  private gameState: GameState;
  private gameLoopId: number | null = null;
  private lastFrameTime: number = 0;
  private deltaTime: number = 0;
  private fps: number = 60;
  private frameCount: number = 0;
  private performanceMonitor: PerformanceMetrics;

  constructor(canvasElement: HTMLCanvasElement) {
    this.world = new WorldEngine();
    this.combat = new CombatEngine();
    this.spells = new SpellEngine();
    this.equipment = new EquipmentEngine();
    this.player = new PlayerEngine();
    this.rendering = new RenderingEngine(canvasElement);

    this.gameState = {
      camera: {
        position: { x: 0, y: 0 },
        zoom: 1,
        viewport: { x: 0, y: 0, width: canvasElement.width, height: canvasElement.height }
      },
      time: 0,
      paused: false,
      ui: {
        inventory: false,
        spells: false,
        equipment: false,
        map: false,
        chat: false,
        mainMenu: true
      }
    };

    this.performanceMonitor = {
      fps: 0,
      frameTime: 0,
      entities: 0,
      particles: 0
    };
  }

  initialize() {
    this.world.createMap("island-1", "Main Island", 500, 500);
    this.world.createMap("dungeon-1", "Dark Dungeon", 200, 200);
    this.world.createMap("island-2", "Mystic Island", 300, 300);
  }

  createPlayer(name: string, playerClass: any, gender: any): Player {
    const player: Player = {
      id: `player-${Date.now()}`,
      name,
      class: playerClass,
      gender,
      level: 1,
      experience: 0,
      stats: {
        health: 100,
        mana: 50,
        stamina: 100,
        strength: 10,
        dexterity: 10,
        vitality: 10,
        intelligence: 10,
        wisdom: 10,
        armor: 0,
        magicResistance: 0
      },
      health: 100,
      mana: 50,
      stamina: 100,
      position: { x: 250, y: 250 },
      equipment: {},
      inventory: [],
      spells: [],
      currentAuraLevel: 0,
      skills: {}
    };

    this.gameState.player = player;
    return player;
  }

  startGameLoop() {
    this.lastFrameTime = performance.now();
    this.gameLoop();
  }

  stopGameLoop() {
    if (this.gameLoopId !== null) {
      cancelAnimationFrame(this.gameLoopId);
      this.gameLoopId = null;
    }
  }

  private gameLoop = () => {
    const now = performance.now();
    this.deltaTime = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;

    this.update();
    this.render();

    this.frameCount++;
    if (this.frameCount % 10 === 0) {
      this.performanceMonitor.fps = Math.round(1 / this.deltaTime);
      this.performanceMonitor.frameTime = this.deltaTime * 1000;
    }

    this.gameLoopId = requestAnimationFrame(this.gameLoop);
  };

  private update() {
    if (this.gameState.paused) return;

    this.gameState.time += this.deltaTime;
    this.combat.updateStatusEffects(this.deltaTime);
    this.updatePlayerMovement();
    this.updateCombat();
    this.updateCamera();
  }

  private updatePlayerMovement() {
    if (!this.gameState.player || !this.gameState.currentMap) return;

    const player = this.gameState.player;
    const moveSpeed = 5 * this.deltaTime;

    const keysPressed = (window as any).keysPressed || {};
    let newX = player.position.x;
    let newY = player.position.y;

    if (keysPressed["ArrowUp"] || keysPressed["w"]) newY -= moveSpeed;
    if (keysPressed["ArrowDown"] || keysPressed["s"]) newY += moveSpeed;
    if (keysPressed["ArrowLeft"] || keysPressed["a"]) newX -= moveSpeed;
    if (keysPressed["ArrowRight"] || keysPressed["d"]) newX += moveSpeed;

    this.world.moveEntity(this.gameState.currentMap.id, player.id, { x: newX, y: newY });
  }

  private updateCombat() {
    if (!this.gameState.player || !this.gameState.currentMap) return;

    const player = this.gameState.player;
    const nearbyEntities = this.world.getNearbyEntities(
      this.gameState.currentMap.id,
      player.position,
      15
    );

    for (const entity of nearbyEntities) {
      if (entity.type === "monster" && entity.data.health <= 0) {
        const monster = entity.data as Monster;
        const expGain = monster.experience;
        const levelsGained = this.player.gainExperience(player, expGain);

        if (levelsGained > 0) {
          console.log(`${player.name} leveled up to level ${player.level}!`);
        }
      }
    }
  }

  private updateCamera() {
    if (!this.gameState.player) return;
    const player = this.gameState.player;
    const viewportCenterX = this.gameState.camera.viewport.width / 2;
    const viewportCenterY = this.gameState.camera.viewport.height / 2;

    const cameraX = player.position.x * 32 - viewportCenterX / this.gameState.camera.zoom;
    const cameraY = player.position.y * 32 - viewportCenterY / this.gameState.camera.zoom;

    this.rendering.moveCamera({ x: cameraX, y: cameraY });
  }

  private render() {
    if (!this.gameState.currentMap) return;
    this.rendering.renderMap(this.gameState.currentMap);
    this.renderUI();
  }

  private renderUI() {
    if (!this.gameState.player) return;

    const player = this.gameState.player;
    const canvas = this.rendering["canvas"];
    const ctx = this.rendering["ctx"];

    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.fillRect(0, 0, 300, 100);

    ctx.fillStyle = "#FFFF00";
    ctx.font = "bold 14px Arial";
    ctx.fillText(`${player.name} - Level ${player.level}`, 10, 25);
    ctx.fillText(`HP: ${player.health}/${Math.floor(this.player.calculateMaxHealth(player))}`, 10, 45);
    ctx.fillText(`Mana: ${player.mana}/${Math.floor(this.player.calculateMaxMana(player))}`, 10, 65);
    ctx.fillText(`EXP: ${player.experience}`, 10, 85);
  }

  movePlayer(direction: Vec2) {
    if (!this.gameState.player || !this.gameState.currentMap) return;
    const player = this.gameState.player;
    const newPosition: Vec2 = {
      x: player.position.x + direction.x,
      y: player.position.y + direction.y
    };

    this.world.moveEntity(this.gameState.currentMap.id, player.id, newPosition);
  }

  castSpell(spellId: string, targetPosition: Vec2) {
    if (!this.gameState.player || !this.gameState.currentMap) return;
    const player = this.gameState.player;
    const spell = this.spells.getSpell(spellId);

    if (!spell) return;

    const validation = this.spells.validateSpellCast(player, spell, targetPosition);
    if (!validation.valid) {
      console.error(validation.reason);
      return;
    }

    if (!this.combat.canCastSpell(player.id, spell)) {
      console.error("Spell on cooldown");
      return;
    }

    this.spells.consumeMana(player, spell);
    this.combat.setCooldown(player.id, spell);

    const nearbyEntities = this.world.getNearbyEntities(
      this.gameState.currentMap.id,
      targetPosition,
      spell.effect.area || 1
    );

    for (const entity of nearbyEntities) {
      if (entity.type === "monster") {
        const monster = entity.data as Monster;
        const damage = this.combat.calculateDamage(player, monster, spell);

        if (!damage.isDodged) {
          this.combat.applyDamage(monster, damage.finalDamage);
          this.rendering.emitParticles(
            targetPosition,
            spell.visualEffect.particles,
            spell.visualEffect.color,
            spell.visualEffect.duration
          );
        }
      }
    }
  }

  loadMap(mapId: string) {
    const map = this.world.getMap(mapId);
    if (!map) return;

    this.gameState.currentMap = map;

    if (this.gameState.player) {
      this.world.placeEntity(mapId, {
        id: this.gameState.player.id,
        position: this.gameState.player.position,
        type: "player",
        data: this.gameState.player
      });
    }
  }

  spawnMonster(mapId: string, monster: Monster) {
    this.world.placeEntity(mapId, {
      id: monster.id,
      position: monster.position || { x: 0, y: 0 },
      type: "monster",
      data: monster
    });
  }

  getGameState(): GameState {
    return this.gameState;
  }

  getPerformanceMetrics(): PerformanceMetrics {
    return this.performanceMonitor;
  }

  getEngines() {
    return {
      world: this.world,
      combat: this.combat,
      spells: this.spells,
      equipment: this.equipment,
      player: this.player,
      rendering: this.rendering
    };
  }
}

interface PerformanceMetrics {
  fps: number;
  frameTime: number;
  entities: number;
  particles: number;
}
