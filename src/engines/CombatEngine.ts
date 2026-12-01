import { Player, Monster, Spell, SpellEffect, StatusEffect } from "../types/index.js";

interface CombatAction {
  attacker: Player | Monster;
  defender: Player | Monster;
  spell?: Spell;
  damage: number;
  critical: boolean;
  dodged: boolean;
  statusEffects: StatusEffect[];
  timestamp: number;
}

interface DamageCalculation {
  baseDamage: number;
  multiplier: number;
  resistance: number;
  finalDamage: number;
  isCritical: boolean;
  isDodged: boolean;
}

export class CombatEngine {
  private activeStatusEffects: Map<string, StatusEffect[]> = new Map();
  private combatLog: CombatAction[] = [];
  private cooldowns: Map<string, Map<string, number>> = new Map();

  calculateDamage(
    attacker: Player | Monster,
    defender: Player | Monster,
    spell: Spell
  ): DamageCalculation {
    const baseDamage = spell.effect.value;
    const attackerBuff = this.calculateAttackerBuff(attacker, spell);
    const defenderResistance = this.calculateDefenderResistance(defender, spell);

    const multipliedDamage = baseDamage * attackerBuff;
    const finalDamage = Math.max(1, multipliedDamage - defenderResistance);

    const isCritical = this.calculateCritical(attacker);
    const isDodged = this.calculateDodge(attacker, defender);

    const damageAmount = isCritical ? finalDamage * 1.5 : finalDamage;

    return {
      baseDamage,
      multiplier: attackerBuff,
      resistance: defenderResistance,
      finalDamage: isDodged ? 0 : Math.floor(damageAmount),
      isCritical: isCritical && !isDodged,
      isDodged
    };
  }

  private calculateAttackerBuff(attacker: Player | Monster, spell: Spell): number {
    let multiplier = 1;

    if ("stats" in attacker) {
      const stats = attacker.stats;
      if (spell.effect.type === "damage") {
        const spellPower = (stats.intelligence + stats.wisdom) / 100;
        multiplier *= 1 + spellPower;
      }
    }

    const statusEffects = this.activeStatusEffects.get(attacker.id) || [];
    for (const effect of statusEffects) {
      if (effect.type === "strength-boost") {
        multiplier *= 1 + effect.value / 100;
      }
    }

    return multiplier;
  }

  private calculateDefenderResistance(defender: Player | Monster, spell: Spell): number {
    if (!("stats" in defender)) return 0;

    const stats = defender.stats;
    let resistance = stats.armor / 2;

    if (spell.effect.type === "damage") {
      resistance += stats.magicResistance / 3;
    }

    const statusEffects = this.activeStatusEffects.get(defender.id) || [];
    for (const effect of statusEffects) {
      if (effect.type === "shield") {
        resistance += effect.value;
      }
    }

    return resistance;
  }

  private calculateCritical(attacker: Player | Monster): boolean {
    if (!("stats" in attacker)) return false;
    const dexterity = attacker.stats.dexterity;
    const critChance = Math.min(50, dexterity / 5);
    return Math.random() * 100 < critChance;
  }

  private calculateDodge(attacker: Player | Monster, defender: Player | Monster): boolean {
    if (!("stats" in defender)) return false;
    const dexterity = defender.stats.dexterity;
    const dodgeChance = Math.min(30, dexterity / 7);
    return Math.random() * 100 < dodgeChance;
  }

  applyDamage(entity: Player | Monster, damage: number): number {
    const actualDamage = Math.min(damage, entity.health);
    entity.health -= actualDamage;
    return actualDamage;
  }

  applyHealing(entity: Player | Monster, amount: number): number {
    const maxHealth = entity.maxHealth;
    const actualHealing = Math.min(amount, maxHealth - entity.health);
    entity.health += actualHealing;
    return actualHealing;
  }

  applyStatusEffect(entityId: string, effect: StatusEffect) {
    if (!this.activeStatusEffects.has(entityId)) {
      this.activeStatusEffects.set(entityId, []);
    }
    this.activeStatusEffects.get(entityId)!.push(effect);
  }

  removeStatusEffect(entityId: string, effectType: string) {
    const effects = this.activeStatusEffects.get(entityId);
    if (effects) {
      this.activeStatusEffects.set(
        entityId,
        effects.filter(e => e.type !== effectType)
      );
    }
  }

  getStatusEffects(entityId: string): StatusEffect[] {
    return this.activeStatusEffects.get(entityId) || [];
  }

  canCastSpell(casterId: string, spell: Spell): boolean {
    if (!this.cooldowns.has(casterId)) {
      this.cooldowns.set(casterId, new Map());
    }

    const casterCooldowns = this.cooldowns.get(casterId)!;
    const now = Date.now();
    const lastCastTime = casterCooldowns.get(spell.id) || 0;

    return now - lastCastTime >= spell.cooldown * 1000;
  }

  setCooldown(casterId: string, spell: Spell) {
    if (!this.cooldowns.has(casterId)) {
      this.cooldowns.set(casterId, new Map());
    }
    this.cooldowns.get(casterId)!.set(spell.id, Date.now());
  }

  getRemainingCooldown(casterId: string, spellId: string): number {
    const casterCooldowns = this.cooldowns.get(casterId);
    if (!casterCooldowns) return 0;

    const lastCastTime = casterCooldowns.get(spellId) || 0;
    const elapsed = Date.now() - lastCastTime;
    return Math.max(0, elapsed);
  }

  recordCombatAction(action: CombatAction) {
    this.combatLog.push(action);
    if (this.combatLog.length > 1000) {
      this.combatLog.shift();
    }
  }

  getCombatLog(limit: number = 50): CombatAction[] {
    return this.combatLog.slice(-limit);
  }

  updateStatusEffects(deltaTime: number) {
    for (const [entityId, effects] of this.activeStatusEffects.entries()) {
      const remaining = effects
        .map(e => ({
          ...e,
          duration: e.duration - deltaTime
        }))
        .filter(e => e.duration > 0);

      if (remaining.length > 0) {
        this.activeStatusEffects.set(entityId, remaining);
      } else {
        this.activeStatusEffects.delete(entityId);
      }
    }
  }

  isAlive(entity: Player | Monster): boolean {
    return entity.health > 0;
  }
}
