import { GameMap, Tile, Entity, Vec2, TileObject, Portal } from "../types/index.js";

export class WorldEngine {
  private maps: Map<string, GameMap> = new Map();
  private entities: Map<string, Entity> = new Map();
  private spatialIndex: Map<string, Set<string>> = new Map();
  private static CHUNK_SIZE = 32;

  constructor() {
    this.initializeChunks();
  }

  private initializeChunks() {
    for (let x = 0; x < 100; x += WorldEngine.CHUNK_SIZE) {
      for (let y = 0; y < 100; y += WorldEngine.CHUNK_SIZE) {
        const chunkKey = this.getChunkKey(x, y);
        this.spatialIndex.set(chunkKey, new Set());
      }
    }
  }

  private getChunkKey(x: number, y: number): string {
    const chunkX = Math.floor(x / WorldEngine.CHUNK_SIZE);
    const chunkY = Math.floor(y / WorldEngine.CHUNK_SIZE);
    return `${chunkX},${chunkY}`;
  }

  private getTileKey(x: number, y: number): string {
    return `${x},${y}`;
  }

  createMap(id: string, name: string, width: number, height: number): Map {
    const map: Map = {
      id,
      name,
      width,
      height,
      tiles: new Map(),
      entities: [],
      npcs: [],
      portals: []
    };

    this.generateMapTiles(map);
    this.maps.set(id, map);
    return map;
  }

  private generateMapTiles(map: Map) {
    for (let x = 0; x < map.width; x++) {
      for (let y = 0; y < map.height; y++) {
        const terrain = this.generateTerrain(x, y);
        const tile: Tile = {
          x,
          y,
          terrain,
          layer: 0,
          walkable: terrain !== "water" && terrain !== "lava",
          objects: [],
          effects: []
        };
        const key = this.getTileKey(x, y);
        map.tiles.set(key, tile);
      }
    }
  }

  private generateTerrain(x: number, y: number): Tile["terrain"] {
    const noise = Math.sin(x * 0.1) * Math.cos(y * 0.1) + Math.sin(x * 0.05) * Math.cos(y * 0.05);
    const normalized = (noise + 1) / 2;

    if (normalized < 0.2) return "water";
    if (normalized < 0.3) return "sand";
    if (normalized < 0.5) return "grass";
    if (normalized < 0.7) return "stone";
    if (normalized < 0.85) return "snow";
    return "lava";
  }

  getTile(mapId: string, x: number, y: number): Tile | undefined {
    const map = this.maps.get(mapId);
    if (!map) return undefined;
    const key = this.getTileKey(Math.floor(x), Math.floor(y));
    return map.tiles.get(key);
  }

  getWalkableTile(mapId: string, x: number, y: number): boolean {
    const tile = this.getTile(mapId, x, y);
    return tile ? tile.walkable : false;
  }

  placeEntity(mapId: string, entity: Entity) {
    this.entities.set(entity.id, entity);
    const map = this.maps.get(mapId);
    if (map) {
      map.entities.push(entity);
      const chunkKey = this.getChunkKey(entity.position.x, entity.position.y);
      this.spatialIndex.get(chunkKey)?.add(entity.id);
    }
  }

  moveEntity(mapId: string, entityId: string, newPosition: Vec2): boolean {
    const entity = this.entities.get(entityId);
    if (!entity) return false;

    const map = this.maps.get(mapId);
    if (!map) return false;

    if (!this.getWalkableTile(mapId, newPosition.x, newPosition.y)) {
      return false;
    }

    const oldChunkKey = this.getChunkKey(entity.position.x, entity.position.y);
    const newChunkKey = this.getChunkKey(newPosition.x, newPosition.y);

    this.spatialIndex.get(oldChunkKey)?.delete(entityId);
    this.spatialIndex.get(newChunkKey)?.add(entityId);

    entity.position = newPosition;
    return true;
  }

  getNearbyEntities(mapId: string, position: Vec2, range: number): Entity[] {
    const nearby: Entity[] = [];
    const baseChunkKey = this.getChunkKey(position.x, position.y);

    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const chunkX = Math.floor(position.x / WorldEngine.CHUNK_SIZE) + dx;
        const chunkY = Math.floor(position.y / WorldEngine.CHUNK_SIZE) + dy;
        const chunkKey = `${chunkX},${chunkY}`;
        const entities = this.spatialIndex.get(chunkKey);

        if (entities) {
          for (const entityId of entities) {
            const entity = this.entities.get(entityId);
            if (entity && this.distance(entity.position, position) <= range) {
              nearby.push(entity);
            }
          }
        }
      }
    }

    return nearby;
  }

  private distance(a: Vec2, b: Vec2): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  addTileObject(mapId: string, x: number, y: number, obj: TileObject) {
    const tile = this.getTile(mapId, x, y);
    if (tile) {
      tile.objects.push(obj);
    }
  }

  removeTileObject(mapId: string, x: number, y: number, objId: string) {
    const tile = this.getTile(mapId, x, y);
    if (tile) {
      tile.objects = tile.objects.filter(o => o.id !== objId);
    }
  }

  createPortal(mapId: string, portal: Portal) {
    const map = this.maps.get(mapId);
    if (map) {
      map.portals.push(portal);
    }
  }

  getPortal(mapId: string, position: Vec2, range: number = 2): Portal | undefined {
    const map = this.maps.get(mapId);
    if (!map) return undefined;

    return map.portals.find(p => this.distance(p.position, position) <= range);
  }

  getMap(id: string): Map | undefined {
    return this.maps.get(id);
  }

  getAllMaps(): Map[] {
    return Array.from(this.maps.values());
  }
}
