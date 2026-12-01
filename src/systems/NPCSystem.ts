import { NPC, Dialogue, DialogueOption, Vec2 } from "../types/index.js";

export class NPCSystem {
  private npcs: Map<string, NPC> = new Map();
  private dialogueStates: Map<string, string> = new Map();

  createNPC(id: string, name: string, position: Vec2, spriteId: string): NPC {
    const npc: NPC = {
      id,
      name,
      position,
      spriteId,
      dialogues: []
    };

    this.npcs.set(id, npc);
    return npc;
  }

  addDialogue(npcId: string, dialogue: Dialogue) {
    const npc = this.npcs.get(npcId);
    if (npc) {
      npc.dialogues.push(dialogue);
    }
  }

  startDialogue(playerId: string, npcId: string): Dialogue | undefined {
    const npc = this.npcs.get(npcId);
    if (!npc || npc.dialogues.length === 0) return undefined;

    const startDialogue = npc.dialogues[0];
    this.dialogueStates.set(playerId, startDialogue.id);
    return startDialogue;
  }

  selectDialogueOption(playerId: string, optionIndex: number): Dialogue | undefined {
    const currentDialogueId = this.dialogueStates.get(playerId);
    if (!currentDialogueId) return undefined;

    const npcId = Array.from(this.npcs.values()).find(npc =>
      npc.dialogues.some(d => d.id === currentDialogueId)
    )?.id;

    if (!npcId) return undefined;

    const npc = this.npcs.get(npcId);
    if (!npc) return undefined;

    const currentDialogue = npc.dialogues.find(d => d.id === currentDialogueId);
    if (!currentDialogue || optionIndex >= currentDialogue.options.length) return undefined;

    const selectedOption = currentDialogue.options[optionIndex];
    if (!selectedOption.nextDialogueId) {
      this.dialogueStates.delete(playerId);
      return undefined;
    }

    const nextDialogue = npc.dialogues.find(d => d.id === selectedOption.nextDialogueId);
    if (nextDialogue) {
      this.dialogueStates.set(playerId, nextDialogue.id);
    }

    return nextDialogue;
  }

  getNPC(id: string): NPC | undefined {
    return this.npcs.get(id);
  }

  getNearbyNPCs(position: Vec2, range: number): NPC[] {
    return Array.from(this.npcs.values()).filter(npc => {
      const dx = npc.position.x - position.x;
      const dy = npc.position.y - position.y;
      return Math.sqrt(dx * dx + dy * dy) <= range;
    });
  }

  createDefaultMerchant(id: string, name: string, position: Vec2): NPC {
    const npc = this.createNPC(id, name, position, "merchant");

    this.addDialogue(npc.id, {
      id: "merchant-greet",
      text: `Greetings, traveler! Welcome to my shop. What would you like to buy or sell?`,
      options: [
        { text: "Show me your wares", nextDialogueId: "merchant-wares" },
        { text: "I'll come back later", nextDialogueId: undefined }
      ]
    });

    this.addDialogue(npc.id, {
      id: "merchant-wares",
      text: "Here are my finest items. Feel free to browse.",
      options: [
        { text: "Back", nextDialogueId: "merchant-greet" }
      ]
    });

    return npc;
  }

  createDefaultTrainer(id: string, name: string, position: Vec2, className: string): NPC {
    const npc = this.createNPC(id, name, position, "trainer");

    this.addDialogue(npc.id, {
      id: "trainer-greet",
      text: `Hail, fellow ${className}! I can teach you the ways of our class.`,
      options: [
        { text: "Teach me", nextDialogueId: "trainer-spells" },
        { text: "Perhaps later", nextDialogueId: undefined }
      ]
    });

    this.addDialogue(npc.id, {
      id: "trainer-spells",
      text: "I shall impart my knowledge upon you. Practice well!",
      options: [
        { text: "Back", nextDialogueId: "trainer-greet" }
      ]
    });

    return npc;
  }
}
