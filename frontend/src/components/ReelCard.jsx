import React, { useState } from 'react';
import { Play, Heart, Bookmark, Share2, Eye, RotateCcw, AlertTriangle } from 'lucide-react';
import DifficultyBadge from './DifficultyBadge';
import ReelPlayerModal from './ReelPlayerModal';

export default function ReelCard({ reel, interaction, onInteract }) {
  const [isPlayingModal, setIsPlayingModal] = useState(false);

  const isTrap = reel.id?.includes('trap') || reel.category === 'Programming Meme';
  const isHype = reel.hypeScore >= 7 || reel.category?.includes('Hype');

  return (
    <>
      <div className="group relative bg-darkCard border border-darkBorder hover:border-purple-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-glow flex flex-col">
        {/* Thumbnail Header */}
        <div 
          onClick={() => setIsPlayingModal(true)}
          className="relative h-44 w-full bg-darkBg overflow-hidden cursor-pointer group"
        >
          <img
            src={reel.thumbnail || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80'}
            alt={reel.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-darkCard via-darkCard/30 to-transparent" />

          {/* Hover Play Button Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-glow">
              <Play className="w-6 h-6 fill-white translate-x-0.5" />
            </div>
          </div>

          {/* Category & Badge Overlay */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-darkBg/80 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
              {reel.category}
            </span>
            {isHype && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                High Hype
              </span>
            )}
            {isTrap && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/40 backdrop-blur-md">
                Trap Test Item
              </span>
            )}
          </div>

          {/* Duration */}
          <span className="absolute bottom-2 right-3 text-[10px] font-bold bg-darkBg/90 text-gray-300 px-2 py-0.5 rounded">
            {reel.duration || 45}s
          </span>
        </div>

        {/* Body Content */}
        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs text-mutedText mb-1">
              <span className="font-medium text-gray-400">{reel.creator || '@techcreator'}</span>
              <DifficultyBadge level={reel.difficulty} />
            </div>
            <h4 
              onClick={() => setIsPlayingModal(true)}
              className="text-sm font-bold text-darkText group-hover:text-purple-300 transition-colors line-clamp-2 cursor-pointer"
            >
              {reel.title}
            </h4>
            <p className="text-xs text-mutedText mt-1 line-clamp-2">
              {reel.description}
            </p>
          </div>

          {/* Previous Interaction Badges */}
          {interaction && (
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-darkBorder">
              {interaction.liked && (
                <span className="px-2 py-0.5 text-[10px] font-medium bg-rose-500/10 text-rose-400 rounded border border-rose-500/20 flex items-center gap-1">
                  <Heart className="w-3 h-3 fill-rose-500" /> Liked
                </span>
              )}
              {interaction.saved && (
                <span className="px-2 py-0.5 text-[10px] font-medium bg-cyan-500/10 text-cyan-400 rounded border border-cyan-500/20 flex items-center gap-1">
                  <Bookmark className="w-3 h-3 fill-cyan-400" /> Saved
                </span>
              )}
              {interaction.shared && (
                <span className="px-2 py-0.5 text-[10px] font-medium bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/20 flex items-center gap-1">
                  <Share2 className="w-3 h-3" /> Shared
                </span>
              )}
              <span className="px-2 py-0.5 text-[10px] font-medium bg-darkBg text-gray-400 rounded border border-darkBorder flex items-center gap-1">
                <Eye className="w-3 h-3" /> {interaction.watchPercentage || 85}% Watched
              </span>
            </div>
          )}

          {/* Action Controls */}
          <div className="flex items-center justify-between pt-2 border-t border-darkBorder">
            <button
              onClick={() => setIsPlayingModal(true)}
              className="flex-1 py-1.5 px-3 bg-purple-600/90 hover:bg-purple-600 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-glow"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Watch Reel Video</span>
            </button>
          </div>
        </div>
      </div>

      {/* Video Modal Player */}
      {isPlayingModal && (
        <ReelPlayerModal
          reel={reel}
          onClose={() => setIsPlayingModal(false)}
          onInteractionRecorded={() => {
            if (onInteract) onInteract(reel, { watchPercentage: 90 });
          }}
        />
      )}
    </>
  );
}
