import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Compass, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck,
  HeartPulse,
  CornerDownRight,
  TrendingUp,
  MapPin,
  Clock,
  Sparkles
} from 'lucide-react';
import { EXPLORE_DESTINATIONS, ExploreDestination } from '../data/travelAdvice';

export default function ExploreTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<ExploreDestination | null>(EXPLORE_DESTINATIONS[0]);

  const filteredDestinations = EXPLORE_DESTINATIONS.filter(dest => 
    dest.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 text-left" id="explore_panel">
      {/* Upper header block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Compass className="w-8 h-8 text-[#14B8A6]" />
            <span>Chaos Risk Atlas</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            WanderWise constantly updates seasonal risk assessments, transit behaviors, and adaptive backup strategies.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search regional risk centers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1A1A2E]/80 text-sm text-white rounded-xl border border-white/10 pl-11 pr-4 py-3 focus:outline-none focus:border-[#14B8A6] transition backdrop-blur-md"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Destinations List */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xs font-bold text-[#14B8A6] uppercase tracking-widest pl-1">
            MONITORED STATIONS ({filteredDestinations.length})
          </h2>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
            {filteredDestinations.map((dest) => (
              <button
                key={dest.city}
                onClick={() => setSelectedDestination(dest)}
                className={`w-full p-4.5 rounded-2xl border text-left transition relative overflow-hidden flex items-center justify-between ${
                  selectedDestination?.city === dest.city 
                    ? 'bg-[#14B8A6]/10 border-[#14B8A6]/40 shadow-inner' 
                    : 'bg-[#1A1A2E]/40 border-white/5 hover:border-white/15'
                }`}
              >
                {selectedDestination?.city === dest.city && (
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-[#14B8A6]"></div>
                )}
                
                <div className="space-y-1">
                  <div className="text-base font-extrabold text-white flex items-center gap-1.5">
                    <span>{dest.city}</span>
                    <span className="text-xs text-gray-500 font-normal">, {dest.country}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <span className="text-gray-500 font-mono">Chaos factor:</span>
                    <span className={`font-semibold shrink-0 ${
                      dest.chaosRisk === 'High' ? 'text-[#FF8E72]' : dest.chaosRisk === 'Moderate' ? 'text-amber-500' : 'text-[#14B8A6]'
                    }`}>
                      {dest.chaosRisk}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-semibold text-gray-300 font-mono">
                    Score: <span className="text-[#14B8A6] font-bold">{(dest.safetyScore + dest.adaptabilityScore).toFixed(1)}</span>/20
                  </div>
                  <div className="text-[10px] text-gray-500">Stability index</div>
                </div>
              </button>
            ))}

            {filteredDestinations.length === 0 && (
              <div className="p-8 text-center bg-[#1A1A2E]/20 text-gray-400 rounded-2xl border border-dashed border-white/5">
                No audited stations match your search queries.
              </div>
            )}
          </div>
        </div>

        {/* Selected Destination Detailed Strategy */}
        <div className="lg:col-span-7">
          {selectedDestination ? (
            <motion.div
              layoutId="selected-dest-details"
              className="bg-[#1A1A2E]/60 border border-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden"
            >
              {/* Giant abstract light background */}
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#14B8A6]/5 rounded-full blur-[80px] pointer-events-none"></div>

              {/* Title Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/15">
                <div>
                  <div className="text-[#14B8A6] text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#14B8A6]" />
                    <span>TACTICAL BRIEFING ACTIVE</span>
                  </div>
                  <h2 className="text-3xl font-heading font-extrabold text-white mt-1">
                    {selectedDestination.city}, <span className="text-white/65">{selectedDestination.country}</span>
                  </h2>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="text-[10px] text-gray-500 font-semibold uppercase">Chaos Threat</div>
                    <div className={`text-sm font-bold uppercase ${
                      selectedDestination.chaosRisk === 'High' ? 'text-[#FF8E72]' : 'text-[#14B8A6]'
                    }`}>{selectedDestination.chaosRisk}</div>
                  </div>
                  <span className={`w-3 h-3 rounded-full ${
                    selectedDestination.chaosRisk === 'High' ? 'bg-[#FF8E72]' : 'bg-[#14B8A6]'
                  } animate-pulse`}></span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left">
                  <span className="text-[10px] text-gray-400 block font-semibold uppercase tracking-wider">Safety Score</span>
                  <span className="text-2xl font-mono font-extrabold text-[#14B8A6] mt-1 block">
                    {selectedDestination.safetyScore.toFixed(1)}<span className="text-xs text-gray-500">/10</span>
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left">
                  <span className="text-[10px] text-gray-400 block font-semibold uppercase tracking-wider">Adaptability</span>
                  <span className="text-2xl font-mono font-extrabold text-sky-400 mt-1 block">
                    {selectedDestination.adaptabilityScore.toFixed(1)}<span className="text-xs text-gray-500">/10</span>
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#FF8E72]/5 border border-[#FF8E72]/10 text-left col-span-2">
                  <span className="text-[10px] text-[#FF8E72]/80 block font-semibold uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-3 text-[#FF8E72]" />
                    <span>Active Risk Catalysts</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedDestination.riskFactors.map(f => (
                      <span key={f} className="text-[9px] bg-red-500/10 text-[#FF8E72] px-2 py-0.5 rounded border border-red-500/10 font-mono">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Seasonal Chaos Tips */}
              <div className="space-y-2.5 text-left">
                <h4 className="text-xs font-bold text-gray-200 uppercase tracking-widest flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#14B8A6]" />
                  <span>Seasonal Adaptation Advisory</span>
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed bg-[#1A1A2E] p-4.5 rounded-2xl border border-white/5">
                  "{selectedDestination.seasonalTips}"
                </p>
              </div>

              {/* Recommended Back-up options */}
              <div className="space-y-2.5 text-left">
                <h4 className="text-xs font-bold text-gray-200 uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-sky-400" />
                  <span>Strategic Emergency Redundancy Plan</span>
                </h4>
                
                <div className="bg-gradient-to-r from-sky-950/20 to-teal-950/20 p-4.5 rounded-2xl border border-sky-500/20 text-sm italic text-sky-200 leading-relaxed">
                  <strong>WanderWise Co-Pilot Advice:</strong> {selectedDestination.backupOptions}
                </div>
              </div>

              {/* Adaptive checklist preview */}
              <div className="border-t border-white/5 pt-5 space-y-3 text-left">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                  STATION BACKUP CHECKLIST
                </h4>
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-3 text-xs text-gray-300">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#14B8A6] shrink-0" />
                    <span>Log regional embassy emergency contact details from WanderWise database</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-gray-300">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#14B8A6] shrink-0" />
                    <span>Generate offline backup folder of local transit maps</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-gray-300">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#14B8A6] shrink-0" />
                    <span>Pre-authenticate emergency travel insurance codes (Allianz policy AZ-94012-WW)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="p-12 text-center bg-white/5 rounded-3xl text-gray-400 border border-white/10">
              Select a monitored station and download tactical intelligence.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
