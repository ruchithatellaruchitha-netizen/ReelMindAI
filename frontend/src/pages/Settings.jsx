import React, { useState } from 'react';
import { Settings as SettingsIcon, Sliders, Shield, RefreshCw, Save } from 'lucide-react';

export default function Settings() {
  const [weights, setWeights] = useState({
    like: 5,
    share: 6,
    save: 5,
    rewatch: 4,
    watch80: 3,
    skip: -2
  });

  const [savedMessage, setSavedMessage] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSavedMessage('Configuration updated successfully!');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      <div className="pb-4 border-b border-darkBorder">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-purple-400" />
          System & Behavioral Weight Settings
        </h1>
        <p className="text-xs text-mutedText mt-1">
          Adjust interest inference scoring weights, hype penalty thresholds, and local storage data.
        </p>
      </div>

      {savedMessage && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs rounded-xl">
          {savedMessage}
        </div>
      )}

      {/* Behavioral Signal Weights Form */}
      <form onSubmit={handleSave} className="bg-darkCard border border-darkBorder p-6 rounded-2xl space-y-6">
        <div className="flex items-center gap-2 text-sm font-extrabold text-white uppercase tracking-wider">
          <Sliders className="w-4 h-4 text-cyan-400" />
          Behavioral Signal Weighting Parameters
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Like Signal Weight</label>
            <input
              type="number"
              value={weights.like}
              onChange={(e) => setWeights({ ...weights, like: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-darkBg border border-darkBorder rounded-xl text-sm text-white focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Share Signal Weight</label>
            <input
              type="number"
              value={weights.share}
              onChange={(e) => setWeights({ ...weights, share: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-darkBg border border-darkBorder rounded-xl text-sm text-white focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Save Signal Weight</label>
            <input
              type="number"
              value={weights.save}
              onChange={(e) => setWeights({ ...weights, save: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-darkBg border border-darkBorder rounded-xl text-sm text-white focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Rewatch Signal Weight</label>
            <input
              type="number"
              value={weights.rewatch}
              onChange={(e) => setWeights({ ...weights, rewatch: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-darkBg border border-darkBorder rounded-xl text-sm text-white focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Watch &gt; 80% Weight</label>
            <input
              type="number"
              value={weights.watch80}
              onChange={(e) => setWeights({ ...weights, watch80: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-darkBg border border-darkBorder rounded-xl text-sm text-white focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Skip Penalty Weight</label>
            <input
              type="number"
              value={weights.skip}
              onChange={(e) => setWeights({ ...weights, skip: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-darkBg border border-darkBorder rounded-xl text-sm text-white focus:border-purple-500"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-darkBorder flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-glow transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
}
