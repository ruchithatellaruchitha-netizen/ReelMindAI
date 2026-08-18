import React, { useState, useEffect } from 'react';
import { History, Filter, Play, Heart, Bookmark, Share2, RotateCcw, Plus, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import ReelCard from '../components/ReelCard';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

export default function ReelHistory() {
  const [loading, setLoading] = useState(true);
  const [interactions, setInteractions] = useState([]);
  const [reels, setReels] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dynamicTopic, setDynamicTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [reelsRes, intRes] = await Promise.all([
        api.getReels(),
        api.getInteractions()
      ]);
      if (!reelsRes.reels || reelsRes.reels.length === 0) {
        // If catalog is empty, seed the sample reels (once)
        await api.seedReels();
        const seeded = await api.getReels();
        if (seeded.reels) setReels(seeded.reels);
      }
    } catch (err) {
      console.error('Error fetching history:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSimulateInteraction = async (reel, customSignal = {}) => {
    try {
      const interactionData = {
        reelId: reel.id,
        reelTitle: reel.title,
        reelCategory: reel.category,
        action: customSignal.action || 'viewed',
        watchPercentage: customSignal.watchPercentage || 90,
        liked: customSignal.liked || false,
        saved: customSignal.saved || false,
        shared: customSignal.shared || false,
        rewatched: customSignal.rewatched || false
      };
      await api.recordInteraction(interactionData);
      await fetchData(); // refresh
    } catch (err) {
      console.error('Failed to record interaction:', err);
    }
  };

  const handleCreateDynamic = async (e) => {
    e.preventDefault();
    if (!dynamicTopic.trim()) return;
    setIsGenerating(true);
    try {
      await api.createDynamicReel({
        topic: dynamicTopic.trim(),
        category: 'Dynamic Tech',
        difficulty: 'Intermediate'
      });
      setDynamicTopic('');
      await fetchData();
    } catch (err) {
      console.error('Failed to generate dynamic reel:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const reelsMap = {};
  reels.forEach(r => reelsMap[r.id] = r);

  const historyItems = interactions.map(i => {
    const reel = reelsMap[i.reelId] || {
      id: i.reelId,
      title: i.reelTitle || 'Technology Short',
      category: i.reelCategory || 'Technology',
      creator: '@creator',
      description: 'Recorded student interaction reel video.',
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80',
      difficulty: 'Intermediate'
    };
    return { interaction: i, reel };
  });

  const categories = ['All', ...new Set(reels.map(r => r.category))];

  const filteredItems = selectedCategory === 'All'
    ? historyItems
    : historyItems.filter(item => item.reel.category === selectedCategory);

  if (loading) {
    return <LoadingState message="Loading your Reel interaction log..." />;
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-darkBorder">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <History className="w-6 h-6 text-purple-400" />
            Reel Interaction History
          </h1>
          <p className="text-xs text-mutedText mt-1">
            Tracks watch percentage, likes, saves, shares, rewatches and skips used for AI interest inference.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-darkCard border border-darkBorder rounded-xl px-3 py-1.5 text-xs text-white outline-none focus:border-purple-500"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Dynamic Reel Generator Bar */}
      <form onSubmit={handleCreateDynamic} className="bg-darkCard border border-purple-500/30 p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase shrink-0">
          <Sparkles className="w-4 h-4" />
          Dynamic Reel Generator:
        </div>
        <input
          type="text"
          value={dynamicTopic}
          onChange={(e) => setDynamicTopic(e.target.value)}
          placeholder="e.g. Kubernetes, Rust, Docker, Web3, GraphQL..."
          className="flex-1 px-3 py-2 bg-darkBg border border-darkBorder rounded-xl text-xs text-white outline-none focus:border-purple-500 w-full"
        />
        <button
          type="submit"
          disabled={isGenerating}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-glow transition-all shrink-0 flex items-center gap-1.5 w-full sm:w-auto justify-center"
        >
          <Plus className="w-4 h-4" />
          <span>{isGenerating ? 'Generating...' : 'Add Dynamic Reel'}</span>
        </button>
      </form>

      {/* History Grid */}
      {filteredItems.length === 0 ? (
        <EmptyState
          title="No interacted Reels found"
          description="Simulate watching candidate Reels below to populate your behavioral interaction signals."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map(({ interaction, reel }, idx) => (
            <ReelCard
              key={interaction.id || idx}
              reel={reel}
              interaction={interaction}
            />
          ))}
        </div>
      )}

      {/* Section: Simulate Browsing Catalog */}
      <div className="pt-8 border-t border-darkBorder">
        <h2 className="text-lg font-bold text-darkText mb-4 flex items-center justify-between">
          <span>Available Dynamic Reel Catalog (Click to Interact)</span>
          <span className="text-xs font-normal text-mutedText">Simulate student scrolling</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {reels.map(reel => (
            <ReelCard
              key={reel.id}
              reel={reel}
              onInteract={handleSimulateInteraction}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
