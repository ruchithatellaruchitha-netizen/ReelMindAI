import React, { useState, useEffect } from 'react';
import { Cpu, Sparkles, CheckCircle2 } from 'lucide-react';

const LOADING_STEPS = [
  "Analyzing your Reel history...",
  "Understanding your content...",
  "Finding hidden interests...",
  "Building your interest profile...",
  "Finding useful technology content...",
  "Checking recommendation quality...",
  "Creating your personalized recommendation..."
];

export default function LoadingState({ message = "AI Reasoning Engine Running..." }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep(prev => (prev < LOADING_STEPS.length - 1 ? prev + 1 : prev));
    }, 800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-darkCard/90 border border-purple-500/30 rounded-2xl shadow-glow text-center max-w-lg mx-auto my-8">
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-full border-4 border-purple-500/20 border-t-purple-500 border-r-cyan-400 animate-spin flex items-center justify-center" />
        <Cpu className="w-8 h-8 text-secondary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
      </div>

      <h3 className="text-lg font-bold text-darkText mb-1 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-purple-400 animate-spin" />
        {message}
      </h3>
      <p className="text-xs text-mutedText mb-6">
        LearnReel AI Agent is analyzing semantic intent and filtering hype...
      </p>

      <div className="w-full space-y-2.5 text-left bg-darkBg/60 p-4 rounded-xl border border-darkBorder">
        {LOADING_STEPS.map((step, idx) => {
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;
          return (
            <div 
              key={idx} 
              className={`flex items-center gap-3 text-xs transition-all duration-300 ${
                isCurrent 
                  ? 'text-cyan-400 font-semibold translate-x-1' 
                  : isDone 
                  ? 'text-gray-400 opacity-70' 
                  : 'text-gray-600'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : isCurrent ? (
                <div className="w-4 h-4 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin shrink-0" />
              ) : (
                <div className="w-4 h-4 rounded-full border border-gray-700 shrink-0" />
              )}
              <span>{step}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
