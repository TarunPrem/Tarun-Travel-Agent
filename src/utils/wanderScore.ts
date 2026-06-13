import { Trip } from '../types';

export interface Memory {
  id: string;
  title: string;
  destination: string;
  date: string;
  notes: string;
}

export interface WanderScoreDetails {
  score: number; // 0 to 1000
  tripsCount: number;
  tripsPoints: number;
  countriesCount: number;
  countriesPoints: number;
  activityDiversityCount: number;
  activityDiversityPoints: number;
  budgetEfficiencyScore: number;
  budgetEfficiencyPoints: number;
  memoriesSavedCount: number;
  memoriesSavedPoints: number;
  rank: {
    name: 'Explorer' | 'Adventurer' | 'Nomad' | 'Globetrotter' | 'Legend';
    badgeClass: string;
    textClass: string;
    glowClass: string;
    description: string;
    nextRank?: string;
    pointsToNext?: number;
    color: string;
  };
}

// Fixed bounds
const MAX_TRIPS_POINTS = 300;       // Up to 5 trips (60 points each)
const MAX_COUNTRIES_POINTS = 200;   // Up to 5 countries (40 points each)
const MAX_DIVERSITY_POINTS = 200;   // Up to 8 categories (25 points each)
const MAX_BUDGET_POINTS = 150;      // 1.5 points per percentage point (Max 100%)
const MAX_MEMORIES_POINTS = 150;    // Up to 5 memories (30 points each)

export function calculateWanderScore(
  trips: Trip[],
  visitedCountries: string[] = [],
  memories: Memory[] = [],
  budgetEfficiency: number = 85,
  dnaHabitsCount: number = 4
): WanderScoreDetails {
  // 1. Trips Completed
  const completedTripsCount = trips.filter(t => t.status === 'past').length;
  // Let's give them a baseline of completed trips if they have fewer. 
  // Let's count all trips in array for maximum gamified user experience
  const tripsCount = Math.max(1, trips.length); 
  const tripsPoints = Math.min(MAX_TRIPS_POINTS, tripsCount * 60);

  // 2. Countries Visited
  const distinctFromTrips = Array.from(new Set(trips.map(t => {
    const dest = t.destination.toLowerCase();
    if (dest.includes('tokyo') || dest.includes('japan')) return 'Japan';
    if (dest.includes('barcelona') || dest.includes('spain')) return 'Spain';
    if (dest.includes('amalfi') || dest.includes('italy')) return 'Italy';
    return t.destination;
  })));
  // Merge loaded countries
  const countriesSet = new Set([...distinctFromTrips, ...visitedCountries]);
  const countriesCount = Math.max(1, countriesSet.size);
  const countriesPoints = Math.min(MAX_COUNTRIES_POINTS, countriesCount * 40);

  // 3. Activity Diversity (from habits select panel)
  const activityDiversityCount = Math.max(2, dnaHabitsCount);
  const activityDiversityPoints = Math.min(MAX_DIVERSITY_POINTS, activityDiversityCount * 25);

  // 4. Budget Efficiency (0 to 100 scale)
  const budgetEfficiencyScore = Math.max(10, Math.min(100, budgetEfficiency));
  const budgetEfficiencyPoints = Math.round((budgetEfficiencyScore / 100) * MAX_BUDGET_POINTS);

  // 5. Memories Saved
  // Baseline if none saved, let them have a starting point or load from state
  const memoriesSavedCount = memories.length;
  const memoriesSavedPoints = Math.min(MAX_MEMORIES_POINTS, memoriesSavedCount * 30);

  // Total
  const totalScore = Math.min(1000, tripsPoints + countriesPoints + activityDiversityPoints + budgetEfficiencyPoints + memoriesSavedPoints);

  // Determine Rank
  let rankName: 'Explorer' | 'Adventurer' | 'Nomad' | 'Globetrotter' | 'Legend' = 'Explorer';
  let badgeClass = 'bg-blue-500/10 border-blue-500/30 text-blue-400';
  let textClass = 'text-blue-400';
  let glowClass = 'shadow-blue-500/10 border-blue-500/30';
  let color = '#3B82F6';
  let description = 'WanderWise Rookie Voyager setting up digital footpaths.';
  let nextRank = 'Adventurer';
  let pointsToNext = 100 - totalScore;

  if (totalScore >= 750) {
    rankName = 'Legend';
    badgeClass = 'bg-amber-500/15 border-amber-500/40 text-amber-400 font-extrabold tracking-wider animate-pulse';
    textClass = 'text-amber-400 font-black';
    glowClass = 'shadow-amber-500/20 border-amber-500/40 ring-1 ring-amber-500/20';
    color = '#F59E0B';
    description = 'The ultimate elite traveler. A global subject of complete transit mastery.';
    nextRank = undefined;
    pointsToNext = undefined;
  } else if (totalScore >= 500) {
    rankName = 'Globetrotter';
    badgeClass = 'bg-teal-500/10 border-teal-500/30 text-[#14B8A6]';
    textClass = 'text-[#14B8A6] font-bold';
    glowClass = 'shadow-teal-500/10 border-[#14B8A6]/30';
    color = '#14B8A6';
    description = 'Immersive regional investigator of multiple distinct destination networks.';
    nextRank = 'Legend';
    pointsToNext = 750 - totalScore;
  } else if (totalScore >= 250) {
    rankName = 'Nomad';
    badgeClass = 'bg-purple-500/10 border-purple-500/30 text-purple-400';
    textClass = 'text-purple-400 font-semibold';
    glowClass = 'shadow-purple-500/10 border-purple-500/30';
    color = '#A855F7';
    description = 'Adaptive long-stay nomad with substantial memory logs.';
    nextRank = 'Globetrotter';
    pointsToNext = 500 - totalScore;
  } else if (totalScore >= 100) {
    rankName = 'Adventurer';
    badgeClass = 'bg-orange-500/10 border-orange-500/30 text-orange-400';
    textClass = 'text-orange-400 font-semibold';
    glowClass = 'shadow-orange-500/10 border-orange-500/30';
    color = '#F97316';
    description = 'Wanderer stepping beyond standard transit tours to seek raw context.';
    nextRank = 'Nomad';
    pointsToNext = 250 - totalScore;
  } else {
    // Explorer default
    nextRank = 'Adventurer';
    pointsToNext = 100 - totalScore;
  }

  return {
    score: totalScore,
    tripsCount,
    tripsPoints,
    countriesCount,
    countriesPoints,
    activityDiversityCount,
    activityDiversityPoints,
    budgetEfficiencyScore,
    budgetEfficiencyPoints,
    memoriesSavedCount,
    memoriesSavedPoints,
    rank: {
      name: rankName,
      badgeClass,
      textClass,
      glowClass,
      color,
      description,
      nextRank,
      pointsToNext
    }
  };
}
