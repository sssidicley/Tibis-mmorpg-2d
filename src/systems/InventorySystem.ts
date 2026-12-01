import { Equipment, InventoryItem, Player } from "../types/index.js";

interface InventorySlot {
  itemId: string;
  quantity: number;
  itemData?: Equipment;
}

export class InventorySystem {
  private playerInventories: Map<string, InventorySlot[]> = new Map();
  private maxInventorySlots: number = 100;

  createInventory(playerId: string): InventorySlot[] {
    const inventory: InventorySlot[] = [];
    this.playerInventories.set(playerId, inventory);
    return inventory;
  }

  addItem(playerId: string, itemId: string, quantity: number = 1, itemData?: Equipment): boolean {
    let inventory = this.playerInventories.get(playerId);
    if (!inventory) {
      inventory = this.createInventory(playerId);
    }

    // Check if item already exists
    const existingSlot = inventory.find(slot => slot.itemId === itemId);
    if (existingSlot) {
      existingSlot.quantity += quantity;
      return true;
    }

    // Create new slot
    if (inventory.length >= this.maxInventorySlots) {
      return false; // Inventory full
    }

    inventory.push({
      itemId,
      quantity,
      itemData
    });

    return true;
  }

  removeItem(playerId: string, itemId: string, quantity: number = 1): boolean {
    const inventory = this.playerInventories.get(playerId);
    if (!inventory) return false;

    const slot = inventory.find(s => s.itemId === itemId);
    if (!slot || slot.quantity < quantity) return false;

    slot.quantity -= quantity;

    if (slot.quantity === 0) {
      const index = inventory.indexOf(slot);
      inventory.splice(index, 1);
    }

    return true;
  }

  hasItem(playerId: string, itemId: string, quantity: number = 1): boolean {
    const inventory = this.playerInventories.get(playerId);
    if (!inventory) return false;

    const slot = inventory.find(s => s.itemId === itemId);
    return slot ? slot.quantity >= quantity : false;
  }

  getItemQuantity(playerId: string, itemId: string): number {
    const inventory = this.playerInventories.get(playerId);
    if (!inventory) return 0;

    const slot = inventory.find(s => s.itemId === itemId);
    return slot ? slot.quantity : 0;
  }

  getInventory(playerId: string): InventorySlot[] {
    return this.playerInventories.get(playerId) || [];
  }

  getInventorySize(playerId: string): number {
    const inventory = this.playerInventories.get(playerId);
    return inventory ? inventory.length : 0;
  }

  getMaxInventorySlots(): number {
    return this.maxInventorySlots;
  }

  setMaxInventorySlots(slots: number) {
    this.maxInventorySlots = Math.max(10, slots);
  }

  sortInventory(playerId: string) {
    const inventory = this.playerInventories.get(playerId);
    if (inventory) {
      inventory.sort((a, b) => a.itemId.localeCompare(b.itemId));
    }
  }

  clearInventory(playerId: string): boolean {
    const inventory = this.playerInventories.get(playerId);
    if (!inventory) return false;

    inventory.length = 0;
    return true;
  }

  swapItems(playerId: string, slot1: number, slot2: number): boolean {
    const inventory = this.playerInventories.get(playerId);
    if (!inventory || slot1 >= inventory.length || slot2 >= inventory.length) {
      return false;
    }

    [inventory[slot1], inventory[slot2]] = [inventory[slot2], inventory[slot1]];
    return true;
  }

  splitStack(playerId: string, slot: number, quantity: number): boolean {
    const inventory = this.playerInventories.get(playerId);
    if (!inventory || slot >= inventory.length) return false;

    const sourceSlot = inventory[slot];
    if (sourceSlot.quantity <= quantity) return false;

    if (inventory.length >= this.maxInventorySlots) return false;

    sourceSlot.quantity -= quantity;
    inventory.push({
      itemId: sourceSlot.itemId,
      quantity,
      itemData: sourceSlot.itemData
    });

    return true;
  }

  mergeStacks(playerId: string, slot1: number, slot2: number): boolean {
    const inventory = this.playerInventories.get(playerId);
    if (!inventory || slot1 >= inventory.length || slot2 >= inventory.length) {
      return false;
    }

    const slot1Item = inventory[slot1];
    const slot2Item = inventory[slot2];

    if (slot1Item.itemId !== slot2Item.itemId) return false;

    slot1Item.quantity += slot2Item.quantity;
    inventory.splice(slot2, 1);

    return true;
  }

  getItemsByType(playerId: string, type: string): InventorySlot[] {
    const inventory = this.playerInventories.get(playerId);
    if (!inventory) return [];

    return inventory.filter(slot => {
      if (slot.itemData && slot.itemData.type === type) {
        return true;
      }
      return false;
    });
  }

  getTotalWeight(playerId: string): number {
    const inventory = this.playerInventories.get(playerId);
    if (!inventory) return 0;

    let weight = 0;
    for (const slot of inventory) {
      weight += this.getItemWeight(slot.itemId) * slot.quantity;
    }

    return weight;
  }

  private getItemWeight(itemId: string): number {
    const weights: Record<string, number> = {
      gold: 0.01,
      mana_potion: 0.5,
      health_potion: 0.5,
      leather_armor: 5,
      iron_sword: 3,
      wood_bow: 2,
      staff: 2,
      shield: 4
    };

    return weights[itemId] || 1;
  }
}

export class StorageSystem {
  private playerStorages: Map<string, InventorySlot[]> = new Map();
  private maxStorageSlots: number = 200;

  createStorage(playerId: string): InventorySlot[] {
    const storage: InventorySlot[] = [];
    this.playerStorages.set(playerId, storage);
    return storage;
  }

  addToStorage(playerId: string, itemId: string, quantity: number): boolean {
    let storage = this.playerStorages.get(playerId);
    if (!storage) {
      storage = this.createStorage(playerId);
    }

    const existingSlot = storage.find(slot => slot.itemId === itemId);
    if (existingSlot) {
      existingSlot.quantity += quantity;
      return true;
    }

    if (storage.length >= this.maxStorageSlots) {
      return false;
    }

    storage.push({ itemId, quantity });
    return true;
  }

  removeFromStorage(playerId: string, itemId: string, quantity: number): boolean {
    const storage = this.playerStorages.get(playerId);
    if (!storage) return false;

    const slot = storage.find(s => s.itemId === itemId);
    if (!slot || slot.quantity < quantity) return false;

    slot.quantity -= quantity;
    if (slot.quantity === 0) {
      const index = storage.indexOf(slot);
      storage.splice(index, 1);
    }

    return true;
  }

  getStorage(playerId: string): InventorySlot[] {
    return this.playerStorages.get(playerId) || [];
  }
}
