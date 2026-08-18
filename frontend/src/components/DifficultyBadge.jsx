import React from 'react';
import { Signal, SignalLow, SignalMedium, SignalHigh } from 'lucide-react';

export default function DifficultyBadge({ level = 'Intermediate' }) {
  const normalized = level?.toLowerCase();

  if (normalized === 'beginner') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
        <SignalLow className="w-3.5 h-3.5" />
        Beginner
      </span>
    );
  }

  if (normalized === 'advanced') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/30">
        <SignalHigh className="w-3.5 h-3.5" />
        Advanced
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
      <SignalMedium className="w-3.5 h-3.5" />
      Intermediate
    </span>
  );
}
