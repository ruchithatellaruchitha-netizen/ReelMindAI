import React, { useState, useEffect } from 'react';
import { Sparkles, ShieldCheck, Play, RefreshCw } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import { api } from '../services/api';
import InterestCard from '../components/InterestCard';
import RecommendationCard from '../components/RecommendationCard';
import LoadingState from '../components/LoadingState';
import ReelPlayerModal from '../components/ReelPlayerModal';

export default function Dashboard({ onRunTrap }) {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [interestProfile, setInterestProfile] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [reels, setReels] = useState([]);
  const [error, setError] = useState(null);
  const [playingReel, setPlayingReel] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const reelsRes = await api.getReels();
      if (reelsRes.reels) setReels(reelsRes.reels);

      const interestRes = await api.getInterestProfile();
      if (interestRes.interestProfile) {
        setInterestProfile(interestRes.interestProfile);
      }

      const recRes = await api.getRecommendation();
      if (recRes.recommendation) {
        setRecommendation(recRes.recommendation);
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to fetch recommendation feed. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return <LoadingState message="Analyzing your Reel history & building recommendation..." />;
  }

  const recReel = recommendation?.recommendedTechReel || {
    id: 'reel-rec-1',
    title: '5 DSA Patterns Every Software Engineer Should Know',
    description: 'Master essential algorithm patterns including Two Pointers, Sliding Window, and Monotonic Stack to ace tech interviews.',
    category: 'DSA',
    difficulty: 'Intermediate',
    score: 92,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4'
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-cyan-950/60 via-darkCard to-teal-950/40 border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-glow overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-cyan-500/15 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              ReelMindAI Recommendation Agent Active
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">{currentUser?.displayName || 'Student'}</span>!
            </h1>
            <p className="text-sm text-mutedText font-medium">
              "Your scrolling, made smarter."
            </p>
          </div>

          {/* Quick Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onRunTrap}
              className="px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-darkBg font-black text-xs rounded-xl shadow-glow transition-all flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-darkBg" />
              <span>Test Built-in Trap</span>
            </button>
            <button
              onClick={fetchDashboardData}
              className="p-2.5 bg-darkBg hover:bg-darkBorder text-gray-300 rounded-xl transition-colors border border-darkBorder"
              title="Refresh Analysis"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-2xl flex items-center justify-between">
          <span>{error}</span>
          <button onClick={fetchDashboardData} className="underline font-bold">Retry</button>
        </div>
      )}

      {/* Top Main Section: Interest & Next Tech Reel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* AI Detected Interest Card */}
        <div className="lg:col-span-7">
          <InterestCard profile={interestProfile} />
        </div>

        {/* Next Tech Reel Card */}
        <div className="lg:col-span-5 bg-darkCard border border-cyan-500/30 rounded-2xl p-6 shadow-glow flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 fill-cyan-400" />
                YOUR NEXT TECH REEL
              </span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                {recReel.score || 92}% Match
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-white leading-snug">
                {recReel.title}
              </h3>
              <p className="text-xs text-mutedText leading-relaxed line-clamp-3">
                {recReel.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 rounded-lg border border-cyan-500/30 font-semibold">
                Category: {recReel.category || 'DSA'}
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 rounded-lg border border-emerald-500/30 font-semibold">
                Difficulty: {recReel.difficulty || 'Intermediate'}
              </span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-darkBorder">
            <button
              onClick={() => setPlayingReel(recReel)}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-darkBg font-black text-xs rounded-xl shadow-glow transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-darkBg" />
              <span>Watch Recommendation Video</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full Visual Recommendation Reasoning Card */}
      {recommendation && (
        <div>
          <h2 className="text-lg font-bold text-darkText mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            AI Explainability & Reasoning Architecture
          </h2>
          <RecommendationCard 
            recommendation={recommendation}
            onWatch={(r) => setPlayingReel(r)}
          />
        </div>
      )}

      {/* Video Modal Player */}
      {playingReel && (
        <ReelPlayerModal
          reel={playingReel}
          onClose={() => setPlayingReel(null)}
          onInteractionRecorded={fetchDashboardData}
        />
      )}
    </div>
  );
}
