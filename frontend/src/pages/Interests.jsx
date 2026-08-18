import React, { useState, useEffect } from 'react';
import { Compass, Cpu, Target, Award, BrainCircuit, RefreshCw } from 'lucide-react';
import { api } from '../services/api';
import InterestCard from '../components/InterestCard';
import LoadingState from '../components/LoadingState';

export default function Interests() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await api.getInterestProfile();
      if (res.interestProfile) setProfile(res.interestProfile);
    } catch (err) {
      console.error('Error fetching interest profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReanalyze = async () => {
    setLoading(true);
    try {
      const res = await api.analyzeInterest();
      if (res.interestProfile) setProfile(res.interestProfile);
    } catch (err) {
      console.error('Error re-analyzing interest:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return <LoadingState message="Calculating interest distribution vectors..." />;
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-darkBorder">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Compass className="w-6 h-6 text-cyan-400" />
            My Technology Interest Profile
          </h1>
          <p className="text-xs text-mutedText mt-1">
            Inferred technology preferences, confidence bounds, evidence signals, and learning intent.
          </p>
        </div>

        <button
          onClick={handleReanalyze}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-glow transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Re-Analyze Profile</span>
        </button>
      </div>

      {/* Main Interest Breakdown Component */}
      <InterestCard profile={profile} />

      {/* Overview Metadata Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-darkCard border border-darkBorder rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase">
            <Target className="w-4 h-4 text-purple-400" />
            Learning Intent
          </div>
          <div className="text-lg font-black text-white">
            {profile?.learningIntent || 'Career & Interview Preparation'}
          </div>
          <p className="text-xs text-mutedText">
            Identified goal based on saved code snippet reels and problem solving algorithms.
          </p>
        </div>

        <div className="bg-darkCard border border-darkBorder rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase">
            <BrainCircuit className="w-4 h-4 text-cyan-400" />
            Preferred Difficulty
          </div>
          <div className="text-lg font-black text-cyan-300">
            {profile?.preferredDifficulty || 'Intermediate'}
          </div>
          <p className="text-xs text-mutedText">
            Optimal challenge level matching past watch completion percentages.
          </p>
        </div>

        <div className="bg-darkCard border border-darkBorder rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase">
            <Award className="w-4 h-4 text-emerald-400" />
            Secondary Interests
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {profile?.secondaryInterests?.map((sec, idx) => (
              <span key={idx} className="px-2.5 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-lg text-xs font-semibold">
                {sec}
              </span>
            )) || (
              <span className="text-xs text-mutedText">Programming, DSA, Hardware</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
