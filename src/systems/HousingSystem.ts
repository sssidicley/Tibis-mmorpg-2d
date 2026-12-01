import { Vec2, Player } from "../types/index.js";

export interface House {
  id: string;
  cityId: string;
  position: Vec2;
  owner?: string;
  rentPrice: number;
  level: number;
  maxFurniture: number;
  furniture: Furniture[];
  decorations: Decoration[];
  rentedUntil?: number;
  createdAt: number;
}

export interface Furniture {
  id: string;
  name: string;
  type: "bed" | "table" | "chair" | "storage" | "crafting" | "other";
  position: Vec2;
  usable: boolean;
  effects?: Record<string, number>;
}

export interface Decoration {
  id: string;
  name: string;
  position: Vec2;
  spriteId: string;
  rarity: "common" | "rare" | "epic" | "legendary";
}

export interface City {
  id: string;
  name: string;
  position: Vec2;
  level: number;
  population: number;
  houses: House[];
  treasury: number;
  currentMayor?: string;
  currentViceMayor?: string;
  electionCycle: number;
  voteEndTime: number;
  residents: string[];
}

export class HousingSystem {
  private houses: Map<string, House> = new Map();
  private playerHouses: Map<string, string> = new Map();
  private cities: Map<string, City> = new Map();
  private cityVotes: Map<string, Map<string, number>> = new Map();

  createCity(id: string, name: string, position: Vec2, level: number = 1): City {
    const city: City = {
      id,
      name,
      position,
      level,
      population: 0,
      houses: [],
      treasury: 0,
      electionCycle: 30,
      voteEndTime: Date.now() + 30 * 24 * 60 * 60 * 1000,
      residents: [],
      currentMayor: undefined,
      currentViceMayor: undefined
    };

    this.cities.set(id, city);
    this.cityVotes.set(id, new Map());
    return city;
  }

  createHouse(id: string, cityId: string, position: Vec2, rentPrice: number = 100): House {
    const house: House = {
      id,
      cityId,
      position,
      rentPrice,
      level: 1,
      maxFurniture: 20,
      furniture: [],
      decorations: [],
      createdAt: Date.now()
    };

    this.houses.set(id, house);

    const city = this.cities.get(cityId);
    if (city) {
      city.houses.push(house);
    }

    return house;
  }

  rentHouse(playerId: string, houseId: string, gold: number, days: number = 30): boolean {
    const house = this.houses.get(houseId);
    if (!house) return false;

    const totalCost = house.rentPrice * days;
    if (gold < totalCost) return false;

    house.owner = playerId;
    house.rentedUntil = Date.now() + days * 24 * 60 * 60 * 1000;
    this.playerHouses.set(playerId, houseId);

    const city = this.cities.get(house.cityId);
    if (city && !city.residents.includes(playerId)) {
      city.residents.push(playerId);
      city.population++;
      city.treasury += totalCost * 0.1; // City gets 10% of rent
    }

    return true;
  }

  evictHouse(houseId: string): boolean {
    const house = this.houses.get(houseId);
    if (!house || !house.owner) return false;

    const owner = house.owner;
    house.owner = undefined;
    house.rentedUntil = undefined;
    this.playerHouses.delete(owner);

    return true;
  }

  addFurniture(houseId: string, furniture: Furniture): boolean {
    const house = this.houses.get(houseId);
    if (!house || house.furniture.length >= house.maxFurniture) return false;

    house.furniture.push(furniture);
    return true;
  }

  removeFurniture(houseId: string, furnitureId: string): boolean {
    const house = this.houses.get(houseId);
    if (!house) return false;

    const index = house.furniture.findIndex(f => f.id === furnitureId);
    if (index === -1) return false;

    house.furniture.splice(index, 1);
    return true;
  }

  addDecoration(houseId: string, decoration: Decoration): boolean {
    const house = this.houses.get(houseId);
    if (!house) return false;

    house.decorations.push(decoration);
    return true;
  }

  removeDecoration(houseId: string, decorationId: string): boolean {
    const house = this.houses.get(houseId);
    if (!house) return false;

    const index = house.decorations.findIndex(d => d.id === decorationId);
    if (index === -1) return false;

    house.decorations.splice(index, 1);
    return true;
  }

  useFurniture(houseId: string, furnitureId: string, playerId: string): boolean {
    const house = this.houses.get(houseId);
    if (!house || house.owner !== playerId) return false;

    const furniture = house.furniture.find(f => f.id === furnitureId);
    if (!furniture || !furniture.usable) return false;

    // Handle furniture effects
    if (furniture.type === "bed") {
      // Rest effects
      return true;
    } else if (furniture.type === "crafting") {
      // Crafting actions
      return true;
    }

    return false;
  }

  getPlayerHouse(playerId: string): House | undefined {
    const houseId = this.playerHouses.get(playerId);
    return houseId ? this.houses.get(houseId) : undefined;
  }

  getHouse(houseId: string): House | undefined {
    return this.houses.get(houseId);
  }

  getCity(cityId: string): City | undefined {
    return this.cities.get(cityId);
  }

  getCityResidents(cityId: string): string[] {
    const city = this.cities.get(cityId);
    return city ? city.residents : [];
  }

  upgradeHouse(houseId: string): boolean {
    const house = this.houses.get(houseId);
    if (!house) return false;

    house.level++;
    house.maxFurniture += 5;
    return true;
  }

  getRentedHouses(cityId: string): House[] {
    const city = this.cities.get(cityId);
    if (!city) return [];

    return city.houses.filter(h => h.owner !== undefined);
  }

  getAvailableHouses(cityId: string): House[] {
    const city = this.cities.get(cityId);
    if (!city) return [];

    return city.houses.filter(h => h.owner === undefined);
  }

  checkRentExpiration(cityId: string): string[] {
    const city = this.cities.get(cityId);
    if (!city) return [];

    const evicted: string[] = [];
    const now = Date.now();

    for (const house of city.houses) {
      if (house.owner && house.rentedUntil && house.rentedUntil < now) {
        evicted.push(house.owner);
        this.evictHouse(house.id);
      }
    }

    return evicted;
  }

  createDefaultCities() {
    // Main cities
    this.createCity("city-tibia", "Tibia City", { x: 250, y: 250 }, 5);
    this.createCity("city-venore", "Venore", { x: 500, y: 500 }, 4);
    this.createCity("city-ankrahmun", "Ankrahmun", { x: 750, y: 250 }, 3);
    this.createCity("city-PORT", "Port Hope", { x: 100, y: 400 }, 2);

    // Create houses for each city
    const citiesArray = ["city-tibia", "city-venore", "city-ankrahmun", "city-PORT"];
    for (const cityId of citiesArray) {
      for (let i = 0; i < 20; i++) {
        this.createHouse(
          `house-${cityId}-${i}`,
          cityId,
          { x: 100 + i * 20, y: 100 },
          100 + i * 10
        );
      }
    }
  }
}
