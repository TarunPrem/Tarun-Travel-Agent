import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  MapPin, 
  DollarSign, 
  Clock, 
  Compass, 
  Flame, 
  UtensilsCrossed, 
  Hotel, 
  Dna, 
  Check, 
  ChevronRight, 
  AlertTriangle,
  Trophy,
  Plane,
  Plus,
  Trash2,
  Calendar,
  BookOpen,
  Sliders,
  Award,
  Globe,
  Tag
} from 'lucide-react';
import { Trip } from '../types';
import { WanderScoreDetails, Memory } from '../utils/wanderScore';

interface TravelDnaTabProps {
  trips: Trip[];
  memories: Memory[];
  onAddMemory: (newMem: Memory) => void;
  onDeleteMemory: (id: string) => void;
  visitedCountries: string[];
  onAddCountry: (country: string) => void;
  onRemoveCountry: (country: string) => void;
  budgetEfficiency: number;
  onUpdateBudgetEfficiency: (eff: number) => void;
  scoreDetails: WanderScoreDetails;
}

interface TravelHabits {
  destinations: string[]; 
  spending: 'Backpacker' | 'Boutique' | 'Luxury';
  activities: string[]; 
  foodChoices: string[]; 
  duration: 'Weekend' | 'Standard' | 'Extended';
}

interface PersonalityProfile {
  title: string;
  subtitle: string;
  description: string;
  badge: { text: string; bg: string; textCol: string };
  strengths: string[];
  weakness: string;
  recommendedDestinations: string[];
  vibeColor: string; 
}

const POPULAR_COUNTRIES_RECS = [
  "Japan", "Spain", "France", "Italy", "United Kingdom", "United States", 
  "Germany", "Canada", "Australia", "Switzerland", "Peru", "Thailand", 
  "Brazil", "Mexico", "Singapore", "New Zealand", "South Korea"
];

export default function TravelDnaTab({ 
  trips = [], 
  memories = [], 
  onAddMemory, 
  onDeleteMemory, 
  visitedCountries = [], 
  onAddCountry, 
  onRemoveCountry, 
  budgetEfficiency = 85, 
  onUpdateBudgetEfficiency, 
  scoreDetails 
}: TravelDnaTabProps) {

  // Dynamic habits local state to preserve core personality calculation block
  const [habits, setHabits] = useState<TravelHabits>(() => {
    try {
      const saved = localStorage.getItem('wanderwise_dna_habits');
      return saved ? JSON.parse(saved) : {
        destinations: ['Metropolitan', 'Historic'],
        spending: 'Boutique',
        activities: ['Museum', 'Street'],
        foodChoices: ['Local', 'Fine'],
        duration: 'Standard'
      };
    } catch {
      return {
        destinations: ['Metropolitan', 'Historic'],
        spending: 'Boutique',
        activities: ['Museum', 'Street'],
        foodChoices: ['Local', 'Fine'],
        duration: 'Standard'
      };
    }
  });

  const [activeScoreDetail, setActiveScoreDetail] = useState<string | null>('Explorer');
  
  // Memories and countries form states
  const [newCountryInput, setNewCountryInput] = useState('');
  const [memTitle, setMemTitle] = useState('');
  const [memDest, setMemDest] = useState('');
  const [memDate, setMemDate] = useState('');
  const [memNotes, setMemNotes] = useState('');
  
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const saveHabits = (updated: TravelHabits) => {
    setHabits(updated);
    localStorage.setItem('wanderwise_dna_habits', JSON.stringify(updated));
  };

  // Score Calculator for Radar Chart based on habits
  const calculateRadarScores = () => {
    let explorer = 40;
    let adventure = 35;
    let foodie = 30;
    let luxury = 35;

    // 1. Destinations Impact
    habits.destinations.forEach(desc => {
      if (desc === 'Mountain') { adventure += 20; explorer += 5; }
      if (desc === 'Metropolitan') { luxury += 10; foodie += 15; explorer += 10; }
      if (desc === 'Historic') { explorer += 20; foodie += 5; }
      if (desc === 'Beach') { luxury += 10; adventure += 5; }
      if (desc === 'OffGrid') { adventure += 15; explorer += 15; }
    });

    // 2. Spending Tier Impact
    if (habits.spending === 'Backpacker') { explorer += 15; adventure += 10; foodie += 5; luxury -= 15; }
    if (habits.spending === 'Boutique') { luxury += 10; explorer += 10; foodie += 10; }
    if (habits.spending === 'Luxury') { luxury += 35; foodie += 10; adventure -= 5; }

    // 3. Activities Impact
    habits.activities.forEach(act => {
      if (act === 'Extreme') { adventure += 25; }
      if (act === 'Museum') { explorer += 25; }
      if (act === 'Spa') { luxury += 25; }
      if (act === 'Street') { explorer += 15; foodie += 10; }
    });

    // 4. Food Choices Impact
    habits.foodChoices.forEach(fd => {
      if (fd === 'Fine') { foodie += 20; luxury += 15; }
      if (fd === 'Street') { foodie += 25; explorer += 10; }
      if (fd === 'Local') { foodie += 20; explorer += 15; }
      if (fd === 'Trail') { adventure += 20; foodie += 5; }
    });

    // 5. Duration category
    if (habits.duration === 'Weekend') { explorer += 5; adventure += 5; }
    if (habits.duration === 'Standard') { explorer += 15; luxury += 5; }
    if (habits.duration === 'Extended') { explorer += 25; adventure += 15; }

    // 6. Analyze trips
    trips.forEach(trip => {
      const destLower = trip.destination.toLowerCase();
      if (destLower.includes('tokyo') || destLower.includes('japan')) {
        explorer += 5;
        foodie += 8;
      }
      if (destLower.includes('barcelona') || destLower.includes('spain')) {
        explorer += 7;
        foodie += 6;
      }
      if (trip.chaosFactor === 'High') {
        adventure += 12;
      }
    });

    return {
      Explorer: Math.min(100, Math.max(10, explorer)),
      Adventure: Math.min(100, Math.max(10, adventure)),
      Foodie: Math.min(100, Math.max(10, foodie)),
      Luxury: Math.min(100, Math.max(10, luxury))
    };
  };

  const scores = calculateRadarScores();

  // Dynamic personality compiler
  const getTravelPersonality = (): PersonalityProfile => {
    const { Explorer, Adventure, Foodie, Luxury } = scores;
    const maxVal = Math.max(Explorer, Adventure, Foodie, Luxury);

    if (habits.duration === 'Weekend' && Adventure < 65) {
      return {
        title: "Weekend Nomad",
        subtitle: "The Rapid Micro-Voyager",
        description: "You excel at maximizing brief windows of work-free time. Your style is packed, highly dynamic, and hyper-structured, turning brief ordinary stops into intense memories.",
        badge: { text: "Weekend Nomad", bg: "bg-orange-500/10", textCol: "text-orange-400" },
        strengths: ["Highly organized", "Optimal baggage footprint", "Swift decision-maker"],
        weakness: "Prone to severe schedule fatigue and missed long-term immersive values.",
        recommendedDestinations: ["Kyoto Express", "Amalfi Weekend Coast", "London Secret Alleyways"],
        vibeColor: "from-orange-500/20 to-red-600/5 hover:to-orange-500/10 border-orange-500/20"
      };
    }

    if (maxVal === Luxury) {
      return {
        title: "Luxury Escapist",
        subtitle: "The High-Echelon Curator",
        description: "You travel to indulge, appreciate, and recharge. Boutique stays with historic souls, pristine details, fine services, and immaculate comfort form your ideal escape base.",
        badge: { text: "Luxury Escapist", bg: "bg-amber-500/10", textCol: "text-amber-400" },
        strengths: ["Aesthetic appreciation", "Superb itinerary support", "Refined palate & comfort focus"],
        weakness: "May miss authentic grit and rugged, off-grid adventure challenges.",
        recommendedDestinations: ["Shibuya Sky Tower Hotel", "Santorini Sunset Suites", "Amalfi Coast Private Yachts"],
        vibeColor: "from-amber-400/20 to-yellow-600/5 hover:to-amber-400/10 border-amber-400/20"
      };
    }

    if (maxVal === Adventure) {
      return {
        title: "Mountain Seeker",
        subtitle: "The Raw Wilderness Pathfinder",
        description: "You are fueled by adrenaline, high altitude, and the path less traveled. You prefer unpredictable trails, raw peak terrains, sleeping under starlight, and high physical engagement.",
        badge: { text: "Mountain Seeker", bg: "bg-red-500/10", textCol: "text-red-400" },
        strengths: ["Survival resilience", "Unmatched adaptivity", "Low budget impact dependence"],
        weakness: "Tendency to ignore basic comforts or dismiss cultural museum details.",
        recommendedDestinations: ["Hokkaido Wilderness Peaks", "Patagonia Wild Glaciers", "Swiss Alps High Skyline"],
        vibeColor: "from-red-500/20 to-rose-600/5 hover:to-red-500/10 border-red-500/20"
      };
    }

    if (maxVal === Foodie) {
      return {
        title: "Gastronomic Pilgrim",
        subtitle: "The Culinary Investigator",
        description: "For you, the map is drawn in flavors, spices, and fermentation. You believe that street food carts and Michelin-starred tables alike tell the ultimate story of human culture.",
        badge: { text: "Gastronomic Pilgrim", bg: "bg-teal-500/10", textCol: "text-teal-400" },
        strengths: ["Diverse food tolerance", "Exceptional local market navigation", "Uncapped sensory curiosity"],
        weakness: "Might compromise travel budget or physical activity in favor of epic dining bookings.",
        recommendedDestinations: ["Shinjuku Alley Omoide Yokocho", "San Sebastian Tapas Crawl", "Bangkok Night Street Markets"],
        vibeColor: "from-teal-500/20 to-emerald-600/5 hover:to-teal-500/10 border-teal-500/20"
      };
    }

    return {
      title: "Cultural Explorer",
      subtitle: "The Living History Ethnographer",
      description: "You seek to map the spiritual and historical DNA of every destination. Museums, slow walks in local neighborhoods, local histories, art, and deep context interest you most.",
      badge: { text: "Cultural Explorer", bg: "bg-blue-500/10", textCol: "text-blue-400" },
      strengths: ["Rich cultural vocabulary", "Slow travel appreciation", "Resilience to delay & changes"],
      weakness: "Over-analyzing itineraries, leading to minor planning paralysis.",
      recommendedDestinations: ["Kyoto Temples Walk", "Historic Barcelona Gothic Quarter", "Rome Archeological Forums"],
      vibeColor: "from-blue-500/20 to-indigo-600/5 hover:to-blue-500/10 border-blue-500/20"
    };
  };

  const personality = getTravelPersonality();

  // Radar drawing logic (cx, cy coordinates scale matching 350x350 box)
  const cx = 175;
  const cy = 175;
  const radius = 110;

  const getPointCoords = (val: number, angleIndex: number) => {
    const angle = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][angleIndex];
    const r = (val / 100) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle)
    };
  };

  const pt0 = getPointCoords(scores.Explorer, 0); 
  const pt1 = getPointCoords(scores.Adventure, 1); 
  const pt2 = getPointCoords(scores.Foodie, 2);     
  const pt3 = getPointCoords(scores.Luxury, 3);     

  const polyPath = `${pt0.x},${pt0.y} ${pt1.x},${pt1.y} ${pt2.x},${pt2.y} ${pt3.x},${pt3.y}`;

  // Interactive toggle actions
  const toggleDestination = (style: string) => {
    const active = habits.destinations.includes(style)
      ? habits.destinations.filter(d => d !== style)
      : [...habits.destinations, style];
    saveHabits({ ...habits, destinations: active.length > 0 ? active : [style] });
  };

  const toggleActivity = (act: string) => {
    const active = habits.activities.includes(act)
      ? habits.activities.filter(a => a !== act)
      : [...habits.activities, act];
    saveHabits({ ...habits, activities: active.length > 0 ? active : [act] });
  };

  const toggleFood = (fd: string) => {
    const active = habits.foodChoices.includes(fd)
      ? habits.foodChoices.filter(f => f !== fd)
      : [...habits.foodChoices, fd];
    saveHabits({ ...habits, foodChoices: active.length > 0 ? active : [fd] });
  };

  const handleAddCountrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newCountryInput.trim();
    if (!clean) return;
    onAddCountry(clean);
    setNewCountryInput('');
    triggerToast(`"${clean}" added to Visited Countries list!`);
  };

  const handleAddMemorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memTitle.trim() || !memDest.trim()) return;
    
    const newMemory: Memory = {
      id: 'mem-' + Date.now(),
      title: memTitle.trim(),
      destination: memDest.trim(),
      date: memDate || new Date().toISOString().split('T')[0],
      notes: memNotes.trim() || "Milestone moment preserved."
    };

    onAddMemory(newMemory);
    setMemTitle('');
    setMemDest('');
    setMemDate('');
    setMemNotes('');
    triggerToast(`Logged new Memory: "${newMemory.title}"!`);
  };

  const triggerToast = (text: string) => {
    setSuccessToast(text);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const scoreDetailsMap: Record<string, { desc: string; icon: any; color: string; drivers: string[] }> = {
    Explorer: {
      desc: "Measures historical context seeking, landmark logging, and regional ethnography. Boosted by museum trips, historic districts, and extended journeys.",
      icon: Compass,
      color: "text-blue-400 border-blue-400/20 bg-blue-500/10",
      drivers: ["Cultural landmark exploration", "Extended slow journeys", "Artistic appreciation focus"]
    },
    Adventure: {
      desc: "Measures adrenaline seeking, resilience, remote trails, and raw adaptation. Boosted by high-chaos events, mountain routes, and wilderness hiking.",
      icon: Flame,
      color: "text-red-400 border-red-400/20 bg-red-400/10",
      drivers: ["Alpine route challenges", "Severe weather tolerance", "Chaos event survival stats"]
    },
    Foodie: {
      desc: "Measures food investigation, flavor discovery, and regional culinary exploration. Boosted by street carts, Michelin star tasting menus, and city hubs.",
      icon: UtensilsCrossed,
      color: "text-teal-400 border-teal-400/20 bg-teal-400/10",
      drivers: ["Michelin dining allocations", "Midnight street food crawls", "Local fermentation discoveries"]
    },
    Luxury: {
      desc: "Measures pampering, private transport, upscale comfort margins, and boutique accommodations. Boosted by 5-star hotels and fine resort stays.",
      icon: Hotel,
      color: "text-amber-400 border-amber-400/20 bg-amber-400/10",
      drivers: ["Premium boutique accommodations", "Private transit logs", "Leisure spa activities"]
    }
  };

  return (
    <div className="space-y-8 text-left animate-fade-in" id="travel_dna_panel">
      {/* Toast Notification */}
      <AnimatePresence>
        {successToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 bg-[#14B8A6] text-[#1A1A2E] px-4 py-3 rounded-2xl shadow-2xl border border-[#14B8A6]/20 flex items-center space-x-2.5 font-bold text-xs"
          >
            <Sparkles className="w-4 h-4 shrink-0 text-[#1A1A2E]" />
            <span>{successToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] bg-[#14B8A6]/10 border border-[#14B8A6]/30 text-[#14B8A6] font-mono uppercase tracking-widest font-bold px-2 py-0.5 rounded-full">
              WanderWise Analytics Engine
            </span>
            <span className="w-1.5 h-1.5 bg-[#FF8E72] rounded-full animate-pulse"></span>
            <span className="text-xs text-gray-500 font-mono">Real-time calculations active</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Dna className="w-8 h-8 text-[#14B8A6]" />
            <span>Digital ID: Travel DNA & WanderScore</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1 max-w-3xl">
            This module evaluates your overall travel experience and calculates your official WanderScore multiplier. Log visited countries, preserve memory checkpoints, and fine-tune your values.
          </p>
        </div>

        {/* Global score indicator */}
        <div className="bg-[#1A1A2E] border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#14B8A6] to-[#FF8E72] flex items-center justify-center font-black text-lg text-[#1A1A2E] font-mono">
            {scoreDetails.score}
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono text-gray-500 font-bold block">Active Ranks</span>
            <span className={`text-xs font-bold uppercase ${scoreDetails.rank.badgeClass}`}>
              ✦ {scoreDetails.rank.name}
            </span>
          </div>
        </div>
      </div>

      {/* Top Section: Personality Archetype & Interactive Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Dynamic Personality Archetype Card */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div className={`p-6 bg-gradient-to-br ${personality.vibeColor} backdrop-blur-md border rounded-3xl space-y-5 h-full relative overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-lg`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${personality.badge.bg} ${personality.badge.textCol}`}>
                  {personality.badge.text}
                </span>
                <span className="text-gray-500 text-[9px] font-mono">DNA ARCHETYPE</span>
              </div>

              <div className="space-y-1">
                <h4 className="text-[10px] uppercase text-gray-400 font-bold tracking-widest font-mono">Your Identity</h4>
                <h2 className="text-3xl font-black text-white tracking-tight">
                  {personality.title}
                </h2>
                <p className="text-xs text-[#14B8A6] font-mono font-bold italic leading-none">
                  {personality.subtitle}
                </p>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed font-normal">
                {personality.description}
              </p>

              {/* Strengths List */}
              <div className="space-y-2 pt-3 border-t border-white/5">
                <span className="text-[9px] text-gray-400 uppercase tracking-widest font-extrabold block font-mono">TACTICAL ADVANTAGES</span>
                <div className="grid grid-cols-1 gap-1.5">
                  {personality.strengths.map((str, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-gray-200">
                      <div className="w-1 h-1 rounded-full bg-[#14B8A6]"></div>
                      <span>{str}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pitfalls */}
              <div className="space-y-1.5 pt-2">
                <span className="text-[9px] text-gray-400 uppercase tracking-widest font-extrabold block font-mono">AWARENESS CHECK</span>
                <p className="text-xs text-rose-300 italic font-medium leading-normal bg-rose-500/5 p-2 rounded-lg border border-rose-500/10">
                  ⚠️ {personality.weakness}
                </p>
              </div>
            </div>

            {/* Matched retreat locations */}
            <div className="pt-4 mt-4 border-t border-white/5 space-y-2">
              <span className="text-[9px] text-gray-400 uppercase tracking-widest font-bold block font-mono">RECOMMENDED VOYAGES</span>
              <div className="flex flex-wrap gap-1.5">
                {personality.recommendedDestinations.map((dest, i) => (
                  <span key={i} className="text-[10px] font-bold text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded-lg font-mono">
                    {dest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Diagnostic Radar Chart & Visualizer */}
        <div className="lg:col-span-8 bg-[#1A1A2E]/60 border border-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          
          <div className="relative shrink-0 select-none">
            <div className="absolute inset-0 bg-[#14B8A6]/2 rounded-full blur-2xl pointer-events-none"></div>

            <svg width="350" height="350" className="relative z-10 transition-all duration-300">
              {/* Guides */}
              <line x1={cx} y1={cy - radius} x2={cx} y2={cy + radius} stroke="rgba(255,255,255,0.04)" strokeDasharray="3,3" />
              <line x1={cx - radius} y1={cy} x2={cx + radius} y2={cy} stroke="rgba(255,255,255,0.04)" strokeDasharray="3,3" />

              {/* Radii grids */}
              {[0.25, 0.5, 0.75, 1.0].map((percent, idx) => {
                const r = percent * radius;
                const top = cy - r;
                const bot = cy + r;
                const right = cx + r;
                const left = cx - r;
                return (
                  <g key={percent}>
                    <polygon 
                      points={`${cx},${top} ${right},${cy} ${cx},${bot} ${left},${cy}`}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1"
                    />
                    <text x={cx + 4} y={top + 9} fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="monospace">
                      {percent * 100}%
                    </text>
                  </g>
                );
              })}

              <line x1={cx} y1={cy} x2={cx} y2={cy - radius} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <line x1={cx} y1={cy} x2={cx + radius} y2={cy} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <line x1={cx} y1={cy} x2={cx} y2={cy + radius} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <line x1={cx} y1={cy} x2={cx - radius} y2={cy} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

              {/* Polygon */}
              <motion.polygon 
                points={polyPath}
                fill="url(#radar-inner-glow)"
                stroke="#14B8A6"
                strokeWidth="2.5"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.85, scale: 1 }}
                transition={{ duration: 0.5 }}
              />

              <defs>
                <radialGradient id="radar-inner-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.02" />
                </radialGradient>
              </defs>

              {/* Vertices circles */}
              <circle cx={pt0.x} cy={pt0.y} r="4.5" fill="#3B82F6" stroke="#101020" strokeWidth="1.5" />
              <circle cx={pt1.x} cy={pt1.y} r="4.5" fill="#EF4444" stroke="#101020" strokeWidth="1.5" />
              <circle cx={pt2.x} cy={pt2.y} r="4.5" fill="#10B981" stroke="#101020" strokeWidth="1.5" />
              <circle cx={pt3.x} cy={pt3.y} r="4.5" fill="#F59E0B" stroke="#101020" strokeWidth="1.5" />

              <text x={cx} y={cy - radius - 10} fill="#3B82F6" fontWeight="bold" fontSize="10.5" textAnchor="middle" fontFamily="sans-serif">
                🧭 Explorer ({scores.Explorer})
              </text>
              <text x={cx + radius + 10} y={cy + 4} fill="#EF4444" fontWeight="bold" fontSize="10.5" textAnchor="start" fontFamily="sans-serif">
                🔥 Adventure ({scores.Adventure})
              </text>
              <text x={cx} y={cy + radius + 15} fill="#10B981" fontWeight="bold" fontSize="10.5" textAnchor="middle" fontFamily="sans-serif">
                🍳 Foodie ({scores.Foodie})
              </text>
              <text x={cx - radius - 10} y={cy + 4} fill="#F59E0B" fontWeight="bold" fontSize="10.5" textAnchor="end" fontFamily="sans-serif">
                🏨 Luxury ({scores.Luxury})
              </text>
            </svg>
          </div>

          {/* Interactive Metric Selectors */}
          <div className="flex-1 w-full space-y-3">
            <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono">
              Travel Character Quotients
            </h3>
            
            <div className="space-y-2">
              {([
                { key: 'Explorer', score: scores.Explorer, color: 'bg-blue-500', tCol: 'text-blue-400' },
                { key: 'Adventure', score: scores.Adventure, color: 'bg-red-500', tCol: 'text-red-400' },
                { key: 'Foodie', score: scores.Foodie, color: 'bg-teal-500', tCol: 'text-teal-400' },
                { key: 'Luxury', score: scores.Luxury, color: 'bg-amber-500', tCol: 'text-amber-400' }
              ] as const).map(item => (
                <button
                  key={item.key}
                  onClick={() => setActiveScoreDetail(item.key)}
                  className={`w-full p-3 rounded-2xl text-left border transition relative block ${
                    activeScoreDetail === item.key
                      ? 'bg-white/[0.04] border-[#14B8A6]/40 shadow-sm shadow-[#14B8A6]/5'
                      : 'bg-white/[0.01] border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className={`text-xs font-bold font-mono uppercase ${item.tCol}`}>{item.key} Quotient</span>
                    <span className="text-[11px] font-mono font-bold text-white">{item.score}%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1 overflow-hidden">
                    <div className={`${item.color} h-full rounded-full transition-all duration-500`} style={{ width: `${item.score}%` }}></div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Metric Breakdown Drawer Details */}
      <AnimatePresence mode="wait">
        {activeScoreDetail && (
          <motion.div
            key={activeScoreDetail}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={`p-4.5 rounded-2xl border ${scoreDetailsMap[activeScoreDetail].color} flex flex-col md:flex-row items-start md:items-center justify-between gap-5 transition shadow-sm`}
          >
            <div className="space-y-1 text-left">
              <h4 className="text-[9px] uppercase text-gray-400 font-bold tracking-widest font-mono">INTELLIGENT SCORING ANALYSIS</h4>
              <p className="text-xs text-gray-200 leading-relaxed font-medium">
                {scoreDetailsMap[activeScoreDetail].desc}
              </p>
            </div>
            
            <div className="shrink-0 space-y-1 text-left">
              <span className="text-[9px] uppercase text-gray-400 font-mono font-bold block">ACTIVE KEY INFLUENCERS</span>
              <div className="flex flex-col gap-1">
                {scoreDetailsMap[activeScoreDetail].drivers.map((drv, i) => (
                  <span key={i} className="text-[10px] text-white font-mono bg-white/5 px-2 py-0.5 rounded border border-white/10 block whitespace-nowrap">
                    ✦ {drv}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WanderScore Progression Grid breakdown - Highlights exactly how the 1000 threshold score is calculated */}
      <div className="bg-[#1A1A2E]/60 border border-white/10 rounded-3xl p-6 space-y-6 shadow-xl">
        <div className="border-b border-white/5 pb-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2.5">
            <Trophy className="w-5.5 h-5.5 text-[#FF8E72]" />
            <span>WanderScore Proprietary Engine (Current: {scoreDetails.score} / 1000)</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            WanderScore evaluates your global travel footprint. Accomplish milestones across the five primary pillars to upgrade your status and qualify for higher badges.
          </p>
        </div>

        {/* Pillars breakdown with badges and details */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { 
              name: "Trips Logged", 
              sub: "Completed Journeys", 
              pts: `${scoreDetails.tripsPoints} / 300`, 
              desc: "Maximized at 5 trips. Adds massive volume points.",
              pct: (scoreDetails.tripsPoints / 300) * 100,
              iconBg: "bg-blue-500/10 text-blue-400"
            },
            { 
              name: "Countries Explored", 
              sub: "Global Footprint", 
              pts: `${scoreDetails.countriesPoints} / 200`, 
              desc: "Driven by unique foreign territory additions.",
              pct: (scoreDetails.countriesPoints / 200) * 100,
              iconBg: "bg-teal-500/10 text-teal-400 font-mono"
            },
            { 
              name: "Preserved Memories", 
              sub: "Milestones Saved", 
              pts: `${scoreDetails.memoriesSavedPoints} / 150`, 
              desc: "Evaluating detailed logs and saved moments.",
              pct: (scoreDetails.memoriesSavedPoints / 150) * 100,
              iconBg: "bg-purple-500/10 text-purple-400"
            },
            { 
              name: "Budget Efficiency", 
              sub: "Fiscal Integrity", 
              pts: `${scoreDetails.budgetEfficiencyPoints} / 150`, 
              desc: "Balanced spending algorithms around 85-95%.",
              pct: (scoreDetails.budgetEfficiencyPoints / 150) * 100,
              iconBg: "bg-amber-500/10 text-amber-400"
            },
            { 
              name: "Activity Diversity", 
              sub: "Curriculum Broadness", 
              pts: `${scoreDetails.activityDiversityPoints} / 200`, 
              desc: "Evaluates diverse checklist selections.",
              pct: (scoreDetails.activityDiversityPoints / 200) * 100,
              iconBg: "bg-rose-500/10 text-rose-400"
            },
          ].map((pil, idx) => (
            <div key={idx} className="p-4 bg-[#14142b] border border-white/5 rounded-2xl flex flex-col justify-between text-left relative overflow-hidden">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono tracking-wider text-gray-500 uppercase">PILLAR 0{idx+1}</span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${pil.iconBg}`}>
                    {pil.pts}
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-white leading-tight">{pil.name}</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed leading-normal">{pil.desc}</p>
              </div>

              <div className="mt-4 space-y-1">
                <div className="w-full bg-white/5 rounded-full h-1 overflow-hidden">
                  <div className="bg-[#14B8A6] h-full rounded-full transition-all duration-700" style={{ width: `${pil.pct}%` }}></div>
                </div>
                <div className="text-[9px] text-gray-500 font-mono text-right">{Math.round(pil.pct)}% Complete</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Countries Visited & Budget Sliders block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Countries Visited CRUD Register */}
        <div className="bg-[#1A1A2E]/60 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-2 text-left">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-teal-400" />
              <span>Visited Countries Register</span>
            </h2>
            <p className="text-xs text-gray-400 leading-relaxed">
              Every country you visit expands your global perspective index, adding <strong>+35 WanderScore points</strong> (up to the 250 max cap).
            </p>
          </div>

          {/* Form to Add Country */}
          <form onSubmit={handleAddCountrySubmit} className="flex gap-2.5">
            <input 
              type="text" 
              placeholder="e.g. Switzerland, South Korea..." 
              value={newCountryInput}
              onChange={(e) => setNewCountryInput(e.target.value)}
              className="flex-1 px-4 py-2 text-xs bg-white/5 hover:bg-white/[0.08] text-white border border-white/10 rounded-xl focus:border-[#14B8A6] outline-none transition"
            />
            <button 
              type="submit"
              className="px-4 py-2 bg-[#14B8A6] text-[#1A1A2E] text-xs font-bold rounded-xl flex items-center space-x-1 hover:brightness-110 active:scale-95 transition"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>

          {/* List of Visited Countries */}
          <div className="space-y-2.5">
            <span className="text-[10px] text-gray-500 font-mono font-bold uppercase block text-left">Currently Registered Countries ({visitedCountries.length})</span>
            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {visitedCountries.map(country => (
                  <motion.div 
                    key={country}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-xs font-medium text-gray-200"
                  >
                    <span>📍 {country}</span>
                    <button 
                      type="button"
                      onClick={() => {
                        onRemoveCountry(country);
                        triggerToast(`Removed "${country}" from registry.`);
                      }}
                      className="text-gray-500 hover:text-red-400 transition"
                      title={`Remove ${country}`}
                    >
                      <Plus className="w-3.5 h-3.5 rotate-45" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {visitedCountries.length === 0 && (
                <div className="text-xs text-gray-500 italic py-2">No countries registered yet. Please add a country above.</div>
              )}
            </div>
          </div>

          {/* Popular Recs Shortcut */}
          <div className="pt-4 border-t border-white/5 space-y-2 text-left">
            <span className="text-[9px] text-gray-500 uppercase font-mono font-bold block">Instant Quick Adds</span>
            <div className="flex flex-wrap gap-1 max-h-16 overflow-y-auto pr-1">
              {POPULAR_COUNTRIES_RECS.filter(c => !visitedCountries.includes(c)).slice(0, 10).map(rec => (
                <button
                  key={rec}
                  type="button"
                  onClick={() => {
                    onAddCountry(rec);
                    triggerToast(`"${rec}" added via quick suggestion!`);
                  }}
                  className="text-[10.5px] px-2 py-0.5 bg-white/[0.03] border border-white/5 hover:border-[#14B8A6]/30 rounded text-gray-400 hover:text-white transition"
                >
                  + {rec}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Budget Efficiency Slider Adjustment */}
        <div className="bg-[#1A1A2E]/60 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-left flex flex-col justify-between">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-amber-500" />
              <span>Budget Efficiency Control Lab</span>
            </h2>
            <p className="text-xs text-gray-400 leading-relaxed">
              Real-world travelers aren't just big spenders; they are efficient planners. Adjust your dynamic budget accuracy metric below to calculate your fiscal responsibility multiplier.
            </p>
          </div>

          {/* Interactive slider element */}
          <div className="bg-white/5 rounded-2xl p-5 border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-gray-300">Budget Accuracy Matrix</span>
              <span className="font-mono text-xl font-black text-amber-400">{budgetEfficiency}%</span>
            </div>

            <input 
              type="range" 
              min="10" 
              max="100" 
              step="5"
              value={budgetEfficiency}
              onChange={(e) => onUpdateBudgetEfficiency(parseInt(e.target.value))}
              className="w-full accent-[#14B8A6] h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer"
            />

            <div className="flex justify-between text-[10px] font-mono text-gray-500">
              <span>10% Low Efficiency</span>
              <span>85% (Target Optimum)</span>
              <span>100% Precision</span>
            </div>
          </div>

          {/* Real-time scoring rating feedback */}
          <div className="p-4 rounded-xl border border-blue-500/10 bg-blue-500/5 space-y-1.5">
            <div className="flex items-center space-x-2 text-xs font-bold text-blue-400">
              <Award className="w-4 h-4" />
              <span>Fiscal Vector Rating</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed text-left">
              Current calculated budget score is <strong className="text-white">{scoreDetails.budgetEfficiencyPoints} / 150 points</strong>. 
              {budgetEfficiency >= 80 
                ? " Incredible! Your spending accuracy lies in the high-yield tier (80-100%), granting maximum WanderScore credit."
                : " Your efficiency remains slightly off-target. Keeping accuracy above 80% maximizes your score vector."}
            </p>
          </div>
        </div>

      </div>

      {/* Travel Memories Ledger (Rich CRUD list) */}
      <div className="bg-[#1A1A2E]/60 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-left">
        <div className="border-b border-white/5 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-400" />
              <span>Interactive Travelers Memories Lodge</span>
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Log high-contrast historical memoirs from your expeditions. Adding real experiences yields <strong>+40 WanderScore points</strong> per record (capped at 250 max).
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#14B8A6] font-bold bg-[#14B8A6]/10 px-3 py-1 rounded-full shrink-0">
            {memories.length} Memoir Modules Logged
          </span>
        </div>

        {/* Form and List Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* New Memory Logger form */}
          <div className="lg:col-span-5 bg-white/5 rounded-3xl p-5 border border-white/5 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FF8E72]">Preserve Travel Memory</h4>
            <form onSubmit={handleAddMemorySubmit} className="space-y-3 text-xs">
              
              <div className="space-y-1">
                <label className="text-gray-400 block font-medium">Memory Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Paragliding off Interlaken Cliffs" 
                  value={memTitle}
                  onChange={(e) => setMemTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-white/10 hover:border-white/25 rounded-xl bg-[#0F0F1E] text-white outline-none focus:border-[#FF8E72] transition"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-gray-400 block font-medium">Specific Destination</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Interlaken, Swiss" 
                    value={memDest}
                    onChange={(e) => setMemDest(e.target.value)}
                    className="w-full px-4 py-2 border border-white/10 hover:border-white/25 rounded-xl bg-[#0F0F1E] text-white outline-none focus:border-[#FF8E72] transition"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-gray-400 block font-medium">Arrival Date</label>
                  <input 
                    type="date" 
                    value={memDate}
                    onChange={(e) => setMemDate(e.target.value)}
                    className="w-full px-4 py-2 border border-white/10 rounded-xl bg-[#0F0F1E] text-white outline-none focus:border-[#FF8E72] cursor-pointer transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-gray-400 block font-medium">Checkpoint Notes & Vibe</label>
                <textarea 
                  rows={3}
                  placeholder="What was the weather, visual high point, or sudden chaos resolved?" 
                  value={memNotes}
                  onChange={(e) => setMemNotes(e.target.value)}
                  className="w-full px-4 py-2 border border-white/10 hover:border-white/25 rounded-xl bg-[#0F0F1E] text-white outline-none focus:border-[#FF8E72] transition resize-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FF8E72] to-[#FF704D] text-[#1A1A2E] text-xs font-bold hover:brightness-110 active:scale-[0.98] transition flex items-center justify-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Log to WanderScore Identity</span>
              </button>
            </form>
          </div>

          {/* List of Registered Memoirs */}
          <div className="lg:col-span-7 space-y-3.5 max-h-[380px] overflow-y-auto pr-2">
            <AnimatePresence mode="popLayout">
              {memories.map(mem => (
                <motion.div 
                  key={mem.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition flex items-start justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded leading-none">
                        Memoir Preservation
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {mem.date}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-sm font-extrabold text-white leading-tight">{mem.title}</h3>
                      <p className="text-xs text-gray-400 flex items-center gap-1 font-mono">
                        <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />
                        {mem.destination}
                      </p>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed font-normal italic bg-black/10 p-2.5 rounded-xl border border-white/5">
                      "{mem.notes}"
                    </p>
                  </div>

                  <button 
                    onClick={() => {
                      onDeleteMemory(mem.id);
                      triggerToast(`Deleted memoir "${mem.title}".`);
                    }}
                    className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-xl transition shrink-0 self-start"
                    title="Delete Memory"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {memories.length === 0 && (
              <div className="p-12 text-center text-gray-500 border border-dashed border-white/5 rounded-2xl bg-[#1D1E36]/10">
                <BookOpen className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                <p className="text-xs">No memoirs saved in your WanderWise digital records. Log your first memoir using the generator panel on the left!</p>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Routine Habit Toggle Module */}
      <div className="bg-[#1A1A2E]/60 border border-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl">
        <div className="border-b border-white/5 pb-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-[#14B8A6]" />
            <span>Interactive Routine Profile Customizer</span>
          </h2>
          <p className="text-xs text-[#14B8A6] mt-1 font-mono">
            Every preference adjustment below shifts your specific travel footprint on the concentric polygon vectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 text-xs">
          
          {/* Destinations Focus */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center space-x-2 text-blue-400 font-bold">
              <MapPin className="w-4 h-4 font-extrabold" />
              <span className="uppercase tracking-wider">Destination Vibe</span>
            </div>
            
            <div className="flex flex-col gap-2">
              {[
                { id: 'Mountain', label: 'Wild Peaks & Hiking' },
                { id: 'Metropolitan', label: 'Metropolitan Capitals' },
                { id: 'Historic', label: 'Medieval & Archeology' },
                { id: 'Beach', label: 'Tropical Coastal Shelfs' },
                { id: 'OffGrid', label: 'Remote Wilderness Villages' }
              ].map(item => {
                const checked = habits.destinations.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleDestination(item.id)}
                    className={`w-full p-2.5 rounded-xl border text-left transition flex items-center justify-between font-mono text-[10px] ${
                      checked 
                        ? 'bg-blue-500/10 border-blue-500/30 text-white' 
                        : 'bg-[#1A1A2E]/50 border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {checked && <Check className="w-3.5 h-3.5 text-blue-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spending habits selector */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center space-x-2 text-amber-500 font-bold">
              <DollarSign className="w-4 h-4 font-extrabold" />
              <span className="uppercase tracking-wider">Default Spending tier</span>
            </div>
            
            <div className="flex flex-col gap-2">
              {([
                { id: 'Backpacker', label: 'Backpacker Thrifty', sub: 'Shared lodging & public rails' },
                { id: 'Boutique', label: 'Boutique Curated', sub: 'Aesthetic hotels, regional diners' },
                { id: 'Luxury', label: 'High Luxury Elite', sub: 'Chauffeurs & Presidential suites' }
              ] as const).map(item => {
                const checked = habits.spending === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => saveHabits({ ...habits, spending: item.id })}
                    className={`w-full p-2.5 rounded-xl border text-left transition flex justify-between items-center ${
                      checked 
                        ? 'bg-amber-500/10 border-amber-500/30 text-white' 
                        : 'bg-[#1A1A2E]/50 border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    <div>
                      <span className="block font-bold text-[11px]">{item.label}</span>
                      <span className="text-[9px] text-gray-500 block leading-tight">{item.sub}</span>
                    </div>
                    {checked && <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Activities Toggle Group */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center space-x-2 text-red-400 font-bold">
              <Flame className="w-4 h-4 font-extrabold" />
              <span className="uppercase tracking-wider">Custom Action types</span>
            </div>
            
            <div className="flex flex-col gap-2">
              {[
                { id: 'Extreme', label: 'Extreme Mountain Trails' },
                { id: 'Museum', label: 'Fine Arts & Historical Sagas' },
                { id: 'Spa', label: 'Spa Hot Springs & Leisure' },
                { id: 'Street', label: 'Street Alleys & Markets' }
              ].map(item => {
                const checked = habits.activities.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleActivity(item.id)}
                    className={`w-full p-2.5 rounded-xl border text-left transition flex items-center justify-between font-mono text-[10px] ${
                      checked 
                        ? 'bg-red-500/10 border-red-500/30 text-white' 
                        : 'bg-[#1A1A2E]/50 border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {checked && <Check className="w-3.5 h-3.5 text-red-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Food Taste selection */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center space-x-2 text-teal-400 font-bold">
              <UtensilsCrossed className="w-4 h-4 font-extrabold" />
              <span className="uppercase tracking-wider">Gastronomy & Span</span>
            </div>
            
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'Fine', label: 'Elite Dining' },
                  { id: 'Street', label: 'Local Carts' },
                  { id: 'Local', label: 'Cozy Bistros' },
                  { id: 'Trail', label: 'Backpack Pack' }
                ].map(item => {
                  const checked = habits.foodChoices.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleFood(item.id)}
                      className={`px-3 py-1.5 rounded-xl border text-[11px] transition font-bold ${
                        checked 
                          ? 'bg-teal-500/15 border-teal-500/30 text-teal-400 font-bold' 
                          : 'bg-[#1A1A2E]/50 border-white/5 text-gray-400'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Usual stay duration settings selector */}
              <div className="space-y-2 border-t border-white/5 pt-3">
                <div className="text-[9px] uppercase text-gray-500 font-bold tracking-wider font-mono">Usual stay duration</div>
                <div className="flex gap-1.5">
                  {(['Weekend', 'Standard', 'Extended'] as const).map(item => {
                    const checked = habits.duration === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => saveHabits({ ...habits, duration: item })}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-extrabold font-mono uppercase text-center border transition ${
                          checked 
                            ? 'bg-purple-500/15 border-purple-500/30 text-purple-400' 
                            : 'bg-white/5 border-transparent text-gray-500 hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Verified Itinerary Multipliers */}
      <div className="bg-[#1A1A2E]/60 border border-[#14B8A6]/15 backdrop-blur-md rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Plane className="w-5.5 h-5.5 text-blue-400 animate-pulse" />
            <span>Active Trips Database Integration</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Analyzing live travel plans from your WanderWise secure database. Your logged trips add <strong>+50 points each</strong> (up to 250 max).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trips.map(trip => {
            const start = new Date(trip.startDate);
            const end = new Date(trip.endDate);
            const days = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 3600 * 24)));
            
            return (
              <div key={trip.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-3 relative overflow-hidden flex flex-col justify-between hover:border-white/10 transition">
                <div className="space-y-1.5 relative z-10">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold text-blue-400 font-mono tracking-widest uppercase">
                      VERIFIED PATH
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                      trip.chaosFactor === 'High' ? 'bg-red-500/15 text-red-400 border border-red-500/10' : 'bg-green-500/15 text-green-400 border border-green-500/10'
                    }`}>
                      Chaos Threat: {trip.chaosFactor}
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-white leading-tight">
                    {trip.title}
                  </h4>
                  <div className="flex items-center space-x-2 text-xs text-gray-400 font-sans">
                    <span>{trip.destination}</span>
                    <span className="text-gray-600">•</span>
                    <span className="text-purple-400 font-bold">{days} Days Stay</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded font-mono ${
                    days > 10 ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'
                  }`}>
                    {days > 10 ? 'Explorer Focus' : 'Nomad Getaway'}
                  </span>
                  
                  {trip.chaosFactor === 'High' && (
                    <span className="text-[10px] bg-red-400/10 text-red-400 uppercase font-bold px-2 py-0.5 rounded font-mono">
                      +12 Adventure (Chaos Survivor)
                    </span>
                  )}

                  {trip.hotels.some(h => h.name.toLowerCase().includes('tower') || h.name.toLowerCase().includes('grand')) && (
                    <span className="text-[10px] bg-amber-500/10 text-amber-500 uppercase font-bold px-2 py-0.5 rounded font-mono">
                      +8 Luxury Stay
                    </span>
                  )}
                  
                  {trip.destination.toLowerCase().includes('tokyo') && (
                    <span className="text-[10px] bg-teal-500/10 text-teal-400 uppercase font-bold px-2 py-0.5 rounded font-mono">
                      +8 Foodie (Tokyo Hub)
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {trips.length === 0 && (
            <div className="p-8 text-center bg-[#1D1E36]/45 text-gray-500 rounded-2xl border border-dashed border-white/5 col-span-2">
              <AlertTriangle className="w-10 h-10 mx-auto text-slate-700 mb-1" />
              <p className="text-xs">No active itineraries are cached to analyze digital footprints.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
