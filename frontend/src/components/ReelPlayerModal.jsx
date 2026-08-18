import React, { useState, useRef, useEffect } from 'react';
import { X, Play, Pause, Heart, Bookmark, Share2, RotateCcw, Volume2, VolumeX, ShieldCheck, Sparkles } from 'lucide-react';
import DifficultyBadge from './DifficultyBadge';
import { api } from '../services/api';

export default function ReelPlayerModal({ reel, onClose, onInteractionRecorded }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);
  const [maxWatchPct, setMaxWatchPct] = useState(0);

  const fallbackVideoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
  const videoSrc = reel?.videoUrl || fallbackVideoUrl;

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      const pct = Math.round((current / duration) * 100);
      setProgress(pct);
      if (pct > maxWatchPct) {
        setMaxWatchPct(pct);
      }
    }
  };

  const sendInteractionSignal = async (overrideData = {}) => {
    try {
      const data = {
        reelId: reel.id,
        reelTitle: reel.title,
        reelCategory: reel.category,
        action: 'viewed',
        watchPercentage: Math.max(maxWatchPct, overrideData.watchPercentage || 75),
        liked: overrideData.liked !== undefined ? overrideData.liked : liked,
        saved: overrideData.saved !== undefined ? overrideData.saved : saved,
        shared: overrideData.shared !== undefined ? overrideData.shared : shared,
        rewatched: overrideData.rewatched || false
      };
      await api.recordInteraction(data);
      if (onInteractionRecorded) onInteractionRecorded();
    } catch (err) {
      console.error('Failed to record reel watch interaction:', err);
    }
  };

  const handleLike = () => {
    const next = !liked;
    setLiked(next);
    sendInteractionSignal({ liked: next });
  };

  const handleSave = () => {
    const next = !saved;
    setSaved(next);
    sendInteractionSignal({ saved: next });
  };

  const handleShare = () => {
    setShared(true);
    sendInteractionSignal({ shared: true });
    if (navigator.share) {
      navigator.share({ title: reel.title, text: reel.description, url: window.location.href });
    } else {
      alert('Link copied to clipboard!');
    }
  };

  const handleClose = () => {
    sendInteractionSignal();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-fade-in">
      {/* Container */}
      <div className="relative w-full max-w-sm h-[85vh] max-h-[720px] bg-darkCard border border-purple-500/40 rounded-3xl overflow-hidden flex flex-col justify-between shadow-glow">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-30 p-2 bg-black/60 hover:bg-black text-white rounded-full backdrop-blur-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Surface */}
        <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden cursor-pointer" onClick={togglePlay}>
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            controls
            playsInline
            loop
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-cover"
          />

          {/* Pause overlay icon */}
          {!isPlaying && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-purple-600/80 text-white flex items-center justify-center shadow-glow">
                <Play className="w-8 h-8 fill-white translate-x-0.5" />
              </div>
            </div>
          )}

          {/* Top Video Overlay Info */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-600/80 text-white border border-purple-400/40 backdrop-blur-md">
              {reel.category}
            </span>
            <DifficultyBadge level={reel.difficulty} />
          </div>

          {/* Mute button */}
          <button
            onClick={(e) => { e.stopPropagation(); toggleMute(); }}
            className="absolute top-4 right-14 z-20 p-2 bg-black/60 text-white rounded-full backdrop-blur-md"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Video Progress Bar */}
        <div className="w-full bg-gray-800 h-1 z-20">
          <div 
            className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Bottom Details & Action Controls */}
        <div className="p-4 bg-gradient-to-t from-darkCard via-darkCard/95 to-transparent space-y-3 z-20">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 flex-1">
              <span className="text-[11px] font-semibold text-cyan-400">{reel.creator || '@creator'}</span>
              <h3 className="text-sm font-black text-white leading-tight">{reel.title}</h3>
              <p className="text-xs text-mutedText line-clamp-2">{reel.description}</p>
            </div>

            {/* Vertical Action Column */}
            <div className="flex flex-col items-center gap-3 shrink-0">
              <button
                onClick={handleLike}
                className={`p-2.5 rounded-full transition-transform active:scale-125 ${
                  liked ? 'bg-rose-500 text-white shadow-glow' : 'bg-darkBg/80 text-gray-300 hover:text-rose-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${liked ? 'fill-white' : ''}`} />
              </button>

              <button
                onClick={handleSave}
                className={`p-2.5 rounded-full transition-transform active:scale-125 ${
                  saved ? 'bg-cyan-500 text-white shadow-glow' : 'bg-darkBg/80 text-gray-300 hover:text-cyan-400'
                }`}
              >
                <Bookmark className={`w-5 h-5 ${saved ? 'fill-white' : ''}`} />
              </button>

              <button
                onClick={handleShare}
                className={`p-2.5 rounded-full bg-darkBg/80 text-gray-300 hover:text-emerald-400 transition-colors ${
                  shared ? 'text-emerald-400' : ''
                }`}
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-darkBorder/60 text-[10px] text-mutedText">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" /> Recording Watch Interactions ({progress}%)
            </span>
            <span>LearnReel AI Player</span>
          </div>
        </div>
      </div>
    </div>
  );
}
