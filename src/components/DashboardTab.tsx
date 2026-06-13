import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  AlertOctagon, 
  Flame, 
  PlaneTakeoff, 
  Luggage, 
  Activity, 
  Compass, 
  ActivitySquare,
  Clock,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { Trip, UserProfile } from '../types';
import { WanderScoreDetails } from '../utils/wanderScore';

interface DashboardTabProps {
  user: UserProfile;
  activeTrip: Trip | undefined;
  onNavigateToTab: (tab: string, payload?: any) => void;
  scoreDetails: WanderScoreDetails;
}

export default function DashboardTab({ user, activeTrip, onNavigateToTab, scoreDetails }: DashboardTabProps) {
  return (
    <div className="space-y-8 text-left">
      {/* Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-gradient-to-r from-[#1A1A2E] to-[#111124] rounded-3xl p-6 sm:p-8 border border-white/10 overflow-hidden shadow-xl"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#14B8A6]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-[#FF8E72]/5 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex flex-wrap items-center gap-x-3 gap-y-1.5">
              Welcome Back, <span className="text-[#14B8A6]">{user.name}</span>
              <span className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${scoreDetails.rank.badgeClass}`}>
                ✦ {scoreDetails.rank.name}
              </span>
            </h1>
            <p className="text-gray-400 text-sm max-w-xl">
              Your AI Co-Pilot is tracking your active itinerary. Current travel security status: <span className="text-[#FF8E72] font-semibold">1 Alert active</span>.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping"></div>
            <div className="text-xs font-mono font-bold text-gray-300">
              CO-PILOT WATCHDOG: ACTIVE
            </div>
          </div>
        </div>
      </motion.div>

      {/* WanderScore Dashboard Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#16162a]/90 border border-white/10 rounded-3xl p-5 items-center relative overflow-hidden text-left shadow-lg mb-4"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#14B8A6]/2 rounded-full blur-2xl pointer-events-none"></div>
        
        {/* Left Col: Current Score with circular animated progress */}
        <div className="flex items-center space-x-4 border-r border-white/5 pr-4">
          <div className="relative shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10">
            <span className="text-xl font-black text-[#14B8A6] font-mono">{scoreDetails.score}</span>
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#14B8A6]/30 animate-spin" style={{ animationDuration: '40s' }}></div>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest block font-mono">Proprietary Score</span>
            <h3 className="text-sm font-black text-white leading-none">WanderScore</h3>
            <p className="text-[11px] text-gray-400 italic">Level {Math.ceil(scoreDetails.score / 100)} Voyager</p>
          </div>
        </div>

        {/* Center/Right Col: Rank Badge details */}
        <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pl-0 md:pl-2">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">TRAVEL RANK:</span>
              <span className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded leading-none ${scoreDetails.rank.badgeClass}`}>
                ✦ {scoreDetails.rank.name}
              </span>
            </div>
            <p className="text-xs text-gray-300 font-medium">
              "{scoreDetails.rank.description}"
            </p>
          </div>

          {/* Progress bar experience to next badge */}
          {scoreDetails.rank.nextRank ? (
            <div className="w-full sm:w-48 space-y-1 shrink-0">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-gray-400">Next: {scoreDetails.rank.nextRank}</span>
                <span className="text-white font-bold">{scoreDetails.rank.pointsToNext} pts</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#14B8A6] to-[#FF8E72] h-full rounded-full transition-all duration-[1200ms] ease-out shadow-[0_0_8px_rgba(20,184,166,0.2)]"
                  style={{ width: `${Math.min(100, Math.max(10, ((scoreDetails.score % 250) / 250) * 100))}%` }}
                ></div>
              </div>
            </div>
          ) : (
            <div className="shrink-0 flex items-center space-x-1 text-[11px] text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl">
              <span>👑 LEVEL MAX LEGEND</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Active Trip Tracker */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white font-sans flex items-center space-x-2">
              <PlaneTakeoff className="w-5 h-5 text-[#14B8A6]" />
              <span>Active Trip Watch</span>
            </h2>
            {activeTrip && (
              <span className="text-xs font-bold text-[#FF8E72] bg-[#FF8E72]/10 border border-[#FF8E72]/20 px-3 py-1 rounded-full flex items-center space-x-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Threat: {activeTrip.chaosFactor}</span>
              </span>
            )}
          </div>

          {activeTrip ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-[#1A1A2E]/60 border border-white/10 backdrop-blur-md rounded-3xl p-6 space-y-6"
            >
              {/* Trip Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
                <div className="space-y-1">
                  <div className="text-[#14B8A6] text-xs font-bold uppercase tracking-widest">CURRENT ITINERARY</div>
                  <h3 className="text-xl font-extrabold text-white">{activeTrip.title}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4 text-[#14B8A6]" />
                    <span>{activeTrip.destination}</span>
                    <span className="text-gray-600">•</span>
                    <Calendar className="w-4 h-4" />
                    <span>{activeTrip.startDate} to {activeTrip.endDate}</span>
                  </div>
                </div>

                <button 
                  onClick={() => onNavigateToTab('trips')}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-gray-300 hover:bg-white/10 hover:text-white transition-all self-start sm:self-center"
                >
                  Manage Details
                </button>
              </div>

              {/* Real-time Status Alert */}
              <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20 flex items-start space-x-3.5 text-left">
                <AlertOctagon className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">TYPHOON ALERT • JL-001 TOKYO HANEDA</div>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Severe wind warnings issued. Flight JL-001 is delayed by 3 hours, 30 minutes. Your Shinkansen train connection at Shinagawa could face delay caps.
                  </p>
                </div>
              </div>

              {/* Active Sub-items */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeTrip.flights.map((f, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#14B8A6]">{f.airline}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        f.status === 'Delayed' ? 'bg-[#FF8E72]/20 text-[#FF8E72]' : 'bg-green-500/20 text-green-400'
                      }`}>
                        {f.status}
                      </span>
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-white">{f.flightNo}</div>
                      <div className="text-xs text-gray-400 mt-1">{f.departure} → {f.arrival}</div>
                      <div className="text-[11px] font-mono text-gray-500 mt-1">Depart: {f.dateTime}</div>
                    </div>
                  </div>
                ))}

                {activeTrip.hotels.map((h, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">LODGING CONFIRMED</span>
                      <span className="text-[10px] font-mono text-gray-400">Res: {h.reservationNo}</span>
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-white truncate">{h.name}</div>
                      <div className="text-xs text-gray-400 mt-1 truncate">{h.address}</div>
                      <div className="text-[11px] font-mono text-gray-500 mt-1">Out: {h.checkOut}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="p-12 text-center rounded-3xl border border-dashed border-white/10 bg-[#1A1A2E]/20 text-gray-400">
              No active travel routes stored in your Co-Pilot memory.
              <button 
                onClick={() => onNavigateToTab('trips')}
                className="mt-4 px-4 py-2 bg-[#14B8A6] text-[#1A1A2E] text-xs font-bold rounded-xl"
              >
                + Add Active Trip
              </button>
            </div>
          )}
        </div>

        {/* Side Panel: Rapid Fail-safes & Insurance Info */}
        <div className="lg:col-span-4 space-y-6">
          <h2 className="text-xl font-bold text-white font-sans flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-[#FF8E72]" />
            <span>Crisis Trigger Panel</span>
          </h2>

          <div className="bg-[#1A1A2E]/60 border border-white/10 rounded-3xl p-5 space-y-4">
            <div className="text-xs text-gray-400 text-left">
              Select any disruption category below to launch immediate recovery procedures:
            </div>

            <div className="space-y-2.5">
              <button 
                onClick={() => onNavigateToTab('chaos', 'flight_cancelled')}
                className="w-full p-4.5 rounded-2xl bg-[#FF8E72]/10 hover:bg-[#FF8E72]/15 border border-[#FF8E72]/20 flex items-center justify-between text-left transition group active:scale-[0.98]"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-[#FF8E72]/20 text-[#FF8E72]">
                    <PlaneTakeoff className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Flight Cancelled / Delayed</div>
                    <div className="text-[11px] text-gray-400">Alternative routing & payouts</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>

              <button 
                onClick={() => onNavigateToTab('chaos', 'lost_luggage')}
                className="w-full p-4.5 rounded-2xl bg-sky-500/10 hover:bg-sky-500/15 border border-sky-500/20 flex items-center justify-between text-left transition group active:scale-[0.98]"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/20 text-sky-400">
                    <Luggage className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Baggage Lost / Delayed</div>
                    <div className="text-[11px] text-gray-400">Claims, tracking stipends</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>

              <button 
                onClick={() => onNavigateToTab('chaos', 'severe_weather')}
                className="w-full p-4.5 rounded-2xl bg-[#14B8A6]/10 hover:bg-[#14B8A6]/15 border border-[#14B8A6]/20 flex items-center justify-between text-left transition group active:scale-[0.98]"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-[#14B8A6]/20 text-[#14B8A6]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Connection / Transit Failure</div>
                    <div className="text-[11px] text-gray-400">Rerouting & express buses</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>

              <button 
                onClick={() => onNavigateToTab('chaos', 'medical_emergency')}
                className="w-full p-4.5 rounded-2xl bg-violet-600/10 hover:bg-violet-600/15 border border-violet-600/20 flex items-center justify-between text-left transition group active:scale-[0.98]"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-violet-600/20 text-violet-400">
                    <ActivitySquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Medical / Embassy Help</div>
                    <div className="text-[11px] text-gray-400">Clinics, diagnostic codes, insurance</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>
            </div>
          </div>

          {/* Quick Insurance Card */}
          <div className="bg-gradient-to-tr from-[#1E293B] to-[#1E1E38] border border-white/10 rounded-3xl p-5 space-y-4 text-left">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-[#14B8A6]" />
              <span>Registered Allianz Global coverage</span>
            </h3>
            
            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-gray-400 block text-[10px]">POLICY HOLDER:</span>
                <span className="text-white font-bold">{user.name}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px]">POLICY NO:</span>
                <span className="text-[#14B8A6] font-bold">{user.insurancePolicyNo}</span>
              </div>
            </div>
            
            <div className="text-[11px] leading-relaxed text-gray-400 border-t border-white/5 pt-3">
              ✈️ <strong>Coverages standard:</strong> delay stipend max $350, lost baggage max $1,500, secondary medical translation priority guarantee.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
