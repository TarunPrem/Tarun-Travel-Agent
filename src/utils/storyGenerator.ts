import { Trip, ChaosReport } from '../types';

export interface TravelStory {
  tripId: string;
  destination: string;
  title: string;
  startDate: string;
  endDate: string;
  timeline: { title: string; subtitle: string; icon: string; date: string }[];
  highlights: string[];
  moneySpent: {
    total: number;
    flights: number;
    lodging: number;
    misc: number;
    efficiencyScore: number;
  };
  favoritePlace: string;
  bestMemory: string;
  photos: { caption: string; gradient: string }[];
  personalityGrowth: {
    trait: string;
    increaseValue: number;
    reason: string;
    iconType: 'shield' | 'compass' | 'utensils' | 'award' | 'sparkles' | 'user';
  }[];
  concludingQuote: string;
  vibeTheme: string; // 'tokyo-cyber', 'london-royal', 'spain-sunset', 'default-cosmic'
}

export function generateTravelStory(trip: Trip, reports: ChaosReport[] = []): TravelStory {
  const tripReports = reports.filter(r => r.tripId === trip.id);
  const destLower = trip.destination.toLowerCase();

  // 1. Identify specific preset locations
  const isTokyo = destLower.includes('tokyo') || destLower.includes('japan') || destLower.includes('hnd');
  const isLondon = destLower.includes('london') || destLower.includes('united kingdom') || destLower.includes('lhr');
  const isBarcelona = destLower.includes('barcelona') || destLower.includes('spain') || destLower.includes('bcn');

  // Helper dates formatter
  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  // Base flight costing
  const flightsCost = trip.flights.reduce((acc, f) => {
    // Estimations based on airline/status
    if (f.airline.includes('Japan')) return acc + 1200;
    if (f.airline.includes('Air France') || f.airline.includes('United')) return acc + 1400;
    return acc + 850;
  }, 0) || 750;

  // Base hotel costing
  const lodgingCost = trip.hotels.map(h => {
    const days = 4; // fallback estimation
    if (h.name.includes('Edition') || h.name.includes('Fuster')) return days * 450;
    if (h.name.includes('Cerulean')) return days * 350;
    return days * 200;
  }).reduce((acc, val) => acc + val, 0) || 1200;

  // Chaos cost additions
  const resolvedReportsCount = tripReports.filter(r => r.status === 'resolved').length;
  const activeReportsCount = tripReports.filter(r => r.status !== 'resolved').length;
  const miscCost = 400 + (resolvedReportsCount * 250) + (activeReportsCount * 450);

  const totalCost = flightsCost + lodgingCost + miscCost;
  const budgetScore = trip.chaosFactor === 'High' ? 82 : trip.chaosFactor === 'Moderate' ? 88 : 95;

  if (isTokyo) {
    return {
      tripId: trip.id,
      destination: trip.destination,
      title: trip.title,
      startDate: formatDate(trip.startDate),
      endDate: formatDate(trip.endDate),
      vibeTheme: 'tokyo-cyber',
      concludingQuote: "Under Shibuya's neon rain, you didn't just track your schedules—you mastered the digital grid.",
      favoritePlace: "Shibuya Sky Crossing Deck",
      bestMemory: "Watching the twilight skyline of Shibuya blend into Mt. Fuji's cloud silhouette",
      timeline: [
        { title: "SFO Runway Launch", subtitle: "Boarded JL-001 under high delay storm patterns", icon: "plane", date: "Day 1" },
        { title: "Haneda Typhoon Gridlock", subtitle: "Landed amid strong wind alerts, protocol initiated", icon: "alert", date: "Day 2" },
        { title: "Cerulean Tower check-in", subtitle: "Established absolute high-ground shibuya suite", icon: "hotel", date: "Day 3" },
        { title: "Luggage Protocol Resolved", subtitle: "WanderWise successfully matched flight manifest tags, recovered missing bags", icon: "check", date: "Day 4" },
        { title: "Shibuya Sky Twilight Quest", subtitle: "Summit overlook mapping finished with premium clear ratings", icon: "compass", date: "Day 7" }
      ],
      highlights: [
        "🏆 Successfully bypassed 3.5h Haneda grid delay",
        "🍜 Logged secret midnight Tsukiji market bowl route",
        "🗃️ Claimed full coverage for luggage alternate expenses"
      ],
      moneySpent: {
        total: totalCost,
        flights: flightsCost,
        lodging: lodgingCost,
        misc: miscCost,
        efficiencyScore: budgetScore
      },
      photos: [
        { caption: "Shibuya Neon Crosswalks", gradient: "from-[#14B8A6] to-indigo-600" },
        { caption: "Mt. Fuji Summit Sunset", gradient: "from-[#FF8E72] to-amber-500" },
        { caption: "Shinjuku Golden Gai Lanterns", gradient: "from-purple-500 to-rose-600" },
        { caption: "Haneda Airport Recovery Base", gradient: "from-cyan-400 to-sky-600" }
      ],
      personalityGrowth: [
        { trait: "Chaos Resilience", increaseValue: 45, reason: "Successfully navigated complex flight delay metrics and lost luggage file claims.", iconType: "shield" },
        { trait: "Exploration Index", increaseValue: 35, reason: "Pioneered off-grid railway paths and subway hubs inside greater Tokyo sprawl.", iconType: "compass" },
        { trait: "Adaptability Vector", increaseValue: 30, reason: "Rescheduled Shinjuku meeting frameworks around high-risk regional weather alerts.", iconType: "sparkles" }
      ]
    };
  }

  if (isLondon) {
    return {
      tripId: trip.id,
      destination: trip.destination,
      title: trip.title,
      startDate: formatDate(trip.startDate),
      endDate: formatDate(trip.endDate),
      vibeTheme: 'london-royal',
      concludingQuote: "London's stone monuments carry eternal history, but your FinTech connections carved out the future.",
      favoritePlace: "The Soho Clockwork Pubs",
      bestMemory: "Exchanging technical strategies over hand-pulled local ales in deep Soho",
      timeline: [
        { title: "Heathrow Touchdown", subtitle: "Landed United Flight 901 with on-time performance", icon: "plane", date: "Day 1" },
        { title: "Establising Ritz / London Base", subtitle: "Secured private room keys inside Soho sector limits", icon: "hotel", date: "Day 1" },
        { title: "FinTech Summit Kick-off", subtitle: "Represented SFO team at tech roundtables", icon: "award", date: "Day 2" },
        { title: "British Museum Exploration", subtitle: "Decoded historical artifacts and archival frameworks", icon: "compass", date: "Day 3" }
      ],
      highlights: [
        "👔 Forged 12 cross-continental venture partner links",
        "🇬🇧 Discovered historical pub basement in Covent Garden",
        "💵 Maintained 100% flat expenditure line under corporate caps"
      ],
      moneySpent: {
        total: totalCost,
        flights: flightsCost,
        lodging: lodgingCost,
        misc: miscCost,
        efficiencyScore: budgetScore
      },
      photos: [
        { caption: "Soho Rain-slicked Lanes", gradient: "from-blue-600 to-slate-400" },
        { caption: "Big Ben Tower Shadow", gradient: "from-[#FF8E72] to-yellow-600" },
        { caption: "London Edition Hearthside", gradient: "from-rose-500 to-indigo-800" },
        { caption: "Covent Garden Secret Cellar", gradient: "from-emerald-400 to-teal-500" }
      ],
      personalityGrowth: [
        { trait: "Professional Network", increaseValue: 40, reason: "Landed crucial tech partners and navigated London business forums.", iconType: "user" },
        { trait: "Budget Efficiency", increaseValue: 30, reason: "Maintained optimal expense tracking under restrictive Soho multipliers.", iconType: "award" },
        { trait: "Cultural Integration", increaseValue: 15, reason: "Integrated historic Victorian libraries and archival references.", iconType: "compass" }
      ]
    };
  }

  if (isBarcelona) {
    return {
      tripId: trip.id,
      destination: trip.destination,
      title: trip.title,
      startDate: formatDate(trip.startDate),
      endDate: formatDate(trip.endDate),
      vibeTheme: 'spain-sunset',
      concludingQuote: "The shores of Catalunya glow at sunset, but your artistic curiosity was the brightest flame.",
      favoritePlace: "Gothic Quarter Family Bodega",
      bestMemory: "Savoring garlic-grilled octopus as a local street ensemble played acoustic Spanish rhythms",
      timeline: [
        { title: "Barcelona Arrival", subtitle: "Air France connection landed with excellent status", icon: "plane", date: "Day 1" },
        { title: "Check-in Gràcia", subtitle: "Arrived at Hotel Casa Fuster under pristine skies", icon: "hotel", date: "Day 1" },
        { title: "Sagrada Stained Glass Quest", subtitle: "Witnessed intense noon solar refraction spectra", icon: "compass", date: "Day 2" },
        { title: "Wood-fired Tapas Chase", subtitle: "Successfully tracked unlisted Catalan bistro down gothic lanes", icon: "utensils", date: "Day 4" }
      ],
      highlights: [
        "🎨 Captured pristine Sagrada Família light columns",
        "🐙 Completed Tapas index quest with 100% score metrics",
        "🌊 Balanced design research with calm Mediterranean walks"
      ],
      moneySpent: {
        total: totalCost,
        flights: flightsCost,
        lodging: lodgingCost,
        misc: miscCost,
        efficiencyScore: budgetScore
      },
      photos: [
        { caption: "Gaudí Mosaic Terraces", gradient: "from-teal-400 to-indigo-500" },
        { caption: "Sagrada Noon Stained Glass", gradient: "from-orange-500 to-pink-500" },
        { caption: "Barceloneta Seaside Sunset", gradient: "from-[#FF8E72] to-amber-400" },
        { caption: "El Born Coffee Sanctuary", gradient: "from-teal-600 to-emerald-400" }
      ],
      personalityGrowth: [
        { trait: "Aesthetic Sensitivity", increaseValue: 45, reason: "Deep immersion in moderniste structures and Catalonian design registries.", iconType: "sparkles" },
        { trait: "Culinary Openness", increaseValue: 35, reason: "Devoured complex local food palettes and engaged family vintners.", iconType: "utensils" },
        { trait: "Dynamic Itiniary Sync", increaseValue: 20, reason: "Seamless rail booking adaptations across Costa Brava links.", iconType: "compass" }
      ]
    };
  }

  // Fallback for custom trips newly added by the user
  const cleanedDest = trip.destination.split(',')[0];
  const highRisk = trip.chaosFactor === 'High';
  return {
    tripId: trip.id,
    destination: trip.destination,
    title: trip.title,
    startDate: formatDate(trip.startDate),
    endDate: formatDate(trip.endDate),
    vibeTheme: 'default-cosmic',
    concludingQuote: `From departure to final landing, ${cleanedDest} tested your spirit and returned a seasoned voyager.`,
    favoritePlace: `Local ${cleanedDest} Central Plaza`,
    bestMemory: `Witnessing local street life wake up while sipping morning roast at an open-air pavilion`,
    timeline: [
      { title: "Expedition Launch", subtitle: "Flights boarding, co-pilot flight paths lock", icon: "plane", date: "Day 1" },
      { title: "Destination Footprint Locked", subtitle: `Safely arrived in ${cleanedDest}, base camp settled`, icon: "hotel", date: "Day 1" },
      { title: "Tactical Explore Initiated", subtitle: "Logged landmarks and navigated regional transits", icon: "compass", date: "Day 2" },
      { title: "Local Insights Mastered", subtitle: "Resolved minor route adjustments with co-pilot guidance", icon: "check", date: "Day 3" }
    ],
    highlights: [
      `🌟 Expanded global network blueprint into ${cleanedDest}`,
      highRisk ? "🛡️ Masterfully navigated elevated hazard risk parameters" : "✨ Achieved flawless premium transit itinerary ratings",
      "📊 Logged precise daily metrics with zero missing files"
    ],
    moneySpent: {
      total: totalCost,
      flights: flightsCost,
      lodging: lodgingCost,
      misc: miscCost,
      efficiencyScore: budgetScore
    },
    photos: [
      { caption: `Stunning ${cleanedDest} Overlook`, gradient: "from-[#14B8A6] to-[#FF8E72]" },
      { caption: "Traveler's Coffee Sanctuary", gradient: "from-indigo-600 to-purple-600" },
      { caption: "Dusk Silhouette Wander", gradient: "from-pink-500 to-rose-600" },
      { caption: "Expedition Journal Base", gradient: "from-teal-400 to-cyan-500" }
    ],
    personalityGrowth: [
      { 
        trait: highRisk ? "Chaos resilience" : "Planning Precision", 
        increaseValue: highRisk ? 40 : 30, 
        reason: highRisk ? "Resolved high chaos risk flight patterns with ease" : "Navigated standard itineraries with immaculate alignment", 
        iconType: highRisk ? "shield" : "award" 
      },
      { trait: "Travel Autonomy", increaseValue: 25, reason: "Established standalone confidence in foreign terminal systems.", iconType: "user" },
      { trait: "Cultural Capital", increaseValue: 20, reason: "Subscribed to local historical values and regional cuisines.", iconType: "compass" }
    ]
  };
}
