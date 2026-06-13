import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  Sparkles, 
  PlaneTakeoff, 
  RefreshCw, 
  AlertTriangle, 
  Compass, 
  ArrowRight,
  HelpCircle,
  Clock,
  BriefcaseMedical
} from 'lucide-react';

interface LandingPageProps {
  onLaunchApp: () => void;
}

export default function LandingPage({ onLaunchApp }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-radial from-[#1e1e38] via-[#10101e] to-[#08080f] text-gray-100 overflow-x-hidden font-sans">
      {/* Aurora visual glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#14B8A6] opacity-10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#FF8E72] opacity-5 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#14B8A6] to-[#FF8E72] p-2.5 flex items-center justify-center shadow-lg shadow-[#14B8A6]/20">
              <ShieldAlert className="w-6 h-6 text-[#1A1A2E]" />
            </div>
            <div>
              <span className="font-sans font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-gray-100 to-[#14B8A6] bg-clip-text text-transparent">WanderWise</span>
              <span className="text-[10px] ml-1.5 px-1.5 py-0.5 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] border border-[#14B8A6]/20 font-mono">v1.2 PRO</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={onLaunchApp}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#14B8A6] to-[#0ea5e9] text-[#1A1A2E] hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#14B8A6]/20 flex items-center space-x-2"
              id="cta_launch_nav"
            >
              <span>Launch Co-Pilot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-[#FF8E72]/15 px-4 py-2 rounded-full border border-[#FF8E72]/35 text-[#FF8E72] text-xs font-semibold uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4 animate-pulse text-[#FF8E72]" />
              <span>THE FIRST ACTIVE TRAVEL FAILSAFE AGENT</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white font-sans"
            >
              Most travel apps help you <span className="text-white/40 line-through decoration-[#FF8E72] decoration-4">plan</span>.<br />
              WanderWise helps you <span className="bg-gradient-to-r from-[#14B8A6] to-[#FF8E72] bg-clip-text text-transparent">Recover</span>.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-300 max-w-xl leading-relaxed"
            >
              WanderWise is not a trip planner. It is an AI-powered tactical Co-Pilot that monitors weather, delays, and lost luggage to steer you safely out of travel chaos with real compensation claims, alternative routes, and immediate protocols.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
            >
              <button
                onClick={onLaunchApp}
                className="px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-[#14B8A6] to-[#0ea5e9] text-[#1A1A2E] hover:shadow-2xl hover:shadow-[#14B8A6]/45 transition-all flex items-center justify-center space-x-3 group"
                id="cta_launch_hero"
              >
                <span>Initialize Co-Pilot Console</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a 
                href="#how_it_works"
                className="px-8 py-4 rounded-xl text-base font-semibold bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all text-center"
              >
                Learn Adaptation Design
              </a>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#14B8A6] font-mono">99.4%</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">SLA Accuracy</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#FF8E72] font-mono">Under 4m</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">Crisis Response</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">€600</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">Max EU261 Reward</div>
              </div>
            </motion.div>
          </div>

          {/* Interactive Live Teaser Widget */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-[#14B8A6]/10 rounded-3xl blur-3xl pointer-events-none"></div>
            
            <div className="relative bg-[#1a1a2e]/80 border border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl space-y-6">
              {/* Header inside mockup */}
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-ping"></span>
                  <span className="w-3 h-3 absolute rounded-full bg-red-500"></span>
                  <span className="text-xs font-mono font-medium text-red-400 ml-1">LIVE SIMULATOR</span>
                </div>
                <span className="text-[11px] font-mono bg-white/5 px-2 py-1 rounded text-gray-400">STATUS: DELAYED JL-001</span>
              </div>

              {/* Distressed Scenario Card */}
              <div className="bg-[#1A1A2E] p-4 rounded-2xl border border-red-500/20 text-left space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-[#FF8E72] font-semibold">
                  <AlertTriangle className="w-4 h-4 text-[#FF8E72]" />
                  <span>FLIGHT DISRUPTION DETECTED</span>
                </div>
                <p className="text-xs text-gray-300">
                  Typhoon alert issued around Tokyo. Flight JL-001 delayed by 3.5 hours at SFO. Shibuya connection in danger.
                </p>
              </div>

              {/* WanderWise Co-Pilot Recovery Advice Mock */}
              <div className="space-y-3 text-left">
                <div className="text-xs font-semibold text-[#14B8A6] flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4 text-[#14B8A6]" />
                  <span>WANDERWISE CRISIS RESOLUTION PLAN</span>
                </div>
                
                <div className="space-y-2.5">
                  <div className="flex items-start lg:items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition">
                    <span className="w-6 h-6 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] flex items-center justify-center text-xs font-bold shrink-0">1</span>
                    <span className="text-xs text-gray-200">Generate Shibuya Hotel Late-arrival Note (automated)</span>
                  </div>
                  <div className="flex items-start lg:items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition">
                    <span className="w-6 h-6 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] flex items-center justify-center text-xs font-bold shrink-0">2</span>
                    <span className="text-xs text-gray-200">Prepare EU261 compensation draft for up to €600</span>
                  </div>
                  <div className="flex items-start lg:items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition">
                    <span className="w-6 h-6 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] flex items-center justify-center text-xs font-bold shrink-0">3</span>
                    <span className="text-xs text-gray-200">Dispatch digital backup luggage claim code</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <button 
                onClick={onLaunchApp}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#14B8A6]/20 to-[#FF8E72]/20 border border-[#14B8A6]/40 text-sm font-semibold text-white hover:bg-gradient-to-r hover:from-[#14B8A6]/30 hover:to-[#FF8E72]/30 transition duration-300"
              >
                Unlock Chaos Recovery Controls
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="how_it_works" className="py-24 border-t border-white/10 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-[#14B8A6] uppercase tracking-wider">A Tactical Framework</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
              Designed For Real World Complications
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Standard plans fall apart the minute your flight is cancelled or baggage disappears. WanderWise stays alert 24/7 to safeguard your schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#1A1A2E]/50 border border-white/5 hover:border-[#14B8A6]/30 transition-all text-left space-y-4 group">
              <div className="w-12 h-12 rounded-2xl bg-[#14B8A6]/10 flex items-center justify-center text-[#14B8A6] group-hover:bg-[#14B8A6] group-hover:text-[#1A1A2E] transition-all">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-sans">Pre-Route Chaos Auditing</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                We audit historical weather trends, strike predictions, and airport choke points before you step foot outdoors. Learn your travel risk in seconds.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#1A1A2E]/50 border border-white/5 hover:border-[#FF8E72]/30 transition-all text-left space-y-4 group">
              <div className="w-12 h-12 rounded-2xl bg-[#FF8E72]/10 flex items-center justify-center text-[#FF8E72] group-hover:bg-[#FF8E72] group-hover:text-[#1A1A2E] transition-all">
                <PlaneTakeoff className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-sans">Voucher & Compensation Drafting</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Instantly draft official carrier letters for delays and baggage failures using legal conventions (including EU261 & US DoT refund policies) with one click.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#1A1A2E]/50 border border-white/5 hover:border-[#14B8A6]/30 transition-all text-left space-y-4 group">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-[#1A1A2E] transition-all">
                <BriefcaseMedical className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-sans">Personal Medical & Document Safe</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Store insurance codes, emergency local help contacts, and diagnostic templates to translate your medical distress for local physicians on demand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Callout */}
      <section className="py-20 bg-gradient-to-b from-transparent to-[#10101e] px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#14B8A6]/10 to-[#FF8E72]/10 p-[1px] rounded-3xl">
          <div className="p-10 rounded-3xl bg-[#1a1a2e]/90 text-center space-y-6">
            <h3 className="text-2xl font-bold text-white">"WanderWise is like having a private aviation attorney, risk assessor, and local translator right inside your pocket."</h3>
            <div className="text-sm text-[#FF8E72] font-semibold font-mono">TARUN PREM, FOUNDING TRAVEL EXPERT</div>
            <button 
              onClick={onLaunchApp}
              className="px-6 py-3 rounded-xl bg-[#14B8A6] text-[#1A1A2E] font-bold text-sm hover:opacity-90 active:scale-95 transition-all mt-4"
            >
              Start Your Risk-Free Journey
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>© 2026 WanderWise Inc. An active backup protection model. All rights reserved.</div>
          <div className="flex space-x-6">
            <span className="hover:text-white cursor-pointer transition">Airline EU261 Act</span>
            <span className="hover:text-white cursor-pointer transition">US Flight Rules</span>
            <span className="hover:text-white cursor-pointer transition">Privacy & Safe storage</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
