import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  Sparkles, 
  RefreshCw, 
  TrendingUp, 
  CornerDownRight, 
  Compass, 
  AlertCircle,
  Clock,
  HelpCircle,
  CheckCircle,
  Cpu
} from 'lucide-react';
import { ChatMessage } from '../types';

interface AiConciergeTabProps {
  chatHistory: ChatMessage[];
  onAddChatMessage: (msg: ChatMessage) => void;
}

export default function AiConciergeTab({ chatHistory, onAddChatMessage }: AiConciergeTabProps) {
  const [inputText, setInputText] = useState('');
  const [isQuerying, setIsQuerying] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const shortcutChips = [
    "My flight JL-001 is delayed. Advise Shibuya train rerouting.",
    "Draft a formal late check-in notification for Shibuya Tokyu Hotel.",
    "What are my EU261 compensation rights for a 4 hour cancellation delay?",
    "Generate a cold weather packing checklist for sudden blizzard in Reykjavík."
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isQuerying]);

  const handleSend = async (textToSend?: string) => {
    const rawText = textToSend || inputText;
    if (!rawText.trim()) return;

    if (!textToSend) setInputText('');

    // 1. Post User message to list
    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: rawText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    onAddChatMessage(userMsg);
    setIsQuerying(true);

    // 2. Fetch from Express Co-Pilot API
    try {
      const resp = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: rawText,
          systemInstruction: `You are WanderWise, an elite, pro-active Travel Co-Pilot. You excel at providing direct, realistic, legal, and operational advice for travelers in distress. Always prioritize airline policy laws (EU261, US DoT refunds), emergency insurance coverage, and smart route pivots. Provide high-quality formatted Markdown results.`
        })
      });
      const data = await resp.json();
      
      const assistantMsg: ChatMessage = {
        id: 'msg-ans-' + Date.now(),
        sender: 'assistant',
        text: data.text || "I was unable to secure a live connection to airline schedules. Please try again shortly.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOffline: data.offline
      };
      
      onAddChatMessage(assistantMsg);
    } catch (err) {
      console.error("Co-pilot chat fetch failed:", err);
      const errMsg: ChatMessage = {
        id: 'msg-err-' + Date.now(),
        sender: 'assistant',
        text: "I encountered an error querying the flight and weather networks. WanderWise continues to monitor offline safety protocols.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      onAddChatMessage(errMsg);
    } finally {
      setIsQuerying(false);
    }
  };

  return (
    <div className="space-y-6 text-left h-full flex flex-col justify-between" id="ai_concierge_panel">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <Cpu className="w-8 h-8 text-[#14B8A6]" />
          <span>Active Intelligence Co-Pilot</span>
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Draft priority rebooking scripts, legal compensation requests, and safety advisories instantly with our Gemini AI integration.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-start">
        
        {/* Chat Feed */}
        <div className="lg:col-span-8 bg-[#1A1A2E]/60 border border-white/10 rounded-3xl p-5 flex flex-col h-[520px] justify-between relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 p-6 pointer-events-none">
            <div className="w-32 h-32 bg-[#14B8A6]/5 blur-3xl rounded-full"></div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4 scrollbar-thin">
            {chatHistory.map((msg) => (
              <div 
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto text-right items-end' : 'mr-auto text-left items-start'
                }`}
              >
                <div className="text-[10px] text-gray-500 font-mono mb-1 px-1">
                  {msg.sender === 'user' ? ' Alexander Mercer' : ' WanderWise Co-Pilot'} • {msg.timestamp}
                </div>

                <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                  msg.sender === 'user' 
                    ? 'bg-gradient-to-r from-teal-900/30 to-slate-900/40 border-[#14B8A6]/45 text-white' 
                    : 'bg-[#18182C] border-white/5 text-gray-200'
                }`}>
                  {msg.isOffline && (
                    <div className="mb-2 pb-2 border-b border-white/5 flex items-center gap-1.5 text-[10px] text-amber-500 font-bold font-mono">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                      <span>OFFLINE SIMULATOR ACTIVE</span>
                    </div>
                  )}
                  <div className="prose prose-invert max-w-none whitespace-pre-line text-xs sm:text-sm">
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}

            {isQuerying && (
              <div className="mr-auto text-left items-start max-w-[85%] flex flex-col">
                <div className="text-[10px] text-gray-500 font-mono mb-1 px-1">
                  WanderWise checking routes & active alerts...
                </div>
                <div className="bg-[#18182C] border border-white/5 p-4 rounded-2xl flex items-center space-x-3">
                  <RefreshCw className="w-4 h-4 text-[#14B8A6] animate-spin" />
                  <span className="text-xs text-gray-400">Consulting aviation database registers...</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Chat text box input */}
          <div className="flex gap-2 pt-3 border-t border-white/5">
            <input 
              type="text"
              placeholder="Ask WanderWise anything (e.g. 'draft me a compensation letter for delayed flight JL-001')..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-[#10101e] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#14B8A6] transition"
            />
            <button 
              onClick={() => handleSend()}
              className="p-3 bg-[#14B8A6] hover:bg-[#14B8A6]/90 active:scale-95 text-[#1A1A2E] rounded-xl transition shadow-lg shadow-[#14B8A6]/20"
            >
              <Send className="w-4.5 h-4.5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Suggestion Chips Panel */}
        <div className="lg:col-span-4 space-y-4 text-left">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">
            EXPERT SHORTCUT PATTERNS
          </h2>
          
          <div className="bg-gradient-to-tr from-[#1B1B32] to-[#121226] border border-white/10 rounded-3xl p-5 space-y-4">
            <div className="text-xs text-gray-400 leading-relaxed">
              Disruptions happen. Click any pattern catalyst to prompt WanderWise's compensation & rebook drafting algorithms immediately:
            </div>

            <div className="space-y-2.5">
              {shortcutChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(chip)}
                  className="w-full text-left p-3.5 rounded-xl bg-white/5 border border-white/5 hover:border-[#14B8A6]/40 hover:bg-white/10 transition text-xs text-gray-300 leading-relaxed font-semibold block group"
                >
                  <span className="group-hover:text-white transition">{chip}</span>
                </button>
              ))}
            </div>
            
            <div className="text-[10px] leading-relaxed text-gray-500 border-t border-white/5 pt-3">
              ✈️ WanderWise leverages real-time airline protocols (EU261 mandates) to craft authoritative communication drafts.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
