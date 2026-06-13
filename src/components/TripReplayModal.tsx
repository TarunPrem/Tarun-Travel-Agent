import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Compass, 
  Shield, 
  Sparkles, 
  Award, 
  User, 
  Calendar, 
  MapPin, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Music, 
  Camera, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  BookOpen, 
  Heart,
  Plus,
  Tv,
  Globe
} from 'lucide-react';
import { Trip } from '../types';
import { TravelStory } from '../utils/storyGenerator';

interface TripReplayModalProps {
  story: TravelStory;
  isOpen: boolean;
  onClose: () => void;
}

const SLIDE_DURATION_MS = 6500; // 6.5 seconds per slide for a relaxed immersive read

export default function TripReplayModal({ story, isOpen, onClose }: TripReplayModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const totalSlides = 7;
  const progressIntervalRef = useRef<any>(null);
  const startTimeRef = useRef<number>(Date.now());
  const pausedProgressRef = useRef<number>(0);

  // Soundwave mock bars state
  const [beatBars, setBeatBars] = useState<number[]>([12, 28, 45, 18, 32]);

  // Keep randomizing beat bars to represent live audio playing if sound is enabled and playing
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setBeatBars(prev => prev.map(() => Math.floor(Math.random() * 32) + 6));
    }, 150);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Handle progress ticking for story slides
  useEffect(() => {
    if (!isOpen) return;

    if (isPlaying) {
      const stepTime = 50; // Update every 50ms for smooth transitions
      const totalSteps = SLIDE_DURATION_MS / stepTime;
      const progressIncrement = 100 / totalSteps;

      progressIntervalRef.current = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            // Move to next slide
            setActiveSlide(current => {
              if (current < totalSlides - 1) {
                setProgress(0);
                return current + 1;
              } else {
                // Loop or finish
                setIsPlaying(false);
                return current;
              }
            });
            return 0;
          }
          return prev + progressIncrement;
        });
      }, stepTime);
    } else {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    }

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying, isOpen, activeSlide]);

  // Reset states when closed or opened with a new story
  useEffect(() => {
    if (isOpen) {
      setActiveSlide(0);
      setProgress(0);
      setIsPlaying(true);
    }
  }, [isOpen, story.tripId]);

  if (!isOpen) return null;

  const handleNext = () => {
    setProgress(0);
    if (activeSlide < totalSlides - 1) {
      setActiveSlide(activeSlide + 1);
    } else {
      setActiveSlide(0); // wrap around
    }
    setIsPlaying(true);
  };

  const handleBack = () => {
    setProgress(0);
    if (activeSlide > 0) {
      setActiveSlide(activeSlide - 1);
    } else {
      setActiveSlide(totalSlides - 1); // wrap to last
    }
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  // Determine theme styling classes based on theme
  const getThemeClasses = () => {
    switch (story.vibeTheme) {
      case 'tokyo-cyber':
        return {
          cardBg: 'bg-gradient-to-b from-[#0B0B1E] via-[#0E0B25] to-[#120B2F]',
          borderColor: 'border-[#14B8A6]/30',
          accentColor: '#14B8A6',
          secondaryAccent: '#FF007F', // Neon Cyber Pink
          gradientText: 'from-[#14B8A6] via-cyan-400 to-[#FF007F]',
          accentGlow: 'shadow-[0_0_20px_rgba(20,184,166,0.35)]',
          badgeClass: 'bg-[#14B8A6]/10 text-[#14B8A6] border-[#14B8A6]/30',
          outroSub: 'text-[#FF007F]'
        };
      case 'london-royal':
        return {
          cardBg: 'bg-gradient-to-b from-[#0E1726] via-[#101F35] to-[#0A1220]',
          borderColor: 'border-amber-400/20',
          accentColor: '#D97706', // Royal Amber
          secondaryAccent: '#5B21B6', // Velvet Purple
          gradientText: 'from-amber-400 via-yellow-200 to-amber-600',
          accentGlow: 'shadow-[0_0_20px_rgba(217,119,6,0.25)]',
          badgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          outroSub: 'text-[#D97706]'
        };
      case 'spain-sunset':
        return {
          cardBg: 'bg-gradient-to-b from-[#1C0D12] via-[#2A1118] to-[#1C0D12]',
          borderColor: 'border-[#FF8E72]/30',
          accentColor: '#FF8E72', // Sunset coral
          secondaryAccent: '#DB2777', // Rose red
          gradientText: 'from-[#FF8E72] via-orange-400 to-pink-500',
          accentGlow: 'shadow-[0_0_20px_rgba(255,142,114,0.3)]',
          badgeClass: 'bg-orange-500/10 text-[#FF8E72] border-orange-500/20',
          outroSub: 'text-[#FF8E72]'
        };
      default:
        return {
          cardBg: 'bg-gradient-to-b from-[#0F0F1E] via-[#13112E] to-[#0A0714]',
          borderColor: 'border-purple-500/30',
          accentColor: '#A855F7', // Cosmic Purple
          secondaryAccent: '#06B6D4', // Stardust Cyan
          gradientText: 'from-purple-400 via-fuchsia-400 to-cyan-400',
          accentGlow: 'shadow-[0_0_15px_rgba(168,85,247,0.3)]',
          badgeClass: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
          outroSub: 'text-purple-400'
        };
    }
  };

  const theme = getThemeClasses();

  // Highlight icons resolver
  const getTraitIcon = (iconType: string) => {
    switch (iconType) {
      case 'shield':
        return <Shield className="w-6 h-6 text-emerald-400" />;
      case 'compass':
        return <Compass className="w-6 h-6 text-blue-400" />;
      case 'utensils':
        return <Award className="w-6 h-6 text-orange-400" />;
      case 'award':
        return <Award className="w-6 h-6 text-amber-400" />;
      case 'sparkles':
        return <Sparkles className="w-6 h-6 text-pink-400" />;
      default:
        return <User className="w-6 h-6 text-purple-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 select-none">
      {/* Immersive blur black backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#070712]/95 backdrop-blur-xl z-10"
      ></motion.div>

      {/* Main Spotify Wrapped Container Frame */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className={`relative w-full max-w-md h-[640px] md:h-[680px] rounded-[36px] ${theme.cardBg} border ${theme.borderColor} overflow-hidden shadow-2xl flex flex-col justify-between p-5 md:p-6 z-20`}
      >
        {/* Animated background cosmic particles / lines for cyber feeling */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.015)_0,transparent_100%)]"></div>
          <div className="absolute top-[20%] left-[10%] w-32 h-32 bg-white/2 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-[25%] right-[-10%] w-48 h-48 bg-white/1.5 rounded-full blur-2xl"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        {/* TOP: INSTAGRAM-STYLE MULTIPLE PROGRESS SLOTS */}
        <div className="relative z-30 flex gap-1.5 w-full pt-1">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <div key={idx} className="flex-1 h-[3px] bg-white/15 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full transition-all duration-75"
                style={{
                  width: idx === activeSlide 
                    ? `${progress}%` 
                    : idx < activeSlide 
                      ? '100%' 
                      : '0%'
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* HEADER BAR INTERFACE (Title & Close button) */}
        <div className="relative z-30 flex justify-between items-center mt-3">
          <div className="flex items-center space-x-2">
            <span className={`text-[9px] font-mono font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full ${theme.badgeClass}`}>
              ✦ Odyssey Replay
            </span>
            <span className="text-[10px] text-gray-500 font-mono tracking-tighter">
              {story.startDate.split(',')[1]?.trim() || "2026"}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Play / Pause toggle */}
            <button 
              onClick={togglePlayPause}
              className="p-1.5 hover:bg-white/5 rounded-full text-gray-400 hover:text-white transition-all"
              title={isPlaying ? "Pause autoplay" : "Play autoplay"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            {/* Close button */}
            <button 
              onClick={onClose}
              className="p-1.5 bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all"
              title="Close story replay"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* MIDDLE: MAIN DYNAMIC CAROUSEL SLIDE STAGE */}
        <div className="relative flex-1 flex flex-col justify-center items-center py-6 mt-2 overflow-hidden z-30 text-left w-full">
          <AnimatePresence mode="wait">
            {activeSlide === 0 && (
              <motion.div 
                key="slide0"
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.05, y: -15 }}
                transition={{ duration: 0.4 }}
                className="w-full text-center space-y-7 flex flex-col justify-center items-center h-full px-2"
              >
                {/* Glowing Core Orbit Globe Decoration */}
                <div className="relative select-none pointer-events-none">
                  <div className={`w-32 h-32 rounded-full bg-gradient-to-tr from-cyan-500/10 via-purple-500/5 to-pink-500/10 flex items-center justify-center border border-white/5 ${theme.accentGlow}`}>
                    <Globe className="w-14 h-14 text-white/80 animate-pulse" />
                  </div>
                  {/* Small concentric revolving ring indicators */}
                  <div className="absolute inset-0 border border-[#14B8A6]/20 rounded-full scale-110 border-dashed animate-spin" style={{ animationDuration: '30s' }}></div>
                  <div className="absolute inset-0 border border-[#FF8E72]/10 rounded-full scale-125 border-double animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
                </div>

                <div className="space-y-3 max-w-sm">
                  <span className="text-[10px] font-mono text-[#FF8E72] uppercase tracking-widest font-bold">YOUR ODYSSEY UNPACKED</span>
                  <h1 className="text-3xl font-black tracking-tight leading-none text-white">
                    Let's replay your adventure in <br />
                    <span className={`bg-gradient-to-r ${theme.gradientText} bg-clip-text text-transparent font-black block mt-2 text-4xl`}>
                      {story.destination.split(',')[0]}
                    </span>
                  </h1>
                </div>

                <div className="p-3 bg-white/[0.03] border border-white/5 rounded-2xl max-w-xs space-y-1">
                  <p className="text-xs text-gray-400 italic">"{story.title}"</p>
                  <p className="text-[10px] font-mono text-gray-500">{story.startDate} to {story.endDate}</p>
                </div>
              </motion.div>
            )}

            {activeSlide === 1 && (
              <motion.div 
                key="slide1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex flex-col justify-between pt-2 px-1 text-left"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-amber-400 font-extrabold uppercase tracking-widest">CHAPTER 01 / THE SEQUENCE</span>
                  <h2 className="text-2xl font-black text-white tracking-tight">Your Expedition Timeline</h2>
                  <p className="text-[11px] text-gray-400 mt-1">Every major node recorded by your WanderWise Watchdog co-pilot.</p>
                </div>

                {/* Timeline Grid nodes list */}
                <div className="flex-1 flex flex-col justify-center space-y-3.5 my-3 relative pl-4 border-l border-white/10 ml-2">
                  {story.timeline.slice(0, 4).map((node, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className="relative"
                    >
                      {/* Timeline dot */}
                      <span className="absolute left-[-21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#14B8A6] border-2 border-[#0B0B1E]"></span>
                      
                      <div className="leading-tight">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-[9px] uppercase text-gray-500 font-extrabold">{node.date}</span>
                          <span className="text-[10px] bg-white/5 px-1.5 rounded text-gray-400 font-mono scale-90">{node.icon}</span>
                        </div>
                        <h4 className="text-xs font-bold text-gray-100 mt-0.5">{node.title}</h4>
                        <p className="text-[11px] text-gray-400 mt-0.5 font-normal leading-relaxed">{node.subtitle}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {story.timeline.length > 4 && (
                  <span className="text-[10.5px] text-[#14B8A6] italic block font-mono pl-6 mt-1">
                    ✦ +{story.timeline.length - 4} more milestone checkpoints logged
                  </span>
                )}
              </motion.div>
            )}

            {activeSlide === 2 && (
              <motion.div 
                key="slide2"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex flex-col justify-between pt-2 px-1 text-left"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-cyan-400 font-extrabold uppercase tracking-widest">CHAPTER 02 / THE DESTINATION</span>
                  <h2 className="text-2xl font-black text-white tracking-tight">Favorite Place & Moment</h2>
                </div>

                {/* Favorite Place Premium Bento Card */}
                <div className="flex-1 flex flex-col justify-center gap-4 py-2 mt-2">
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-2 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 text-white/5 font-mono text-4xl font-extrabold select-none">BEST</div>
                    <div className="flex items-center space-x-2 text-xs font-bold text-[#14B8A6]">
                      <MapPin className="w-4 h-4 text-[#14B8A6]" />
                      <span>THE PRIMARY SANCTUARY</span>
                    </div>
                    <h3 className="text-lg font-black text-white">{story.favoritePlace}</h3>
                    <p className="text-xs text-gray-400 leading-normal">
                      This localized space emerged as your central spatial anchor—providing optimum visual perspective and highest satisfaction ratings.
                    </p>
                  </div>

                  {/* Best Memory Bento Card */}
                  <div className="p-5 rounded-2xl bg-gradient-to-tr from-purple-900/10 to-rose-900/10 border border-white/5 space-y-2 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 text-white/5 font-mono text-4xl font-extrabold select-none">VIBE</div>
                    <div className="flex items-center space-x-2 text-xs font-bold text-[#FF8E72]">
                      <Heart className="w-4 h-4 text-[#FF8E72] animate-pulse" />
                      <span>THE TIMELESS MEMORY</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-white leading-tight italic">"{story.bestMemory}"</h3>
                    <p className="text-[11px] text-gray-400 leading-relaxed font-normal">
                      A transcendent checkpoint saved deep in your WanderWise digital records. Locked permanently inside memory bank protocols.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeSlide === 3 && (
              <motion.div 
                key="slide3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex flex-col justify-between pt-2 px-1 text-left"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-purple-400 font-extrabold uppercase tracking-widest">CHAPTER 03 / THE ACHIEVEMENTS</span>
                  <h2 className="text-2xl font-black text-white tracking-tight">Your Expedition Highlights</h2>
                  <p className="text-[11px] text-gray-400 mt-1">Outstanding milestones accomplished throughout the journey.</p>
                </div>

                {/* Highlights List blocks rendering */}
                <div className="flex-1 flex flex-col justify-center space-y-4 my-2">
                  {story.highlights.map((hl, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className="p-4 bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl flex items-center space-x-4 transition"
                    >
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#14B8A6]/20 to-[#FF8E72]/10 flex items-center justify-center shrink-0 border border-white/5">
                        <Sparkles className="w-5 h-5 text-[#14B8A6]" />
                      </div>
                      <div className="text-xs font-bold text-gray-200 leading-tight">
                        {hl}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeSlide === 4 && (
              <motion.div 
                key="slide4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex flex-col justify-between pt-2 px-1 text-left"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#FF8E72] font-extrabold uppercase tracking-widest">CHAPTER 04 / FISCAL INTELLIGENCE</span>
                  <h2 className="text-2xl font-black text-white tracking-tight">Expenditure Blueprint</h2>
                </div>

                <div className="flex-1 flex flex-col justify-center space-y-5 my-2">
                  {/* Huge total display */}
                  <div className="text-center p-5 rounded-3xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">TOTAL ODYSSEY OUTLAY</span>
                    <h3 className={`text-4xl font-extrabold tracking-tight bg-gradient-to-r ${theme.gradientText} bg-clip-text text-transparent font-mono`}>
                      ${story.moneySpent.total.toLocaleString()} USD
                    </h3>
                  </div>

                  {/* Split display */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                      <span className="text-[9px] text-gray-500 font-mono block">PRIMARY TRANSIT</span>
                      <span className="text-sm font-extrabold font-mono text-gray-200">${story.moneySpent.flights}</span>
                    </div>

                    <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                      <span className="text-[9px] text-gray-500 font-mono block">LODGES & SUITES</span>
                      <span className="text-sm font-extrabold font-mono text-gray-200">${story.moneySpent.lodging}</span>
                    </div>

                    <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                      <span className="text-[9px] text-gray-500 font-mono block">MISC / CLAIMS ACTIVE</span>
                      <span className="text-sm font-extrabold font-mono text-gray-200">${story.moneySpent.misc}</span>
                    </div>

                    <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-400/15">
                      <span className="text-[9px] text-emerald-400 font-mono block font-bold">FISCAL EFFICIENCY</span>
                      <span className="text-sm font-extrabold font-mono text-emerald-300">{story.moneySpent.efficiencyScore}%</span>
                    </div>
                  </div>

                  {/* Rating box */}
                  <div className="p-3.5 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-emerald-400 bg-emerald-400/10 p-1 rounded border border-emerald-400/20 shrink-0" />
                    <p className="text-[10.5px] text-gray-400 leading-normal leading-relaxed">
                      You are ranked in the <strong className="text-white">High Efficiency</strong> expenditure league for keeping unplanned chaos costs controlled via insurance protocols.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeSlide === 5 && (
              <motion.div 
                key="slide5"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex flex-col justify-between pt-2 px-1 text-left"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#14B8A6] font-extrabold uppercase tracking-widest">CHAPTER 05 / PERSONAL PROGRESS</span>
                  <h2 className="text-2xl font-black text-white tracking-tight">Your Personality Growth</h2>
                  <p className="text-[11px] text-gray-400 mt-1">This expedition shifted your dynamic character vectors.</p>
                </div>

                {/* Progress traits metrics progress bars */}
                <div className="flex-1 flex flex-col justify-center space-y-4 my-2">
                  {story.personalityGrowth.map((growth, i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-gray-200">
                        <div className="flex items-center space-x-2">
                          {getTraitIcon(growth.iconType)}
                          <span>{growth.trait}</span>
                        </div>
                        <span className="font-mono text-[#14B8A6]">+{growth.increaseValue}% Shift</span>
                      </div>
                      
                      {/* Gauge bar with animated active load */}
                      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${growth.increaseValue * 2}%` }} // multiplier to stretch UI cleanly
                          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-[#14B8A6] to-cyan-400 rounded-full"
                        ></motion.div>
                      </div>

                      <p className="text-[10px] text-gray-400 italic pl-8 mt-0.5 leading-snug">
                        "{growth.reason}"
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeSlide === 6 && (
              <motion.div 
                key="slide6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex flex-col justify-between pt-2 px-1 text-center"
              >
                <div className="space-y-1 text-left">
                  <span className="text-[10px] font-mono text-pink-400 font-extrabold uppercase tracking-widest">OUTRO / THE PERSISTED MEMORIES</span>
                  <h2 className="text-2xl font-black text-white tracking-tight">Polaroid Archive</h2>
                </div>

                {/* Grid of Polaroid Photo placeholders */}
                <div className="grid grid-cols-2 gap-3 my-4">
                  {story.photos.slice(0, 4).map((ph, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.12 }}
                      className="bg-white p-2 rounded-xl shadow-xl border border-white/5 transform hover:scale-[1.03] transition-all cursor-pointer flex flex-col justify-between h-28"
                    >
                      {/* Placeholder box using matching color gradient */}
                      <div className={`w-full flex-1 rounded-lg bg-gradient-to-tr ${ph.gradient} flex items-center justify-center relative overflow-hidden`}>
                        <Camera className="w-5 h-5 text-white/50" />
                        <div className="absolute inset-0 bg-black/5 hover:bg-transparent transition-colors"></div>
                      </div>
                      
                      {/* Polaroid caption */}
                      <span className="font-mono text-[8px] text-gray-600 mt-2 text-center block truncate font-bold leading-none">
                        📍 {ph.caption}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Ending Quote with superb styling */}
                <div className="space-y-3 pt-3 border-t border-white/5 max-w-sm mx-auto">
                  <p className="text-xs font-medium text-gray-300 italic px-2 leading-relaxed">
                    "{story.concludingQuote}"
                  </p>
                  
                  {/* Share status wrapped card button */}
                  <div className="flex gap-2.5 justify-center">
                    <button 
                      onClick={() => {
                        alert("🎉 Wrapped story shared to active User Profile feed with custom co-pilot badges!");
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-emerald-400 to-[#14B8A6] text-[#1A1A2E] text-xs font-black rounded-xl hover:brightness-110 active:scale-95 transition"
                    >
                      Share Story Blueprint
                    </button>
                    <button 
                      onClick={() => {
                        setActiveSlide(0);
                        setProgress(0);
                        setIsPlaying(true);
                      }}
                      className="px-4 py-2 bg-white/5 border border-white/10 text-white text-xs font-bold rounded-xl hover:bg-white/10 active:scale-95 transition"
                    >
                      Replay slides
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* BOTTOM PANEL CONTROLS (Tapping anchors, Audio visual beats & progress indicators) */}
        <div className="relative z-30 pt-2 border-t border-white/5 flex justify-between items-center">
          <div className="flex items-center space-x-1">
            {/* Previous button */}
            <button 
              onClick={handleBack}
              className="p-2 border border-white/5 hover:border-white/10 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-all scale-95"
              id="btn_replay_prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-[10px] font-mono text-gray-500">
              Slide {activeSlide + 1} / {totalSlides}
            </span>
            {/* Next button */}
            <button 
              onClick={handleNext}
              className="p-2 border border-white/5 hover:border-white/10 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-all scale-95"
              id="btn_replay_next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Sound equalizer beat indicator widget */}
          <div className="flex items-center space-x-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-full select-none cursor-pointer hover:bg-white/10 transition-all">
            <Music className="w-3.5 h-3.5 text-emerald-400" />
            {/* Animating bars */}
            <div className="flex items-end gap-0.5 h-4 w-10">
              {beatBars.map((height, i) => (
                <div 
                  key={i} 
                  className="bg-emerald-400 rounded-full w-1 transition-all duration-150"
                  style={{ height: isPlaying ? `${height}px` : '3px' }}
                ></div>
              ))}
            </div>
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">SURF BEAT</span>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
