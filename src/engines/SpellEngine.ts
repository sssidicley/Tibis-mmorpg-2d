import { Spell, Player, Monster, PlayerClass, SpellEffect, VisualEffect } from "../types/index.js";

export class SpellEngine {
  private spellDatabase: Map<string, Spell> = new Map();
  private classSpells: Map<PlayerClass, Spell[]> = new Map();

  constructor() {
    this.initializeSpells();
  }

  private initializeSpells() {
    Object.values(PlayerClass).forEach(playerClass => {
      this.classSpells.set(playerClass, []);
    });
  }

  createSpell(spell: Spell) {
    this.spellDatabase.set(spell.id, spell);
    for (const playerClass of spell.classes) {
      const classSpells = this.classSpells.get(playerClass) || [];
      classSpells.push(spell);
      this.classSpells.set(playerClass, classSpells);
    }
  }

  getSpell(id: string): Spell | undefined {
    return this.spellDatabase.get(id);
  }

  getClassSpells(playerClass: PlayerClass, level: number): Spell[] {
    const spells = this.classSpells.get(playerClass) || [];
    return spells
      .filter(s => s.level <= level)
      .sort((a, b) => a.level - b.level);
  }

  getProfessionSpells(playerClass: PlayerClass, level: number): Spell[] {
    if (level < 100) return [];
    const spells = this.classSpells.get(playerClass) || [];
    return spells
      .filter(s => s.professionLevel && s.professionLevel <= level)
      .sort((a, b) => (a.professionLevel || 0) - (b.professionLevel || 0));
  }

  getSpellsByEffect(effectType: SpellEffect["type"]): Spell[] {
    return Array.from(this.spellDatabase.values())
      .filter(s => s.effect.type === effectType);
  }

  calculateSpellDamage(spell: Spell, caster: Player | Monster, defender: Player | Monster): number {
    let baseDamage = spell.effect.value;

    if ("stats" in caster) {
      const intelligence = caster.stats.intelligence;
      const wisdom = caster.stats.wisdom;
      baseDamage *= 1 + (intelligence + wisdom) * 0.01;
    }

    if ("stats" in defender) {
      const resistance = Math.min(50, defender.stats.magicResistance / 2);
      baseDamage *= (100 - resistance) / 100;
    }

    return Math.floor(baseDamage);
  }

  generateVisualEffect(spell: Spell, targetPosition: Vec2): VisualEffect {
    const baseEffect = spell.visualEffect;
    return {
      ...baseEffect,
      particles: Math.floor(baseEffect.particles * (Math.random() * 0.3 + 0.85))
    };
  }

  validateSpellCast(
    caster: Player | Monster,
    spell: Spell,
    targetPosition: Vec2
  ): { valid: boolean; reason?: string } {
    if ("mana" in caster && caster.mana < spell.manaCost) {
      return { valid: false, reason: "Not enough mana" };
    }

    const distance = Math.sqrt(
      Math.pow(caster.position.x - targetPosition.x, 2) +
      Math.pow(caster.position.y - targetPosition.y, 2)
    );

    if (distance > spell.range) {
      return { valid: false, reason: "Target out of range" };
    }

    return { valid: true };
  }

  consumeMana(caster: Player | Monster, spell: Spell): boolean {
    if (!("mana" in caster)) return false;
    if (caster.mana < spell.manaCost) return false;

    caster.mana -= spell.manaCost;
    return true;
  }

  regenerateMana(entity: Player | Monster, amount: number) {
    if (!("mana" in entity)) return;
    const maxMana = this.getMaxMana(entity);
    entity.mana = Math.min(maxMana, entity.mana + amount);
  }

  private getMaxMana(entity: Player | Monster): number {
    if (!("stats" in entity)) return 0;
    return Math.floor(entity.stats.intelligence * 2 + entity.stats.wisdom);
  }
}

interface Vec2 {
  x: number;
  y: number;
}
