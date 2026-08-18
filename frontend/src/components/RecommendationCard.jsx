import React, { useState } from 'react';
import { Sparkles, Play, ShieldCheck, AlertTriangle, ArrowRight, Lightbulb, CheckCircle2 } from 'lucide-react';
import ConfidenceBadge from './ConfidenceBadge';
import DifficultyBadge from './DifficultyBadge';
import LearningBridge from './LearningBridge';
import ReelPlayerModal from './ReelPlayerModal';

export default function RecommendationCard({ recommendation, onWatch }) {
  const [isPlayingModal, setIsPlayingModal] = useState(false);

  if (!recommendation) return null;

  const rec = recommendation.recommendedTechReel || {};
  const hype = recommendation.hypeCheck || { isHype: false, reason: "Verified high educational value." };
  const score = rec.score || recommendation.score || 92;

  const handleWatchClick = () => {
    setIsPlayingModal(true);
    if (onWatch) onWatch(rec);
  };

  return (
    <>
      <div className="bg-darkCard border border-purple-500/40 rounded-2xl p-6 shadow-glow space-y-6 relative overflow-hidden">
        {/* Glow highlight */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-darkBorder">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-secondary flex items-center gap-1.5 mb-1">
              <Sparkles className="w-4 h-4 animate-spin text-purple-400" />
              YOUR NEXT TECH REEL RECOMMENDATION
            </span>
            <h2 className="text-2xl font-black text-darkText">
              {rec.title || "5 DSA Patterns Every Software Engineer Should Know"}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-mutedText font-semibold">Recommendation Score</div>
              <div className="text-2xl font-black text-emerald-400">{score}%</div>
            </div>
            <DifficultyBadge level={rec.difficulty || "Intermediate"} />
          </div>
        </div>

        {/* Visual Reasoning Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left Column: Input Signals */}
          <div className="bg-darkBg/70 border border-darkBorder rounded-xl p-4 space-y-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-mutedText">Current Reel Reference</span>
              <div className="text-sm font-bold text-gray-200 mt-0.5">
                {recommendation.currentReel?.title || "MacBook vs Windows Laptop for Developers"}
              </div>
              <div className="text-xs text-cyan-400 font-medium">{recommendation.currentReel?.topic || "Developer Technology"}</div>
            </div>

            <div className="pt-2 border-t border-darkBorder">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-mutedText">Interest Detected</span>
                <ConfidenceBadge level={recommendation.interestDetected?.confidence || "High"} />
              </div>
              <div className="text-base font-extrabold text-purple-300 mt-1">
                {recommendation.interestDetected?.primary || "Software Engineering"}
              </div>
            </div>

            <div className="pt-2 border-t border-darkBorder">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-mutedText">Why (Behavioral Signals)</span>
              <ul className="mt-1 space-y-1">
                {recommendation.evidence?.map((ev, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{ev}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Recommendation Explanation */}
          <div className="bg-darkBg/70 border border-darkBorder rounded-xl p-4 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-mutedText">Recommended Tech Reel</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  {rec.category || "DSA"}
                </span>
              </div>
              <div className="text-sm font-bold text-white leading-snug">{rec.title}</div>
              <p className="text-xs text-mutedText mt-1">{rec.description}</p>
            </div>

            <div className="pt-2 border-t border-darkBorder">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-mutedText flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                Why This Recommendation (Bridge Connection)
              </span>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                {recommendation.whyThisRecommendation}
              </p>
            </div>

            {/* Watch Button */}
            <button
              onClick={handleWatchClick}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs rounded-xl shadow-glow transition-all flex items-center justify-center gap-2 mt-2"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Watch Recommendation Video</span>
            </button>
          </div>
        </div>

        {/* Learning Bridge Diagram */}
        <LearningBridge bridgeText={recommendation.learningBridge} />

        {/* Hype Check Banner */}
        <div className={`p-4 rounded-xl border flex items-start gap-3 ${
          hype.isHype 
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' 
            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
        }`}>
          {hype.isHype ? (
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          ) : (
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <div className="text-xs">
            <div className="font-bold flex items-center gap-2 uppercase tracking-wider">
              Hype Check Result: {hype.isHype ? 'Hype Detected (Penalty Applied)' : 'Passed (Verified High Educational Value)'}
            </div>
            <div className="text-mutedText mt-0.5">{hype.reason}</div>
          </div>
        </div>
      </div>

      {/* Embedded Video Modal */}
      {isPlayingModal && (
        <ReelPlayerModal
          reel={rec}
          onClose={() => setIsPlayingModal(false)}
        />
      )}
    </>
  );
}
