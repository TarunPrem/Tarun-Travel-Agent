import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  Plus, 
  X, 
  PlaneTakeoff, 
  Luggage, 
  Calendar, 
  ActivitySquare, 
  FileText,
  Sparkles,
  LifeBuoy,
  Train,
  CloudRain,
  Wallet,
  Phone,
  DollarSign,
  MapPin,
  Activity,
  ChevronRight,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { Trip, ChaosReport, ChaosCategory, RecoveryStep, StructuredRecoveryPlan } from '../types';
import { STATIC_STRUCTURED_RECOVERY_PLANS } from '../data/travelAdvice';

interface ChaosRecoveryTabProps {
  trips: Trip[];
  reports: ChaosReport[];
  onAddReport: (report: ChaosReport) => void;
  onUpdateReportSteps: (reportId: string, steps: RecoveryStep[]) => void;
  onUpdateReportStatus: (reportId: string, status: 'reported' | 'mitigating' | 'resolved') => void;
}

export default function ChaosRecoveryTab({ 
  trips, 
  reports, 
  onAddReport, 
  onUpdateReportSteps, 
  onUpdateReportStatus 
}: ChaosRecoveryTabProps) {
  const [isNewReportOpen, setIsNewReportOpen] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState(trips[0]?.id || '');
  const [selectedCategory, setSelectedCategory] = useState<ChaosCategory>('flight_cancelled');
  const [description, setDescription] = useState('');
  const [isCompilingAi, setIsCompilingAi] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState<string>(reports[0]?.id || '');

  // Print/Claim letter state
  const [showClaimDraft, setShowClaimDraft] = useState<ChaosReport | null>(null);

  const selectedReport = reports.find(r => r.id === selectedReportId) || reports[0];

  const handleLaunchMitigation = async () => {
    if (!description) {
      alert("Please provide the emergency description details so the Co-Pilot has tactical focus.");
      return;
    }

    setIsCompilingAi(true);

    const targetTrip = trips.find(t => t.id === selectedTripId);
    const destination = targetTrip ? targetTrip.destination : "unknown destination";

    const promptContext = `
      Trip details: ${targetTrip?.title || "Unknown Itinerary"} (Destination: ${destination}).
      Disruption Category: ${selectedCategory}.
      User description: "${description}".
      Allianz Policy code: "AZ-94012-WW".
    `;

    let generatedPlan = '';
    let fetchedSteps: RecoveryStep[] = [];
    let structuredPlan: StructuredRecoveryPlan | undefined = undefined;

    try {
      // Direct POST to the structured-recovery generator endpoint
      const resp = await fetch("/api/structured-recovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: selectedCategory,
          description,
          context: promptContext
        })
      });
      const data = await resp.json();
      
      if (data && !data.offline && data.plan) {
        structuredPlan = data.plan;
        generatedPlan = `Tactical live AI mitigation plan established on travel network server.`;
      }
    } catch (err) {
      console.error("Failed to query structured recovery API:", err);
    }

    // Apply beautiful static structured plans if offline or call failed
    if (!structuredPlan) {
      structuredPlan = STATIC_STRUCTURED_RECOVERY_PLANS[selectedCategory] || STATIC_STRUCTURED_RECOVERY_PLANS['flight_cancelled'];
      generatedPlan = `Tactical Emergency Resolution Blueprint [OFFLINE RESOLVER] activated on local database.`;
    }

    // Derive steps from immediate actions
    fetchedSteps = structuredPlan!.immediateActions.map(action => ({
      text: `${action.title}: ${action.desc}`,
      completed: false
    }));

    const newReport: ChaosReport = {
      id: 'report-' + Date.now(),
      category: selectedCategory,
      tripId: selectedTripId,
      description,
      timestamp: new Date().toISOString(),
      status: 'reported',
      recoveryPlan: generatedPlan,
      steps: fetchedSteps,
      structuredPlan: structuredPlan
    };

    onAddReport(newReport);
    setSelectedReportId(newReport.id);
    setIsCompilingAi(false);
    setIsNewReportOpen(false);
    setDescription('');
  };

  const handleToggleStep = (stepIndex: number) => {
    if (!selectedReport) return;
    const updated = [...selectedReport.steps];
    updated[stepIndex].completed = !updated[stepIndex].completed;
    onUpdateReportSteps(selectedReport.id, updated);
  };

  const handleChangeStatus = (status: 'reported' | 'mitigating' | 'resolved') => {
    if (!selectedReport) return;
    onUpdateReportStatus(selectedReport.id, status);
  };

  const getCategoryLabel = (cat: ChaosCategory) => {
    switch (cat) {
      case 'flight_delayed': return 'Flight Delayed';
      case 'flight_cancelled': return 'Flight Cancelled';
      case 'missed_train': return 'Missed Train';
      case 'lost_luggage': return 'Lost Luggage';
      case 'bad_weather': return 'Bad Weather';
      case 'lost_wallet': return 'Lost Wallet';
      case 'medical_emergency': return 'Medical Emergency';
      case 'scam_suspected': return 'Scam Suspected';
      default: return 'Custom Disruption';
    }
  };

  const getCategoryIconDetails = (cat: ChaosCategory) => {
    switch (cat) {
      case 'flight_delayed': 
        return { icon: Clock, color: "text-amber-400 bg-amber-400/10 border-amber-400/20" };
      case 'flight_cancelled': 
        return { icon: PlaneTakeoff, color: "text-rose-400 bg-rose-400/10 border-rose-400/20" };
      case 'missed_train': 
        return { icon: Train, color: "text-orange-400 bg-orange-400/10 border-orange-400/20" };
      case 'lost_luggage': 
        return { icon: Luggage, color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20" };
      case 'bad_weather': 
        return { icon: CloudRain, color: "text-blue-400 bg-blue-400/10 border-blue-400/20" };
      case 'lost_wallet': 
        return { icon: Wallet, color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" };
      case 'medical_emergency': 
        return { icon: Activity, color: "text-rose-500 bg-rose-500/10 border-rose-500/20" };
      case 'scam_suspected': 
        return { icon: ShieldAlert, color: "text-purple-400 bg-purple-400/10 border-purple-400/20" };
      default: 
        return { icon: AlertTriangle, color: "text-slate-400 bg-slate-400/10 border-slate-400/20" };
    }
  };

  const getTimelineIcon = (iconType: string) => {
    switch (iconType) {
      case 'alert': return AlertCircle;
      case 'check': return CheckCircle;
      case 'phone': return Phone;
      case 'wallet': return Wallet;
      case 'luggage': return Luggage;
      default: return Activity;
    }
  };

  // Safe fallback plan if missing
  const activePlan = selectedReport?.structuredPlan || (selectedReport ? STATIC_STRUCTURED_RECOVERY_PLANS[selectedReport.category] : null);

  // Progress calculator
  const stepsCount = selectedReport?.steps.length || 0;
  const completedCount = selectedReport?.steps.filter(s => s.completed).length || 0;
  const completionPercentage = stepsCount > 0 ? Math.round((completedCount / stepsCount) * 100) : 0;

  return (
    <div className="space-y-8 text-left" id="chaos_panel">
      
      {/* Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] bg-[#FF8E72]/10 border border-[#FF8E72]/30 text-[#FF8E72] font-mono uppercase tracking-widest font-bold px-2 py-0.5 rounded-full">
              WanderWise Guard Systems
            </span>
            <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full animate-ping"></span>
            <span className="text-xs text-gray-500 font-mono">Watchdog Live</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#FF8E72] tracking-tight flex items-center gap-2.5">
            <ShieldAlert className="w-9 h-9 text-[#FF8E72]" />
            <span>Chaos Recovery Center</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1 max-w-2xl">
            WanderWise operates when travel goes wrong. Report delayed flights, cancelled lines, lost wallets, medical crisises, or street scams to deploy smart fallback routes, claim drafts, and emergency steps.
          </p>
        </div>

        <button 
          onClick={() => setIsNewReportOpen(true)}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF8E72] to-rose-500 text-white font-bold text-sm hover:translate-y-[-1px] transition shadow-lg shadow-rose-500/10 flex items-center space-x-2"
          id="btn_launch_chaos_report"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>Report Live Disruption</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Reports Navigation Pane */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between pl-1">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              INJURY & CRISIS HISTORY ({reports.length})
            </h2>
            <span className="text-[10px] font-mono font-bold text-slate-500 bg-white/5 py-0.5 px-2 rounded">
              LOCAL PERSISTENCE
            </span>
          </div>

          <div className="space-y-3">
            {reports.map((rep) => {
              const tripName = trips.find(t => t.id === rep.tripId)?.title || "Global Itinerary";
              const details = getCategoryIconDetails(rep.category);
              const CategoryIcon = details.icon;
              return (
                <button
                  key={rep.id}
                  onClick={() => setSelectedReportId(rep.id)}
                  className={`w-full p-4.5 rounded-2xl border text-left transition relative overflow-hidden flex flex-col justify-between ${
                    selectedReportId === rep.id 
                      ? 'bg-[#FF8E72]/10 border-[#FF8E72]/40 shadow-xl' 
                      : 'bg-[#1A1A2E]/40 border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-semibold text-gray-500">
                        {new Date(rep.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${
                        rep.status === 'reported' ? 'bg-red-500/15 text-red-400 border border-red-500/10' : rep.status === 'mitigating' ? 'bg-amber-500/15 text-amber-500 border border-amber-500/10' : 'bg-green-500/15 text-green-400 border border-green-500/10'
                      }`}>
                        {rep.status}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-xl border ${details.color}`}>
                        <CategoryIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white leading-tight">
                          {getCategoryLabel(rep.category)}
                        </h4>
                        <span className="text-xs text-gray-400 block truncate font-sans max-w-[200px]">
                          {tripName}
                        </span>
                      </div>
                    </div>
                  </div>

                  {selectedReportId === rep.id && (
                    <div className="absolute top-0 bottom-0 left-0 w-1 bg-[#FF8E72]"></div>
                  )}
                </button>
              );
            })}

            {reports.length === 0 && (
              <div className="p-8 text-center bg-[#1A1A2E]/20 text-gray-400 rounded-2xl border border-dashed border-white/5">
                <LifeBuoy className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                <p className="text-sm font-bold">No active chaos events detected.</p>
                <p className="text-xs text-gray-500 mt-1">WanderWise watchdogs are currently reporting perfect transit continuity.</p>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Recovery Desk */}
        <div className="lg:col-span-8">
          {selectedReport ? (
            <div className="space-y-6">
              
              {/* Main Core Dashboard Card */}
              <div className="bg-[#1A1A2E]/60 border border-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
                
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#FF8E72]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="space-y-1">
                    <div className="text-[#FF8E72] text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#FF8E72] animate-pulse" />
                      <span>Co-Pilot Recovery Desk</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400 font-mono text-[10px]">CASE ID: #{selectedReport.id.slice(-6).toUpperCase()}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <h2 className="text-2xl font-extrabold text-white">
                        {getCategoryLabel(selectedReport.category)}
                      </h2>
                    </div>
                    <p className="text-xs text-gray-400 max-w-xl italic">
                      " {selectedReport.description} "
                    </p>
                  </div>

                  <div className="flex items-center space-x-1 bg-white/5 p-1 rounded-xl border border-white/5 self-start sm:self-auto">
                    {(['reported', 'mitigating', 'resolved'] as const).map(st => (
                      <button
                        key={st}
                        onClick={() => handleChangeStatus(st)}
                        className={`text-[9.5px] uppercase font-mono font-extrabold px-3 py-1.5 rounded-lg transition-all ${
                          selectedReport.status === st 
                            ? 'bg-gradient-to-r from-[#FF8E72] to-rose-500 text-white shadow' 
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Resolution Status bar & checklist */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Left Column: Interactive Checkbox List and Progress */}
                  <div className="md:col-span-7 bg-white/[0.02] border border-white/5 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-[#FF8E72] uppercase tracking-wider flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Interactive Resolution Checklist</span>
                      </h3>
                      <span className="text-[11px] text-[#14B8A6] font-mono font-bold bg-[#14B8A6]/10 px-2 py-0.5 rounded">
                        {completionPercentage}% Done
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-[#14B8A6] to-teal-400 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${completionPercentage}%` }}
                      ></div>
                    </div>

                    <div className="space-y-2">
                      {selectedReport.steps.map((step, idx) => (
                        <div 
                          key={idx}
                          onClick={() => handleToggleStep(idx)}
                          className={`flex items-start space-x-3 p-3 rounded-xl transition cursor-pointer text-xs border ${
                            step.completed 
                              ? 'bg-emerald-500/5 border-emerald-500/10 hover:bg-emerald-500/10' 
                              : 'bg-white/[0.01] border-white/5 hover:bg-white/5'
                          }`}
                        >
                          <input 
                            type="checkbox"
                            checked={step.completed}
                            onChange={() => {}} 
                            className="mt-0.5 rounded text-[#14B8A6] bg-white/10 focus:ring-0 border-white/10 pointer-events-none"
                          />
                          <span className={`leading-relaxed font-medium ${step.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                            {step.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500">
                      <span>Click items above to log completion progress offline</span>
                      <button 
                        onClick={() => setShowClaimDraft(selectedReport)}
                        className="text-xs font-bold text-[#14B8A6] hover:underline flex items-center space-x-1"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Draft Legal Demand Letter</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Visual Incident Timeline Stepper */}
                  <div className="md:col-span-5 bg-white/[0.02] border border-white/5 rounded-2xl p-5 space-y-4">
                    <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>Crisis Incident Timeline</span>
                    </h3>

                    {activePlan && activePlan.timeline ? (
                      <div className="relative pl-4 border-l border-white/10 space-y-4 text-xs">
                        {activePlan.timeline.map((node: any, idx: number) => {
                          const IconNode = getTimelineIcon(node.iconType);
                          return (
                            <div key={idx} className="relative space-y-0.5">
                              {/* Glowing timeline node bullet */}
                              <span className="absolute -left-[24px] top-0.5 p-1 rounded-full bg-[#1A1A2E] border border-[#FF8E72]/40 text-[#FF8E72] shadow-inner">
                                <IconNode className="w-2.5 h-2.5" />
                              </span>
                              
                              <div className="flex items-center justify-between text-[10px] text-gray-500">
                                <span className="font-mono font-bold text-[#FF8E72]">{node.time}</span>
                                <span className="font-sans uppercase font-bold text-slate-400">{node.stage}</span>
                              </div>
                              <p className="font-medium text-gray-200 text-left leading-snug">
                                {node.action}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500 text-xs text-sans">
                        Timeline will generate during active incident synchronization.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sub-panels representing structured blocks (Immediate Actions, Emergency Contacts, Budget, Activities) */}
              {activePlan && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {/* 1. Immediate Actions Card list */}
                  <div className="p-6 bg-[#1A1A2E]/60 border border-white/10 rounded-2xl space-y-4">
                    <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                      <span className="p-1.5 bg-rose-500/10 text-rose-400 rounded-lg border border-rose-500/20">
                        <AlertCircle className="w-4 h-4" />
                      </span>
                      <span>Immediate Critical Actions</span>
                    </h3>
                    <div className="space-y-3">
                      {activePlan.immediateActions.map((action: any, idx: number) => (
                        <div key={idx} className="p-3.5 bg-white/5 hover:bg-white/[0.08] rounded-xl border border-white/5 transition text-xs space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-white">{action.title}</span>
                            <span className="text-[10px] bg-rose-500/10 text-rose-400 font-mono font-bold px-1.5 py-0.5 rounded border border-rose-500/20">{action.relativeTime}</span>
                          </div>
                          <p className="text-gray-400 leading-relaxed">{action.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 2. Emergency Contacts Card list */}
                  <div className="p-6 bg-[#1A1A2E]/60 border border-white/10 rounded-2xl space-y-4">
                    <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                      <span className="p-1.5 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20">
                        <Phone className="w-4 h-4" />
                      </span>
                      <span>Disruption Emergency Desk</span>
                    </h3>
                    <div className="space-y-3">
                      {activePlan.emergencyContacts.map((contact: any, idx: number) => (
                        <div key={idx} className="p-3.5 bg-white/5 hover:bg-white/[0.08] rounded-xl border border-white/5 transition text-xs flex justify-between items-center">
                          <div className="space-y-0.5">
                            <span className="font-bold text-white block">{contact.name}</span>
                            <span className="text-gray-400 block font-mono">{contact.info}</span>
                            <span className="text-[9px] text-[#14B8A6] font-semibold bg-[#14B8A6]/10 px-1 rounded">{contact.type}</span>
                          </div>
                          <a 
                            href={`tel:${contact.info}`}
                            className="p-2.5 bg-[#FF8E72]/10 hover:bg-[#FF8E72]/20 text-[#FF8E72] rounded-lg transition"
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. Budget Impact Table */}
                  <div className="p-6 bg-[#1A1A2E]/60 border border-white/10 rounded-2xl space-y-4 md:col-span-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/5">
                      <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                        <span className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
                          <DollarSign className="w-4 h-4" />
                        </span>
                        <span>Estimated Crisis Budget & Claimability Impact</span>
                      </h3>
                      
                      <div className="flex items-center space-x-3 text-xs">
                        <div className="text-gray-400">
                          Total Outlay: <span className="text-white font-bold font-mono">${activePlan.budgetImpact.totalExpectedCost}</span>
                        </div>
                        <div className="text-[#14B8A6] bg-[#14B8A6]/10 px-2 py-0.5 rounded border border-[#14B8A6]/20 font-bold">
                          Covered: ${activePlan.budgetImpact.estimatedReimbursement}
                        </div>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead>
                          <tr className="border-b border-white/5 text-gray-500 font-bold uppercase tracking-wider">
                            <th className="py-2.5 px-1">Expense Type</th>
                            <th className="py-2.5 px-1 text-center">Cost (USD)</th>
                            <th className="py-2.5 px-1 text-center">Insurance-Covered</th>
                            <th className="py-2.5 px-1">Recovery Recommendation Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-300">
                          {activePlan.budgetImpact.items.map((bItem: any, idx: number) => (
                            <tr key={idx} className="hover:bg-white/[0.02]">
                              <td className="py-3 px-1 font-bold text-white">{bItem.expense}</td>
                              <td className="py-3 px-1 text-center font-mono font-medium">${bItem.cost}</td>
                              <td className="py-3 px-1 text-center">
                                <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                                  bItem.isCovered ? 'bg-[#14B8A6]/10 text-[#14B8A6]' : 'bg-rose-500/10 text-rose-400'
                                }`}>
                                  {bItem.isCovered ? 'YES' : 'NO'}
                                </span>
                              </td>
                              <td className="py-3 px-1 text-gray-400">{bItem.notes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* 4. Alternate Activities during Disruption */}
                  <div className="p-6 bg-[#1A1A2E]/60 border border-white/10 rounded-2xl space-y-4">
                    <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                      <span className="p-1.5 bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/20">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <span>Adaptive Substitute Activities</span>
                    </h3>
                    <div className="space-y-3">
                      {activePlan.alternateActivities.map((act: any, idx: number) => (
                        <div key={idx} className="p-3.5 bg-white/5 hover:bg-white/[0.08] rounded-xl border border-white/5 transition text-xs space-y-1">
                          <span className="font-bold text-white block">{act.title}</span>
                          <p className="text-gray-400 leading-relaxed">{act.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 5. Safety Recommendations */}
                  <div className="p-6 bg-[#1A1A2E]/60 border border-white/10 rounded-2xl space-y-4">
                    <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                      <span className="p-1.5 bg-amber-500/10 text-amber-500 rounded-lg border border-amber-500/20">
                        <ShieldAlert className="w-4 h-4" />
                      </span>
                      <span>Proactive Safety Guidelines</span>
                    </h3>
                    <div className="space-y-3">
                      {activePlan.safetyRecommendations.map((saf: any, idx: number) => (
                        <div key={idx} className="p-4 bg-amber-500/5 hover:bg-amber-500/10 rounded-xl border border-amber-500/20 text-xs space-y-2">
                          <div className="flex items-center space-x-2 text-amber-400 font-bold">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Risk Warning: {saf.hazard}</span>
                          </div>
                          <p className="text-gray-300 leading-relaxed">{saf.advice}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>
          ) : (
            <div className="p-16 text-center bg-white/5 rounded-3xl text-gray-400 border border-white/10 flex flex-col items-center justify-center space-y-4">
              <LifeBuoy className="w-14 h-14 text-slate-700 animate-spin duration-[4000ms]" />
              <div className="space-y-1">
                <p className="font-extrabold text-white text-lg">Resolution Engine Standby</p>
                <p className="text-xs text-gray-500 max-w-sm">No chaos record has been selected for review. Click 'Report Live Disruption' to trigger an automated re-route plan.</p>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Disruption logging overlay */}
      <AnimatePresence>
        {isNewReportOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNewReportOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            ></motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-xl bg-[#131326] border border-white/10 rounded-3xl p-6 sm:p-8 text-left z-10"
            >
              <button 
                onClick={() => setIsNewReportOpen(false)}
                className="absolute top-5 right-5 p-1 px-2 hover:bg-white/5 text-gray-400 hover:text-white rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-[#FF8E72] bg-clip-text text-transparent flex items-center gap-2">
                <ShieldAlert className="w-6 h-6 text-[#FF8E72]" />
                <span>Log Disruption Event</span>
              </h2>
              <p className="text-xs text-gray-400 mt-1 mb-5">
                Declare any live hazard or disruption. WanderWise will compile an action checklist, insurance invoice draft, medical lists, and alternate tracks.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1 font-semibold">Which Itinerary is Affected?</label>
                  <select 
                    value={selectedTripId}
                    onChange={(e) => setSelectedTripId(e.target.value)}
                    className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3.5 py-3 focus:outline-none focus:border-[#FF8E72] transition"
                  >
                    {trips.map(t => (
                      <option key={t.id} value={t.id}>{t.title} ({t.destination})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 font-semibold">Crisis Category</label>
                  <div className="grid grid-cols-2 gap-2">
                    {([
                      { id: 'flight_delayed', label: 'Flight Delayed', icon: Clock },
                      { id: 'flight_cancelled', label: 'Flight Cancelled', icon: PlaneTakeoff },
                      { id: 'missed_train', label: 'Missed Train', icon: Train },
                      { id: 'lost_luggage', label: 'Lost Luggage', icon: Luggage },
                      { id: 'bad_weather', label: 'Bad Weather', icon: CloudRain },
                      { id: 'lost_wallet', label: 'Lost Wallet', icon: Wallet },
                      { id: 'medical_emergency', label: 'Medical Crisis', icon: ActivitySquare },
                      { id: 'scam_suspected', label: 'Scam Suspected', icon: ShieldAlert }
                    ] as const).map(cat => {
                      const Icon = cat.icon;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`p-3 rounded-xl border flex items-center space-x-2 text-xs font-semibold text-left transition ${
                            selectedCategory === cat.id 
                              ? 'bg-[#FF8E72]/15 border-[#FF8E72] text-[#FF8E72]' 
                              : 'bg-[#1A1A2E] border-white/5 hover:border-white/10 text-gray-300'
                          }`}
                        >
                          <Icon className="w-4 h-4 text-gray-400" />
                          <span className="truncate">{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1 font-semibold">Provide Disruption Details *</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="e.g. My flight JL-001 has been delayed by 4 hours in SFO. Need to adapt Shibuya check-in, map out meal vouchers, and open insurance files."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3.5 py-3 focus:outline-none focus:border-[#FF8E72] transition placeholder-gray-600"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/5">
                  <button 
                    type="button" 
                    onClick={() => setIsNewReportOpen(false)}
                    className="px-4 py-2 rounded-lg text-xs font-bold text-gray-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button 
                    type="button" 
                    onClick={handleLaunchMitigation}
                    disabled={isCompilingAi}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#FF8E72] to-rose-500 text-white text-xs font-bold uppercase tracking-wider hover:opacity-90 transition flex items-center space-x-2 disabled:opacity-50"
                  >
                    {isCompilingAi ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Compiling Intelligence...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Activate AI Mitigation</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Claim Draft Letter Overlay Popup */}
      <AnimatePresence>
        {showClaimDraft && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <div 
              onClick={() => setShowClaimDraft(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            ></div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white text-slate-800 rounded-3xl p-6 sm:p-8 text-left z-10 max-h-[85vh] overflow-y-auto shadow-2xl font-serif border border-slate-300"
            >
              <button 
                onClick={() => setShowClaimDraft(null)}
                className="absolute top-5 right-5 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition font-sans text-xs font-bold"
              >
                Close Preview
              </button>

              <div className="space-y-6 pt-4 text-xs sm:text-sm leading-relaxed" id="claim-printed-content">
                <div className="font-sans text-[10px] text-slate-400 font-bold uppercase tracking-widest border-b pb-3">
                  WanderWise Legal & claims document auto-assembler
                </div>

                <div className="grid grid-cols-2 gap-4 font-sans text-xs text-slate-500">
                  <div>
                    <strong className="text-slate-800">Alexander Mercer</strong><br />
                    Mailing: SFO Transit Base<br />
                    alex.mercer@innovate.co
                  </div>
                  <div className="text-right">
                    <strong className="text-slate-800">WanderWise Claims Office</strong><br />
                    Reference: WW-ALLIANZ-{showClaimDraft.id.slice(-6).toUpperCase()}<br />
                    Date: {new Date(showClaimDraft.timestamp).toLocaleDateString()}
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 font-mono font-bold text-slate-900 bg-slate-50 p-3 rounded">
                  SUBJECT: DEMAND FOR PASSENGER DEVIATION RECOVERY COMPENSATION (ALLIANZ / US DOT CODE / EU261)
                </div>

                <p>To Whom It May Concern,</p>

                <p>
                  I am writing to formally log a travel loss recovery demand regarding my scheduled itinerary on <strong>{new Date(showClaimDraft.timestamp).toLocaleDateString()}</strong>.
                </p>

                <p className="italic bg-slate-50 p-4 border-l-4 border-slate-400 text-slate-700 font-sans">
                  "Description of event: {showClaimDraft.description}"
                </p>

                <p>
                  Pursuant to standard carriage agreements and active travel insurance policy <strong>AZ-94012-WW</strong>, please accept this digital certification of distress. My frequent flyer registration NH4819409 is actively linked to this record. 
                </p>

                <p>
                  I demand courier restitution coordinates directly to my verified check-in, accompanied by rapid validation of essential spend invoices under the travel insurance coverage policy clauses.
                </p>

                <p className="pt-6 font-sans">
                  Respectfully submitted,<br /><br />
                  <span className="font-serif italic font-semibold text-lg border-b pb-1 px-4 text-slate-900 font-bold">Alexander Mercer</span><br />
                  <span className="text-xs text-slate-500 mt-2 block">Verified Premium Cohort under WanderWise Backup Seal v1.2</span>
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200 flex justify-end font-sans">
                <button 
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
                >
                  Print Legal Certificate
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
