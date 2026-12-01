# Tibis MMORPG 2D - Housing & Politics System Guide

Complete guide for the city housing and political system.

## Housing System Overview

Players can rent houses in cities, decorate them with furniture and decorations, and even participate in city governance.

### Creating Cities and Houses

```typescript
import { HousingSystem } from './src/systems/HousingSystem';
import { CITIES, FURNITURE_DEFINITIONS, DECORATION_DEFINITIONS } from './src/data/CityDefinitions';

const housingSystem = new HousingSystem();

// Create all default cities
housingSystem.createDefaultCities();

// Or create a custom city
const myCity = housingSystem.createCity(
  'my-city',
  'My Custom City',
  { x: 1000, y: 1000 },
  3
);

// Get a city
const tibiaCityData = housingSystem.getCity('city-tibia');
console.log(`${tibiaCityData.name} has ${tibiaCityData.population} residents`);
```

### Renting Houses

```typescript
// Player rents a house for 30 days at 100 gold per day
const totalCost = 100 * 30; // 3000 gold
let playerGold = 5000;

if (playerGold >= totalCost) {
  const success = housingSystem.rentHouse(
    player.id,
    'house-city-tibia-0',
    playerGold,
    30
  );

  if (success) {
    playerGold -= totalCost;
    console.log(`House rented successfully for ${totalCost} gold`);
  }
}

// Get player's house
const myHouse = housingSystem.getPlayerHouse(player.id);
console.log(`Your house is at ${myHouse.position.x}, ${myHouse.position.y}`);
```

### Managing Furniture and Decorations

```typescript
// Add furniture to house
const bed = {
  id: `bed-${Date.now()}`,
  name: "Luxury Bed",
  type: "bed" as const,
  position: { x: 10, y: 10 },
  usable: true,
  effects: { health_regen: 5, mana_regen: 3 }
};

housingSystem.addFurniture(myHouse.id, bed);

// Use furniture (rest in bed)
housingSystem.useFurniture(myHouse.id, bed.id, player.id);

// Add decoration
const decoration = {
  id: `decor-${Date.now()}`,
  name: "Gold Statue",
  position: { x: 15, y: 15 },
  spriteId: "statue_gold",
  rarity: "rare" as const
};

housingSystem.addDecoration(myHouse.id, decoration);

// Remove items
housingSystem.removeDecoration(myHouse.id, decoration.id);
housingSystem.removeFurniture(myHouse.id, bed.id);
```

### House Upgrades

```typescript
// Upgrade house to increase furniture slots and level
const upgraded = housingSystem.upgradeHouse(myHouse.id);

if (upgraded) {
  const upgradedHouse = housingSystem.getHouse(myHouse.id);
  console.log(`House now level ${upgradedHouse.level}`);
  console.log(`Can hold ${upgradedHouse.maxFurniture} furniture items`);
}
```

## Politics System Overview

Every 30 days, city residents vote to elect a Mayor and Vice-Mayor who provide daily bonuses to all residents.

### Election System

```typescript
import { PoliticsSystem } from './src/systems/PoliticsSystem';

const politicsSystem = new PoliticsSystem();

// Initialize election for a city
politicsSystem.initializeElection('city-tibia');

// Get election status
const status = politicsSystem.getElectionStatus('city-tibia', residents);
console.log(`Election active until: ${new Date(status.endTime)}`);
console.log(`${residents.length} residents eligible to vote`);
```

### Voting

```typescript
// Player votes for a candidate
const success = politicsSystem.vote('city-tibia', player.id, candidateId);

if (success) {
  console.log(`Your vote for ${candidateId} has been recorded`);
} else {
  console.log('You have already voted in this election');
}

// Change vote
politicsSystem.changeVote('city-tibia', player.id, newCandidateId);

// Check if already voted
if (politicsSystem.hasVoted('city-tibia', player.id)) {
  console.log('You have already voted');
}

// Get vote count for a candidate
const voteCount = politicsSystem.getVoteCount('city-tibia', candidateId);
console.log(`${candidateId} has ${voteCount} votes`);
```

### Election Results

```typescript
// End election and get results
const results = politicsSystem.endElection('city-tibia', residents);

if (results) {
  console.log(`Mayor elected: ${results.mayorId}`);
  console.log(`Vice-Mayor elected: ${results.viceMayorId}`);

  // Get official information
  const mayor = politicsSystem.getMayor('city-tibia');
  const viceMayor = politicsSystem.getViceMayor('city-tibia');

  console.log(`Mayor term ends in ${politicsSystem.getDaysUntilElection('city-tibia')} days`);
}
```

### Titles and Recognition

```typescript
// Get player's title
const title = politicsSystem.getTitle(player.id);
if (title) {
  console.log(`Your title: ${title}`);
  // Display as "PlayerName - Prefeito da Tibia City"
}

// Set custom title
politicsSystem.setTitle(player.id, 'Prefeito da Tibia City');
```

## Daily Economic System

### Gold Distribution

```typescript
// Update mayor's banked gold
const mayorBankedGold = 1000000; // 1 million gold
politicsSystem.updateMayorGold('city-tibia', mayorBankedGold);

// Update vice-mayor's banked gold
const viceMayorBankedGold = 500000; // 500k gold
politicsSystem.updateViceMayorGold('city-tibia', viceMayorBankedGold);

// Distribute daily bonuses to all residents
const residents = housingSystem.getCityResidents('city-tibia');
const bonuses = politicsSystem.distributeDailyBonus('city-tibia', residents);

// Each resident receives:
// Mayor: 0.05% of their banked gold = 500 gold
// Vice-Mayor: 0.02% of their banked gold = 100 gold
// Total per resident: 600 gold per day

for (const [playerId, bonusAmount] of bonuses.entries()) {
  console.log(`${playerId} received ${bonusAmount} gold bonus`);
  // Add to player inventory
  inventory.addItem(playerId, 'gold', bonusAmount);
}
```

### Tracking Benefits

```typescript
// Get daily bonus history for a player
const bonusHistory = politicsSystem.getDailyBonusHistory(player.id, 30);

for (const bonus of bonusHistory) {
  console.log(`${bonus.date}: +${bonus.amount} gold from ${bonus.cityId}`);
}

// Get total bonuses received
const totalBonuses = politicsSystem.getTotalBonuses(player.id);
console.log(`Total bonuses received: ${totalBonuses} gold`);
```

## Automated Systems

### Daily Maintenance Task

```typescript
// Run daily to distribute bonuses
async function dailyMaintenance() {
  const cities = ['city-tibia', 'city-venore', 'city-ankrahmun', 'city-PORT'];

  for (const cityId of cities) {
    // Check if election has expired
    if (politicsSystem.checkElectionExpiration(cityId)) {
      console.log(`Election ended in ${cityId}`);
      // Trigger new election
      politicsSystem.initializeElection(cityId);
    }

    // Distribute daily bonuses
    const residents = housingSystem.getCityResidents(cityId);
    const bonuses = politicsSystem.distributeDailyBonus(cityId, residents);

    // Add bonuses to player accounts
    for (const [playerId, bonusAmount] of bonuses.entries()) {
      // Update player's gold
      await updatePlayerGold(playerId, bonusAmount);
    }

    console.log(`Distributed ${bonuses.size} bonuses in ${cityId}`);
  }
}
```

### Rent Expiration Check

```typescript
// Run daily to check expired rents
async function checkRentExpiration() {
  const cities = ['city-tibia', 'city-venore', 'city-ankrahmun', 'city-PORT'];

  for (const cityId of cities) {
    const evicted = housingSystem.checkRentExpiration(cityId);

    for (const playerId of evicted) {
      console.log(`${playerId} has been evicted from their house in ${cityId}`);
      // Send notification to player
      // Trigger eviction event
    }
  }
}
```

## UI Display Examples

### Login Screen - Election Voting

```typescript
// After login, show election voting screen if applicable
function showElectionScreen(player) {
  const city = housingSystem.getCity(player.cityId);
  const status = politicsSystem.getElectionStatus(city.id, city.residents);

  if (!status.hasVoted[city.residents.indexOf(player.id)]) {
    displayElectionVoting(
      city.residents,
      status.voteCounts,
      (candidateId) => {
        politicsSystem.vote(city.id, player.id, candidateId);
      }
    );
  }
}
```

### Character Sheet - Mayor Title

```typescript
// Display player information
function displayCharacterSheet(player) {
  const title = politicsSystem.getTitle(player.id);

  if (title) {
    console.log(`Name: ${player.name}`);
    console.log(`Title: ${title}`);
    console.log(`Level: ${player.level}`);
    // Show with special visual indicator
  }
}
```

### House Management Screen

```typescript
// Show player's house information
function showHouseManagement(player) {
  const house = housingSystem.getPlayerHouse(player.id);

  if (!house) {
    console.log('You do not own a house');
    return;
  }

  console.log(`House Level: ${house.level}`);
  console.log(`Furniture Slots: ${house.furniture.length}/${house.maxFurniture}`);
  console.log(`Rented Until: ${new Date(house.rentedUntil)}`);
  console.log('Furniture:');

  for (const item of house.furniture) {
    console.log(`- ${item.name} at (${item.position.x}, ${item.position.y})`);
  }

  console.log('Decorations:');
  for (const decor of house.decorations) {
    console.log(`- ${decor.name} (${decor.rarity})`);
  }
}
```

## Economy Formula

### Mayor Bonus Calculation

```
Mayor's Banked Gold: 1,000,000
Daily Bonus per Resident: 1,000,000 × 0.0005 = 500 gold

If 50 residents:
Mayor distributes: 500 × 50 = 25,000 gold per day
Over 30 days: 750,000 gold distributed

Vice-Mayor:
500,000 × 0.0002 = 100 gold per resident
100 × 50 = 5,000 gold per day
Over 30 days: 150,000 gold distributed
```

### City Treasury

```
City gets 10% of all rent payments:
House rent: 100 gold
City gains: 10 gold

With 20 rented houses in a city:
Daily revenue: 1 house × 100 gold × 10% = 10 gold
Monthly revenue: 10 × 30 = 300 gold

City treasury can be used for:
- City improvements
- Event prizes
- Infrastructure upgrades
```

## Integration with Other Systems

### Quest Integration

```typescript
class CityQuestSystem {
  constructor(
    private housing: HousingSystem,
    private politics: PoliticsSystem
  ) {}

  createMayorQuest(cityId: string, questGiver: string) {
    return {
      id: `mayor-quest-${cityId}`,
      name: `Help the Mayor of ${cityId}`,
      description: `The Mayor needs your help!`,
      rewards: {
        experience: 5000,
        gold: 1000,
        mayoral_favor: 1
      }
    };
  }

  createCityDevelopmentQuest(cityId: string) {
    return {
      id: `development-quest-${cityId}`,
      name: `Build up ${cityId}`,
      description: `Help improve the city's infrastructure`,
      rewards: {
        experience: 3000,
        gold: 500,
        city_reputation: 1
      }
    };
  }
}
```

### Achievement Integration

```typescript
// Achievements related to housing and politics
const POLITICAL_ACHIEVEMENTS = {
  first_house: {
    id: "first-house",
    name: "Homeowner",
    description: "Rent your first house",
    reward: 500
  },

  decorated_house: {
    id: "decorated-house",
    name: "Interior Decorator",
    description: "Place 10 furniture items in your house",
    reward: 1000
  },

  mayor: {
    id: "mayor",
    name: "Mayor",
    description: "Become a city mayor",
    reward: 5000
  },

  consecutive_mayor: {
    id: "consecutive-mayor",
    name: "Seasoned Leader",
    description: "Be elected mayor for 3 consecutive terms",
    reward: 10000
  },

  wealth_contributor: {
    id: "wealth-contributor",
    name: "Wealth Contributor",
    description: "Receive 100,000 gold from city bonuses",
    reward: 2000
  }
};
```

## Next Steps

1. **Guild Housing**: Guilds can own buildings and halls
2. **City Wars**: Cities can compete for resources
3. **Infrastructure**: Mayors can build structures
4. **Taxes**: Optional taxation system
5. **City Services**: Shops, banks, forges owned by NPCs
6. **Trade Routes**: Economic competition between cities
