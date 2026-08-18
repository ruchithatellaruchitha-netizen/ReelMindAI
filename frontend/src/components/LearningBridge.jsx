import React from 'react';
import { ArrowRight, Sparkles, Compass, Lightbulb, BookOpen } from 'lucide-react';

export default function LearningBridge({ bridgeText }) {
  // If bridge text is a string with "->" dividers, split it into step nodes
  const steps = bridgeText
    ? bridgeText.split('->').map(s => s.trim())
    : [
        'Java Meme',
        'Software Engineering',
        'Interview Preparation',
        '5 DSA Patterns'
      ];

  const icons = [Compass, Lightbulb, Sparkles, BookOpen];

  return (
    <div className="bg-darkCard/80 border border-purple-500/20 rounded-xl p-5 shadow-lg backdrop-blur-md">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-secondary animate-pulse" />
        <h3 className="text-sm font-semibold tracking-wider text-mutedText uppercase">
          Interest → Learning Bridge
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
        {steps.map((step, idx) => {
          const IconComp = icons[idx % icons.length];
          const isLast = idx === steps.length - 1;
          return (
            <div key={idx} className="relative flex flex-col items-center text-center">
              <div className={`w-full p-3.5 rounded-lg border transition-all duration-300 ${
                isLast 
                  ? 'bg-purple-900/30 border-purple-500/50 text-purple-200 shadow-glow' 
                  : 'bg-darkBg/60 border-darkBorder text-gray-300 hover:border-cyan-500/40'
              }`}>
                <div className="flex items-center justify-center gap-2 mb-1.5">
                  <IconComp className={`w-4 h-4 ${isLast ? 'text-secondary' : 'text-purple-400'}`} />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-mutedText">
                    Step 0{idx + 1}
                  </span>
                </div>
                <p className="text-xs font-semibold leading-snug line-clamp-2">
                  {step}
                </p>
              </div>

              {!isLast && (
                <div className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 bg-darkBg text-secondary p-1 rounded-full border border-secondary/30">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
