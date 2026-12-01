import { Player, Spell } from "../types/index.js";

export interface PvPMatch {
  id: string;
  player1Id: string;
  player2Id: string;
  startTime: number;
  endTime?: number;
  winner?: string;
  player1Health: number;
  player2Health: number;
  status: "waiting" | "ongoing" | "finished";
}

export interface PvPStats {
  playerId: string;
  wins: number;
  losses: number;
  totalMatches: number;
  rating: number;
  winStreak: number;
  maxWinStreak: number;
}

export class PvPSystem {
  private matches: Map<string, PvPMatch> = new Map();
  private playerStats: Map<string, PvPStats> = new Map();
  private matchQueue: string[] = [];

  createMatch(id: string, player1Id: string, player2Id: string): PvPMatch {
    const match: PvPMatch = {
      id,
      player1Id,
      player2Id,
      startTime: Date.now(),
      player1Health: 100,
      player2Health: 100,
      status: "waiting"
    };

    this.matches.set(id, match);
    return match;
  }

  startMatch(matchId: string): boolean {
    const match = this.matches.get(matchId);
    if (!match) return false;

    match.status = "ongoing";
    return true;
  }

  endMatch(matchId: string, winnerId: string, loser1Health: number): boolean {
    const match = this.matches.get(matchId);
    if (!match) return false;

    match.status = "finished";
    match.endTime = Date.now();
    match.winner = winnerId;

    // Update player stats
    this.updatePlayerStats(match.player1Id, match.player2Id, winnerId);

    return true;
  }

  private updatePlayerStats(player1Id: string, player2Id: string, winnerId: string) {
    const ensureStats = (playerId: string) => {
      if (!this.playerStats.has(playerId)) {
        this.playerStats.set(playerId, {
          playerId,
          wins: 0,
          losses: 0,
          totalMatches: 0,
          rating: 1000,
          winStreak: 0,
          maxWinStreak: 0
        });
      }
    };

    ensureStats(player1Id);
    ensureStats(player2Id);

    const stats1 = this.playerStats.get(player1Id)!;
    const stats2 = this.playerStats.get(player2Id)!;

    if (winnerId === player1Id) {
      stats1.wins++;
      stats1.winStreak++;
      stats1.maxWinStreak = Math.max(stats1.maxWinStreak, stats1.winStreak);
      stats2.losses++;
      stats2.winStreak = 0;

      // ELO-like rating system
      const ratingChange = Math.floor(32 * (1 - this.expectedWinProbability(stats1.rating, stats2.rating)));
      stats1.rating += ratingChange;
      stats2.rating -= ratingChange;
    } else {
      stats2.wins++;
      stats2.winStreak++;
      stats2.maxWinStreak = Math.max(stats2.maxWinStreak, stats2.winStreak);
      stats1.losses++;
      stats1.winStreak = 0;

      const ratingChange = Math.floor(32 * (1 - this.expectedWinProbability(stats2.rating, stats1.rating)));
      stats2.rating += ratingChange;
      stats1.rating -= ratingChange;
    }

    stats1.totalMatches++;
    stats2.totalMatches++;

    stats1.rating = Math.max(0, stats1.rating);
    stats2.rating = Math.max(0, stats2.rating);
  }

  private expectedWinProbability(rating1: number, rating2: number): number {
    return 1 / (1 + Math.pow(10, (rating2 - rating1) / 400));
  }

  getPlayerStats(playerId: string): PvPStats | undefined {
    return this.playerStats.get(playerId);
  }

  getWinRate(playerId: string): number {
    const stats = this.playerStats.get(playerId);
    if (!stats || stats.totalMatches === 0) return 0;
    return (stats.wins / stats.totalMatches) * 100;
  }

  getRanking(): PvPStats[] {
    return Array.from(this.playerStats.values())
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 100);
  }

  getLeaderboard(limit: number = 10): PvPStats[] {
    return this.getRanking().slice(0, limit);
  }

  joinQueue(playerId: string): boolean {
    if (this.matchQueue.includes(playerId)) return false;

    this.matchQueue.push(playerId);

    if (this.matchQueue.length >= 2) {
      const player1 = this.matchQueue.shift();
      const player2 = this.matchQueue.shift();

      if (player1 && player2) {
        const matchId = `pvp-${Date.now()}-${Math.random()}`;
        this.createMatch(matchId, player1, player2);
        return true;
      }
    }

    return false;
  }

  leaveQueue(playerId: string): boolean {
    const index = this.matchQueue.indexOf(playerId);
    if (index === -1) return false;

    this.matchQueue.splice(index, 1);
    return true;
  }

  getQueuePosition(playerId: string): number {
    return this.matchQueue.indexOf(playerId);
  }

  getQueueSize(): number {
    return this.matchQueue.length;
  }

  applyDamageInMatch(matchId: string, targetPlayerId: string, damage: number): number {
    const match = this.matches.get(matchId);
    if (!match || match.status !== "ongoing") return 0;

    let actualDamage = 0;

    if (targetPlayerId === match.player1Id) {
      actualDamage = Math.min(damage, match.player1Health);
      match.player1Health -= actualDamage;

      if (match.player1Health <= 0) {
        this.endMatch(matchId, match.player2Id, 0);
      }
    } else if (targetPlayerId === match.player2Id) {
      actualDamage = Math.min(damage, match.player2Health);
      match.player2Health -= actualDamage;

      if (match.player2Health <= 0) {
        this.endMatch(matchId, match.player1Id, 0);
      }
    }

    return actualDamage;
  }

  getMatch(matchId: string): PvPMatch | undefined {
    return this.matches.get(matchId);
  }

  getPlayerMatches(playerId: string, limit: number = 10): PvPMatch[] {
    return Array.from(this.matches.values())
      .filter(m => m.player1Id === playerId || m.player2Id === playerId)
      .sort((a, b) => (b.endTime || 0) - (a.endTime || 0))
      .slice(0, limit);
  }

  createArena(name: string, minLevel: number, maxLevel: number, maxPlayers: number = 2) {
    return {
      id: `arena-${Date.now()}`,
      name,
      minLevel,
      maxLevel,
      maxPlayers,
      currentPlayers: 0,
      createdAt: Date.now()
    };
  }
}
