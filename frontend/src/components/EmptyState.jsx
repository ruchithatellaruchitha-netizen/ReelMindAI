import React from 'react';
import { Film, Zap, ArrowRight } from 'lucide-react';

export default function EmptyState({ onAction, title = "Not enough interaction data yet", description = "Interact with a few Reels to discover your technology interests and generate AI recommendations." }) {
  return (
    <div className="flex flex-col items-center justify-center p-10 bg-darkCard/60 border border-darkBorder rounded-2xl text-center max-w-md mx-auto my-8">
      <div className="w-16 h-16 rounded-2xl bg-purple-900/20 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4">
        <Film className="w-8 h-8" />
      </div>

      <h3 className="text-lg font-bold text-darkText mb-2">{title}</h3>
      <p className="text-sm text-mutedText leading-relaxed mb-6">
        {description}
      </p>

      {onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm transition-all shadow-glow"
        >
          <Zap className="w-4 h-4" />
          <span>Simulate Reel Interactions</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
