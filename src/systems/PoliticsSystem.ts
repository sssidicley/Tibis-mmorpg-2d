import { Player } from "../types/index.js";

export interface Vote {
  voterId: string;
  candidateId: string;
  timestamp: number;
}

export interface CityOfficial {
  playerId: string;
  position: "mayor" | "vice_mayor";
  cityId: string;
  startDate: number;
  endDate: number;
  voteCount: number;
}

export interface DailyBonus {
  playerId: string;
  cityId: string;
  amount: number;
  date: number;
}

export class PoliticsSystem {
  private votes: Map<string, Vote[]> = new Map(); // cityId -> votes
  private officials: Map<string, CityOfficial> = new Map();
  private playerTitles: Map<string, string> = new Map(); // playerId -> title
  private dailyBonuses: Map<string, DailyBonus[]> = new Map();
  private mayorGold: Map<string, number> = new Map();
  private viceMayorGold: Map<string, number> = new Map();

  initializeElection(cityId: string, cycleLength: number = 30) {
    const voteKey = `votes-${cityId}`;
    this.votes.set(voteKey, []);
  }

  vote(cityId: string, voterId: string, candidateId: string): boolean {
    const voteKey = `votes-${cityId}`;
    let cityVotes = this.votes.get(voteKey);

    if (!cityVotes) {
      cityVotes = [];
      this.votes.set(voteKey, cityVotes);
    }

    // Check if already voted
    if (cityVotes.some(v => v.voterId === voterId)) {
      return false;
    }

    cityVotes.push({
      voterId,
      candidateId,
      timestamp: Date.now()
    });

    return true;
  }

  changeVote(cityId: string, voterId: string, newCandidateId: string): boolean {
    const voteKey = `votes-${cityId}`;
    const cityVotes = this.votes.get(voteKey);

    if (!cityVotes) return false;

    const voteIndex = cityVotes.findIndex(v => v.voterId === voterId);
    if (voteIndex === -1) return false;

    cityVotes[voteIndex].candidateId = newCandidateId;
    return true;
  }

  hasVoted(cityId: string, voterId: string): boolean {
    const voteKey = `votes-${cityId}`;
    const cityVotes = this.votes.get(voteKey);

    return cityVotes ? cityVotes.some(v => v.voterId === voterId) : false;
  }

  getVoteCount(cityId: string, candidateId: string): number {
    const voteKey = `votes-${cityId}`;
    const cityVotes = this.votes.get(voteKey);

    return cityVotes ? cityVotes.filter(v => v.candidateId === candidateId).length : 0;
  }

  endElection(cityId: string, residents: string[]): { mayorId: string; viceMayorId: string } | null {
    const voteKey = `votes-${cityId}`;
    const cityVotes = this.votes.get(voteKey) || [];

    if (cityVotes.length === 0) return null;

    // Count votes for each candidate
    const voteCounts = new Map<string, number>();
    for (const vote of cityVotes) {
      voteCounts.set(vote.candidateId, (voteCounts.get(vote.candidateId) || 0) + 1);
    }

    // Sort by vote count
    const sorted = Array.from(voteCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2);

    if (sorted.length < 2) return null;

    const mayorId = sorted[0][0];
    const viceMayorId = sorted[1][0];

    const cycleStart = Date.now();
    const cycleEnd = cycleStart + 30 * 24 * 60 * 60 * 1000;

    // Store officials
    const mayorKey = `${cityId}-mayor`;
    const viceMayorKey = `${cityId}-vice-mayor`;

    this.officials.set(mayorKey, {
      playerId: mayorId,
      position: "mayor",
      cityId,
      startDate: cycleStart,
      endDate: cycleEnd,
      voteCount: sorted[0][1]
    });

    this.officials.set(viceMayorKey, {
      playerId: viceMayorId,
      position: "vice_mayor",
      cityId,
      startDate: cycleStart,
      endDate: cycleEnd,
      voteCount: sorted[1][1]
    });

    // Update titles
    const mayorTitle = `Prefeito da ${cityId}`;
    const viceMayorTitle = `Vice-Prefeito da ${cityId}`;

    this.playerTitles.set(mayorId, mayorTitle);
    this.playerTitles.set(viceMayorId, viceMayorTitle);

    // Clear votes for next election
    this.votes.set(voteKey, []);

    return { mayorId, viceMayorId };
  }

  getTitle(playerId: string): string | undefined {
    return this.playerTitles.get(playerId);
  }

  setTitle(playerId: string, title: string) {
    this.playerTitles.set(playerId, title);
  }

  removeTitles(cityId: string) {
    const mayorKey = `${cityId}-mayor`;
    const viceMayorKey = `${cityId}-vice-mayor`;

    const mayor = this.officials.get(mayorKey);
    const viceMayor = this.officials.get(viceMayorKey);

    if (mayor) {
      this.playerTitles.delete(mayor.playerId);
    }
    if (viceMayor) {
      this.playerTitles.delete(viceMayor.playerId);
    }
  }

  getMayor(cityId: string): CityOfficial | undefined {
    return this.officials.get(`${cityId}-mayor`);
  }

  getViceMayor(cityId: string): CityOfficial | undefined {
    return this.officials.get(`${cityId}-vice-mayor`);
  }

  updateMayorGold(cityId: string, gold: number) {
    const key = `${cityId}-mayor-gold`;
    this.mayorGold.set(key, gold);
  }

  updateViceMayorGold(cityId: string, gold: number) {
    const key = `${cityId}-vice-mayor-gold`;
    this.viceMayorGold.set(key, gold);
  }

  distributeDailyBonus(cityId: string, residents: string[]): Map<string, number> {
    const bonuses = new Map<string, number>();

    const mayor = this.getMayor(cityId);
    const viceMayor = this.getViceMayor(cityId);

    if (!mayor || !viceMayor) return bonuses;

    const mayorKey = `${cityId}-mayor-gold`;
    const viceMayorKey = `${cityId}-vice-mayor-gold`;

    const mayorGold = this.mayorGold.get(mayorKey) || 0;
    const viceMayorGold = this.viceMayorGold.get(viceMayorKey) || 0;

    const mayorBonus = Math.floor(mayorGold * 0.0005); // 0.05%
    const viceMayorBonus = Math.floor(viceMayorGold * 0.0002); // 0.02%

    for (const resident of residents) {
      const totalBonus = mayorBonus + viceMayorBonus;
      bonuses.set(resident, totalBonus);

      this.dailyBonuses.set(resident, [
        ...(this.dailyBonuses.get(resident) || []),
        {
          playerId: resident,
          cityId,
          amount: totalBonus,
          date: Date.now()
        }
      ]);
    }

    return bonuses;
  }

  getElectionStatus(cityId: string, residents: string[]): {
    isActive: boolean;
    endTime: number;
    residents: string[];
    hasVoted: boolean[];
    voteCounts: Map<string, number>;
  } {
    const voteKey = `votes-${cityId}`;
    const cityVotes = this.votes.get(voteKey) || [];

    const voteCounts = new Map<string, number>();
    for (const vote of cityVotes) {
      voteCounts.set(vote.candidateId, (voteCounts.get(vote.candidateId) || 0) + 1);
    }

    const hasVoted = residents.map(r => cityVotes.some(v => v.voterId === r));

    return {
      isActive: true,
      endTime: Date.now() + 30 * 24 * 60 * 60 * 1000,
      residents,
      hasVoted,
      voteCounts
    };
  }

  getDailyBonusHistory(playerId: string, limit: number = 30): DailyBonus[] {
    return (this.dailyBonuses.get(playerId) || []).slice(-limit);
  }

  getTotalBonuses(playerId: string): number {
    return (this.dailyBonuses.get(playerId) || [])
      .reduce((sum, bonus) => sum + bonus.amount, 0);
  }

  checkElectionExpiration(cityId: string): boolean {
    const mayor = this.getMayor(cityId);

    if (!mayor) return false;

    const now = Date.now();
    if (now > mayor.endDate) {
      this.removeTitles(cityId);
      this.officials.delete(`${cityId}-mayor`);
      this.officials.delete(`${cityId}-vice-mayor`);
      return true;
    }

    return false;
  }

  getTimeUntilElection(cityId: string): number {
    const mayor = this.getMayor(cityId);
    if (!mayor) return 0;

    const remaining = mayor.endDate - Date.now();
    return Math.max(0, remaining);
  }

  getDaysUntilElection(cityId: string): number {
    const ms = this.getTimeUntilElection(cityId);
    return Math.ceil(ms / (24 * 60 * 60 * 1000));
  }
}
