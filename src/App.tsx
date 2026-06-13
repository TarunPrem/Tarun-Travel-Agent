import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  LayoutDashboard, 
  Map, 
  Compass, 
  Skull, 
  AlertTriangle, 
  Cpu, 
  User, 
  Menu, 
  X,
  Bell,
  CheckCircle,
  HelpCircle,
  Clock,
  LogOut,
  Sparkles,
  Dna
} from 'lucide-react';
import LandingPage from './components/LandingPage';
import DashboardTab from './components/DashboardTab';
import TripsTab from './components/TripsTab';
import ExploreTab from './components/ExploreTab';
import ChaosRecoveryTab from './components/ChaosRecoveryTab';
import AiConciergeTab from './components/AiConciergeTab';
import ProfileTab from './components/ProfileTab';
import TravelDnaTab from './components/TravelDnaTab';
import TripReplayModal from './components/TripReplayModal';
import { generateTravelStory } from './utils/storyGenerator';

import { Trip, UserProfile, ChaosReport, ChatMessage } from './types';
import { INITIAL_PROFILE, INITIAL_TRIPS, INITIAL_REPORTS } from './data/travelAdvice';
import { calculateWanderScore, Memory } from './utils/wanderScore';

export default function App() {
  const [replayTrip, setReplayTrip] = useState<Trip | null>(null);
  const [isReplayOpen, setIsReplayOpen] = useState(false);

  const [showApp, setShowApp] = useState<boolean>(() => {
    const saved = localStorage.getItem('wanderwise_show_app');
    return saved ? JSON.parse(saved) : false;
  });

  const [activeTab, setActiveTab] = useState<string>(() => {
    return localStorage.getItem('wanderwise_active_tab') || 'dashboard';
  });

  // State loaded from localStorage or fallback to default
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('wanderwise_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  const [trips, setTrips] = useState<Trip[]>(() => {
    const saved = localStorage.getItem('wanderwise_trips');
    return saved ? JSON.parse(saved) : INITIAL_TRIPS;
  });

  const [reports, setReports] = useState<ChaosReport[]>(() => {
    const saved = localStorage.getItem('wanderwise_reports');
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('wanderwise_chat');
    if (saved) return JSON.parse(saved);
    
    return [
      {
        id: 'msg-welcome',
        sender: 'assistant',
        text: `🛡️ **WanderWise Watchdog Online • Secure Transit Link Active**\n\nWelcome back, Alexander Mercer. I am currently monitoring weather anomalies around **HND (Tokyo Haneda)** and flight delays for **JL-001** SFO departure.\n\n*Threat Assessment:* high, minor typhoon cell patterns forming.\n\nHow can I help you recover or adapt your plans today? Tap quick shortcuts on the right if weather or baggage fails.`,
        timestamp: '09:00 AM'
      }
    ];
  });

  // Travel DNA & WanderScore auxiliary stats
  const [visitedCountries, setVisitedCountries] = useState<string[]>(() => {
    const saved = localStorage.getItem('wanderwise_visited_countries');
    return saved ? JSON.parse(saved) : ["Japan", "Spain", "United States"];
  });

  const [memories, setMemories] = useState<Memory[]>(() => {
    const saved = localStorage.getItem('wanderwise_memories');
    return saved ? JSON.parse(saved) : [
      {
        id: 'mem-1',
        title: 'Dawn at Mt. Fuji Summit',
        destination: 'Yamanashi, Japan',
        date: '2025-08-14',
        notes: 'Climbed overnight from 5th station. Intense freezing wind, but a completely transcendent sunrise.'
      },
      {
        id: 'mem-2',
        title: 'Gothic Quarter Tapas Quest',
        destination: 'Barcelona, Spain',
        date: '2026-02-10',
        notes: 'Discovered an unlisted family bodega serving the best wood-fired octopus and patatas bravas in Catalunya.'
      }
    ];
  });

  const [budgetEfficiency, setBudgetEfficiency] = useState<number>(() => {
    const saved = localStorage.getItem('wanderwise_budget_efficiency');
    return saved ? JSON.parse(saved) : 85;
  });

  // Load habits count to calculate activity diversity
  const [habitsCount, setHabitsCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('wanderwise_dna_habits');
      if (saved) {
        const h = JSON.parse(saved);
        return (h.destinations?.length || 0) + (h.activities?.length || 0) + (h.foodChoices?.length || 0);
      }
    } catch (e) {
      console.warn("Could not parse habits for metrics:", e);
    }
    return 6; // default fallback count
  });

  // Listen to changes to dna habits
  useEffect(() => {
    const checkHabits = () => {
      try {
        const saved = localStorage.getItem('wanderwise_dna_habits');
        if (saved) {
          const h = JSON.parse(saved);
          const count = (h.destinations?.length || 0) + (h.activities?.length || 0) + (h.foodChoices?.length || 0);
          setHabitsCount(count);
        }
      } catch (e) {}
    };

    // Check on interval or window focus to sync
    const handle = setInterval(checkHabits, 1000);
    return () => clearInterval(handle);
  }, []);

  // Compute stats
  const wanderScoreDetails = calculateWanderScore(
    trips,
    visitedCountries,
    memories,
    budgetEfficiency,
    habitsCount
  );

  // Mobile Drawer State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync states to LocalStorage
  useEffect(() => {
    localStorage.setItem('wanderwise_show_app', JSON.stringify(showApp));
  }, [showApp]);

  useEffect(() => {
    localStorage.setItem('wanderwise_active_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('wanderwise_profile', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('wanderwise_trips', JSON.stringify(trips));
  }, [trips]);

  useEffect(() => {
    localStorage.setItem('wanderwise_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('wanderwise_chat', JSON.stringify(chatHistory));
  }, [chatHistory]);

  useEffect(() => {
    localStorage.setItem('wanderwise_visited_countries', JSON.stringify(visitedCountries));
  }, [visitedCountries]);

  useEffect(() => {
    localStorage.setItem('wanderwise_memories', JSON.stringify(memories));
  }, [memories]);

  useEffect(() => {
    localStorage.setItem('wanderwise_budget_efficiency', budgetEfficiency.toString());
  }, [budgetEfficiency]);

  // Utility Actions
  const handleAddTrip = (newTrip: Trip) => {
    setTrips(prev => [newTrip, ...prev]);
  };

  const handleDeleteTrip = (tripId: string) => {
    setTrips(prev => prev.filter(t => t.id !== tripId));
  };

  const handleUpdateTripStatus = (tripId: string, newStatus: 'active' | 'upcoming' | 'past') => {
    setTrips(prev => prev.map(t => t.id === tripId ? { ...t, status: newStatus } : t));
  };

  const handleAddReport = (newReport: ChaosReport) => {
    setReports(prev => [newReport, ...prev]);
    
    // Add custom helper system chat update
    const notificationMessage: ChatMessage = {
      id: 'msg-notif-' + Date.now(),
      sender: 'assistant',
      text: `🔔 **Crisis Notification Update**\n\nI have successfully initiated the **${newReport.category.replace('_', ' ').toUpperCase()}** protocol case. WanderWise has compiled your action plan steps. Keep track of resolving receipts on the **Chaos Recovery** dashboard immediately.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatHistory(prev => [...prev, notificationMessage]);
  };

  const handleUpdateReportSteps = (reportId: string, updatedSteps: any[]) => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, steps: updatedSteps } : r));
  };

  const handleUpdateReportStatus = (reportId: string, status: 'reported' | 'mitigating' | 'resolved') => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status } : r));
  };

  const handleAddChatMessage = (msg: ChatMessage) => {
    setChatHistory(prev => [...prev, msg]);
  };

  const activeTrip = trips.find(t => t.status === 'active');

  const onNavigateToTab = (tab: string, payload?: any) => {
    if (tab === 'chaos' && payload) {
      // Find or trigger auto selected settings
      setActiveTab('chaos');
    } else {
      setActiveTab(tab);
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'trips', label: 'Trips', icon: Map },
    { id: 'explore', label: 'Explore Atlas', icon: Compass },
    { id: 'travel_dna', label: 'Travel DNA', icon: Dna },
    { id: 'chaos', label: 'Chaos Recovery', icon: ShieldAlert, highlight: true },
    { id: 'concierge', label: 'AI Concierge', icon: Cpu },
    { id: 'profile', label: 'Profile Settings', icon: User },
  ];

  if (!showApp) {
    return <LandingPage onLaunchApp={() => setShowApp(true)} />;
  }

  return (
    <div className="flex h-screen bg-[#0F0F1E] text-white font-sans overflow-hidden">
      
      {/* Sidebar - Desktop Layout */}
      <aside className="hidden lg:flex w-68 flex-shrink-0 bg-[#1A1A2E] border-r border-white/5 flex-col justify-between transition-all duration-300">
        
        {/* Upper Brand Section */}
        <div className="space-y-8">
          <div className="p-6 pb-2 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#14B8A6] rounded-xl flex items-center justify-center shadow-lg shadow-[#14B8A6]/20">
                <ShieldAlert className="w-5.5 h-5.5 text-[#1A1A2E]" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white block leading-none">WanderWise</span>
                <span className="text-[10px] text-gray-500 font-mono mt-0.5 block">AI CO-PILOT v1.2</span>
              </div>
            </div>
          </div>

          {/* Navigation Section */}
          <nav className="px-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  id={`nav_${item.id}`}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl border text-sm font-bold tracking-wide transition relative group ${
                    isSelected 
                      ? item.highlight 
                        ? 'bg-[#FF8E72] border-[#FF8E72] text-[#1A1A2E]' 
                        : 'bg-white/10 border-white/10 text-[#14B8A6]'
                      : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${
                    isSelected 
                      ? item.highlight 
                        ? 'text-[#1A1A2E]' 
                        : 'text-[#14B8A6]'
                      : 'text-gray-400 group-hover:text-white'
                  }`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Lower User details component */}
        <div className="p-4 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#14B8A6] to-[#FF8E72] flex items-center justify-center text-[#1A1A2E] font-bold text-sm select-none shrink-0 border border-white/10 shadow-md">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="truncate text-left leading-tight">
              <p className="text-xs font-bold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-gray-500 truncate mt-0.5">{user.email}</p>
            </div>
          </div>

          {/* WanderScore Compact Rank Progress Widget */}
          <div className="p-3 bg-[#131326]/60 border border-white/5 rounded-2xl space-y-2 text-left">
            <div className="flex justify-between items-center text-[9px] uppercase font-mono font-bold tracking-wider text-gray-400">
              <span>WanderScore</span>
              <span className="font-mono text-white">{wanderScoreDetails.score} / 1000</span>
            </div>
            
            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden relative">
              <div 
                className="bg-gradient-to-r from-[#14B8A6] to-cyan-400 h-full rounded-full transition-all duration-[1000ms] ease-out shadow-[0_0_12px_rgba(20,184,166,0.3)]"
                style={{ width: `${(wanderScoreDetails.score / 1000) * 100}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between text-[10.5px]">
              <span className={`px-2 py-0.5 rounded font-bold font-mono text-[9px] uppercase leading-none ${wanderScoreDetails.rank.badgeClass}`}>
                ✦ {wanderScoreDetails.rank.name}
              </span>
              <span className="text-[9px] text-[#14B8A6] font-extrabold font-mono leading-none">
                {wanderScoreDetails.score >= 1000 ? 'MAX' : `+${wanderScoreDetails.rank.pointsToNext || 0} Next`}
              </span>
            </div>
          </div>

          <button 
            onClick={() => {
              setShowApp(false);
              localStorage.setItem('wanderwise_show_app', 'false');
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Switch to Landing</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Viewport */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        
        {/* Header Bar */}
        <header className="h-16 flex-shrink-0 border-b border-white/5 px-4 sm:px-8 bg-[#101020]/90 backdrop-blur-md flex items-center justify-between z-30">
          
          {/* Logo element for mobile / search on desktop */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition"
              id="btn_mobile_hamburger"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="lg:hidden flex items-center gap-2 select-none">
              <span className="font-extrabold text-lg text-white leading-none">WanderWise</span>
              <span className="text-[9px] bg-[#14B8A6]/10 text-[#14B8A6] px-1.5 py-0.5 rounded font-mono">PRO</span>
            </div>

            {/* Simulated environment state widget */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-gray-400 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-ping"></span>
              <span>Client Sandbox Safe: LocalStorage Cache Connected</span>
            </div>
          </div>

          {/* User notifications trigger panel */}
          <div className="flex items-center space-x-4">
            {activeTrip && (
              <div className="hidden md:flex items-center space-x-2 text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-xl">
                <AlertTriangle className="w-4 h-4 text-rose-400 animate-bounce" />
                <span>JL-001 Typhoon Delay Active</span>
              </div>
            )}

            <button 
              onClick={() => {
                setActiveTab('concierge');
                handleAddChatMessage({
                  id: 'msg-alert-' + Date.now(),
                  sender: 'assistant',
                  text: `🚨 **Immediate Action Plan Triggered**\n\nI have evaluated Haneda runway parameters. The delay on JL-001 has been calculated at 3.5 hours. Go to the **Chaos Recovery** dashboard to file your PIR and claim letters if necessary.`,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                });
              }}
              className="p-2 relative bg-white/5 border border-white/5 hover:border-white/10 rounded-xl text-gray-400 hover:text-white transition"
              title="Alert Notifications"
              id="btn_notifications"
            >
              <span className="w-2.5 h-2.5 absolute top-0.5 right-0.5 bg-rose-500 rounded-full"></span>
              <Bell className="w-4.5 h-4.5" />
            </button>
          </div>
        </header>

        {/* Dynamic Inner Tab Router */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 relative">
          
          {/* Subtle cosmic decorative nodes */}
          <div className="absolute top-10 left-10 w-48 h-48 bg-[#14B8A6]/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#FF8E72]/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="max-w-7xl mx-auto space-y-8 relative z-10 h-full">
            {activeTab === 'dashboard' && (
              <DashboardTab
                user={user}
                activeTrip={activeTrip}
                onNavigateToTab={onNavigateToTab}
                scoreDetails={wanderScoreDetails}
              />
            )}

            {activeTab === 'trips' && (
              <TripsTab
                trips={trips}
                onAddTrip={handleAddTrip}
                onDeleteTrip={handleDeleteTrip}
                onUpdateTripStatus={handleUpdateTripStatus}
                onPlayReplay={(trip) => {
                  setReplayTrip(trip);
                  setIsReplayOpen(true);
                }}
              />
            )}

            {activeTab === 'explore' && <ExploreTab />}

            {activeTab === 'travel_dna' && (
              <TravelDnaTab
                trips={trips}
                memories={memories}
                onAddMemory={(newMem) => setMemories(prev => [newMem, ...prev])}
                onDeleteMemory={(id) => setMemories(prev => prev.filter(m => m.id !== id))}
                visitedCountries={visitedCountries}
                onAddCountry={(country) => {
                  if (!visitedCountries.includes(country)) {
                    setVisitedCountries(prev => [...prev, country]);
                  }
                }}
                onRemoveCountry={(country) => setVisitedCountries(prev => prev.filter(c => c !== country))}
                budgetEfficiency={budgetEfficiency}
                onUpdateBudgetEfficiency={setBudgetEfficiency}
                scoreDetails={wanderScoreDetails}
              />
            )}

            {activeTab === 'chaos' && (
              <ChaosRecoveryTab
                trips={trips}
                reports={reports}
                onAddReport={handleAddReport}
                onUpdateReportSteps={handleUpdateReportSteps}
                onUpdateReportStatus={handleUpdateReportStatus}
              />
            )}

            {activeTab === 'concierge' && (
              <AiConciergeTab
                chatHistory={chatHistory}
                onAddChatMessage={handleAddChatMessage}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileTab
                user={user}
                onUpdateProfile={setUser}
              />
            )}
          </div>
        </main>
      </div>

      {/* Mobile Drawer Slide Over Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            ></motion.div>

            {/* Sidebar content */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-72 max-w-sm bg-[#131326] border-r border-white/10 h-full flex flex-col justify-between p-6 text-left"
            >
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-5 right-5 p-2 bg-white/5 text-gray-400 hover:text-white rounded-xl transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-8">
                {/* Brand */}
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-[#14B8A6] rounded-lg flex items-center justify-center">
                    <ShieldAlert className="w-5 h-5 text-[#1A1A2E]" />
                  </div>
                  <div>
                    <span className="font-extrabold text-lg text-white">WanderWise</span>
                    <span className="text-[9px] text-gray-500 block font-mono">Mobile Control Link</span>
                  </div>
                </div>

                {/* Nav listing */}
                <nav className="space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isSelected = activeTab === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition ${
                          isSelected 
                            ? item.highlight 
                              ? 'bg-[#FF8E72] border-[#FF8E72] text-[#1A1A2E]' 
                              : 'bg-white/10 border-white/10 text-[#14B8A6]'
                            : 'border-transparent text-gray-400 hover:text-white'
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Lower user bio card */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-2 bg-white/5 border border-white/5 rounded-xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#14B8A6] to-[#FF8E72] flex items-center justify-center text-[#1A1A2E] font-bold text-sm shrink-0 border border-white/10">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="truncate leading-tight">
                    <p className="text-xs font-bold text-white truncate">{user.name}</p>
                    <p className="text-[10px] text-gray-500 truncate mt-0.5">{user.email}</p>
                  </div>
                </div>

                {/* Mobile WanderScore progress bar */}
                <div className="p-3 bg-[#1A1A2E] border border-white/5 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center text-[9px] uppercase font-mono font-bold tracking-wider text-gray-400">
                    <span>WanderScore</span>
                    <span className="font-mono text-white">{wanderScoreDetails.score} / 1000</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-[#14B8A6] to-cyan-400 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${(wanderScoreDetails.score / 1000) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={`px-2 py-0.5 rounded font-bold font-mono text-[9px] uppercase leading-none ${wanderScoreDetails.rank.badgeClass}`}>
                      ✦ {wanderScoreDetails.rank.name}
                    </span>
                    <span className="text-[9px] text-[#14B8A6] font-mono leading-none">Level {Math.ceil(wanderScoreDetails.score / 100)}</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setShowApp(false);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 text-xs text-center font-bold uppercase text-gray-500 tracking-wider hover:text-red-400 block border border-dashed border-white/5 rounded-xl transition"
                >
                  Return to Landing Page
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Dynamic Spotify Wrapped story popup modal */}
      {replayTrip && (
        <TripReplayModal
          story={generateTravelStory(replayTrip, reports)}
          isOpen={isReplayOpen}
          onClose={() => {
            setIsReplayOpen(false);
            setReplayTrip(null);
          }}
        />
      )}

    </div>
  );
}
