import React from 'react';
import { Cpu, Target, CheckCircle2 } from 'lucide-react';
import ConfidenceBadge from './ConfidenceBadge';

export default function InterestCard({ profile }) {
  const primary = profile?.primaryInterest || 'Software Engineering';
  const confidence = profile?.confidence || 'High';
  const scores = profile?.interestScores || {
    'Software Engineering': 91,
    'Programming': 86,
    'DSA': 78,
    'Career': 73,
    'Hardware': 61,
    'AI': 54,
    'Cloud': 42,
    'Cybersecurity': 31
  };
  const primaryScore = scores[primary] || 91;

  const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  return (
    <div className="bg-darkCard border border-purple-500/30 rounded-2xl p-6 shadow-glow relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl -z-0" />

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-darkBorder">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-400 uppercase mb-1">
              <Cpu className="w-4 h-4 text-cyan-400" />
              AI Detected Technology Interest
            </div>
            <h2 className="text-2xl font-black text-darkText flex items-center gap-3">
              {primary}
              <span className="text-sm font-bold px-2.5 py-1 bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/40">
                {primaryScore}% Match
              </span>
            </h2>
          </div>
          <div>
            <ConfidenceBadge level={confidence} />
          </div>
        </div>

        {/* Evidence Section */}
        <div className="bg-darkBg/60 border border-darkBorder rounded-xl p-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-cyan-400" />
            Behavioral Evidence & AI Reasoning
          </h4>
          <ul className="space-y-1.5">
            {profile?.evidence?.map((ev, idx) => (
              <li key={idx} className="text-xs text-mutedText flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{ev}</span>
              </li>
            )) || (
              <li className="text-xs text-mutedText">
                High interaction engagement detected across Java developer memes, engineering vlogs, coding interviews, and hardware setup videos.
              </li>
            )}
          </ul>
        </div>

        {/* Interest Progress Bars */}
        <div>
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            Technology Domain Interest Breakdown
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sortedScores.map(([domain, val]) => (
              <div key={domain} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-300">{domain}</span>
                  <span className={val >= 75 ? 'text-purple-400 font-bold' : 'text-gray-400'}>{val}%</span>
                </div>
                <div className="w-full bg-darkBg h-2 rounded-full overflow-hidden border border-darkBorder">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      val >= 85
                        ? 'bg-gradient-to-r from-purple-600 to-cyan-400'
                        : val >= 65
                        ? 'bg-purple-600'
                        : 'bg-gray-600'
                    }`}
                    style={{ width: `${val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
