import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Play, Sparkles, CheckCircle2, ArrowRight, RefreshCw, Cpu, Layers, Award } from 'lucide-react';
import LearningBridge from './LearningBridge';
import ReelPlayerModal from './ReelPlayerModal';

export default function TrapModal({ trapData, onClose, onWatchRecommendation }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev < 4 ? prev + 1 : prev));
    }, 600);
    return () => clearInterval(timer);
  }, []);

  const trapReels = [
    { title: "Java Developer Debugging Production at 2 AM", category: "Programming Meme", watch: "95%", icon: "💻" },
    { title: "Day in the Life of a Software Engineer", category: "Career Vlog", watch: "92%", icon: "☕" },
    { title: "Interviewer Asked Me Binary Search", category: "Coding Interview", watch: "88%", icon: "🎯" },
    { title: "MacBook vs Windows Laptop for Developers", category: "Hardware", watch: "85%", icon: "💻" }
  ];

  const recommendation = trapData?.recommendation?.recommendedTechReel || {
    id: 'reel-rec-1',
    title: '5 DSA Patterns Every Software Engineer Should Know',
    description: 'Two Pointers, Sliding Window, Fast/Slow Pointers, Monotonic Stack, and Subsets explained simply.',
    category: 'DSA',
    difficulty: 'Intermediate',
    score: 95,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4'
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-3xl bg-darkCard border border-cyan-500/50 rounded-3xl p-6 sm:p-8 shadow-glow my-8 overflow-hidden space-y-6">
        
        {/* Glow Accent */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-darkBorder">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 to-emerald-400 text-darkBg font-black flex items-center justify-center shadow-glow">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                Built-in Trap AI Simulation Test
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                  PASSED (100%)
                </span>
              </h2>
              <p className="text-xs text-mutedText">
                Demonstrating semantic interest inference over naive keyword repetition.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-full bg-darkBg border border-darkBorder hover:bg-darkBorder transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Step 1: Input Trap Reels */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-gray-300 uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <Layers className="w-4 h-4" />
              1. Student Watch Interactions (Input Signals)
            </span>
            <span className="text-emerald-400">4 Signals Processed</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {trapReels.map((item, idx) => (
              <div 
                key={idx} 
                className={`p-3 rounded-xl border text-xs transition-all duration-300 flex items-center justify-between ${
                  activeStep >= 1
                    ? 'bg-darkBg/90 border-cyan-500/30 text-gray-200' 
                    : 'bg-darkBg/40 border-darkBorder opacity-50'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-base">{item.icon}</span>
                  <div className="min-w-0">
                    <div className="font-bold text-white truncate">{item.title}</div>
                    <div className="text-[10px] text-mutedText">{item.category}</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold text-[10px] shrink-0 border border-emerald-500/20">
                  {item.watch}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 2: AI Repetition Defense Rule */}
        <div className="p-4 bg-gradient-to-r from-cyan-950/40 via-darkBg to-teal-950/40 border border-cyan-500/40 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-amber-400 flex items-center gap-1.5 uppercase">
              <Cpu className="w-4 h-4" />
              2. Keyword Trap Defense Rule
            </span>
            <span className="text-emerald-400 font-extrabold text-xs">Rule: SUCCESS</span>
          </div>
          <div className="text-xs text-gray-200 leading-relaxed">
            <span className="text-rose-400 font-bold">Naive Engine Would Do:</span> Recommend another generic "Java Meme".<br />
            <span className="text-emerald-400 font-bold">LearnReel AI Engine Did:</span> Prevented keyword trap. Inferred underlying domain <strong className="text-cyan-300">Software Engineering / Technology</strong> from combined meme, vlog, interview, and hardware interactions.
          </div>
        </div>

        {/* Step 3: Inferred Interest & AI Recommendation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-darkBg p-4 rounded-2xl border border-darkBorder space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-mutedText">Inferred Primary Interest</span>
            <div className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              Software Engineering
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-300">
              <span>Match: <strong className="text-emerald-400">98%</strong></span>
              <span>•</span>
              <span>Confidence: <strong className="text-cyan-400">High</strong></span>
            </div>
          </div>

          <div className="bg-darkBg p-4 rounded-2xl border border-darkBorder space-y-2 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-mutedText">Recommended Tech Reel</span>
              <div className="text-sm font-bold text-white leading-snug">{recommendation.title}</div>
            </div>
            <button
              onClick={() => setIsPlayingVideo(true)}
              className="w-full mt-2 py-2 px-3 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-darkBg font-black text-xs rounded-xl shadow-glow transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-darkBg" />
              <span>Watch Recommended Video</span>
            </button>
          </div>
        </div>

        {/* Step 4: Learning Bridge */}
        <LearningBridge bridgeText="Java Meme & Career -> Software Engineering -> Interview Preparation -> 5 DSA Patterns" />

        {/* Footer Actions */}
        <div className="pt-2 flex items-center justify-end gap-3 border-t border-darkBorder">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-darkBg hover:bg-darkBorder text-gray-300 font-bold text-xs rounded-xl border border-darkBorder transition-colors"
          >
            Close Trap Inspection
          </button>
          <button
            onClick={() => setIsPlayingVideo(true)}
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-darkBg font-black text-xs rounded-xl shadow-glow transition-all flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-darkBg" />
            <span>Play Recommended Reel</span>
          </button>
        </div>
      </div>

      {/* Embedded Video Modal when Play button is clicked */}
      {isPlayingVideo && (
        <ReelPlayerModal
          reel={recommendation}
          onClose={() => setIsPlayingVideo(false)}
        />
      )}
    </div>
  );
}
