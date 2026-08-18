import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, History } from 'lucide-react';
import { api } from '../services/api';
import RecommendationCard from '../components/RecommendationCard';
import LoadingState from '../components/LoadingState';

export default function Recommendations() {
  const [loading, setLoading] = useState(true);
  const [currentRec, setCurrentRec] = useState(null);
  const [historyRecs, setHistoryRecs] = useState([]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const [latestRes, historyRes] = await Promise.all([
        api.getRecommendation(),
        api.getRecommendationHistory()
      ]);
      if (latestRes.recommendation) setCurrentRec(latestRes.recommendation);
      if (historyRes.recommendations) setHistoryRecs(historyRes.recommendations);
    } catch (err) {
      console.error('Error fetching recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateNew = async () => {
    setLoading(true);
    try {
      const res = await api.getRecommendation();
      if (res.recommendation) setCurrentRec(res.recommendation);
      await fetchRecommendations();
    } catch (err) {
      console.error('Error generating recommendation:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  if (loading) {
    return <LoadingState message="Querying Gemini AI semantic reasoning engine..." />;
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-darkBorder">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            AI Tech Reel Recommendations
          </h1>
          <p className="text-xs text-mutedText mt-1">
            Semantic inference, Interest → Learning Bridge, Hype penalty filtering, and multi-factor score ranking.
          </p>
        </div>

        <button
          onClick={handleGenerateNew}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs rounded-xl shadow-glow transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Generate Fresh AI Recommendation</span>
        </button>
      </div>

      {/* Active Top Recommendation */}
      {currentRec && (
        <div className="space-y-4">
          <h2 className="text-sm font-extrabold text-gray-300 uppercase tracking-wider">
            Latest AI Selected Recommendation
          </h2>
          <RecommendationCard
            recommendation={currentRec}
            onWatch={(reel) => alert(`Playing Recommended Tech Reel: "${reel.title}"`)}
          />
        </div>
      )}

      {/* Recommendation History Timeline */}
      {historyRecs.length > 1 && (
        <div className="pt-8 border-t border-darkBorder space-y-4">
          <h2 className="text-lg font-bold text-darkText flex items-center gap-2">
            <History className="w-5 h-5 text-gray-400" />
            Previous Recommendation Runs History
          </h2>

          <div className="space-y-6">
            {historyRecs.slice(1).map((rec, idx) => (
              <div key={rec.id || idx} className="opacity-80 hover:opacity-100 transition-opacity">
                <RecommendationCard recommendation={rec} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
