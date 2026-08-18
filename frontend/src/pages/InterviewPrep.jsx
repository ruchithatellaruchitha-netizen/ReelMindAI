import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Play } from 'lucide-react';
import { api } from '../services/api';

export default function InterviewPrep() {
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRec = async () => {
      try {
        const data = await api.getRecommendation();
        setRecommendation(data.recommendation || data);
      } catch (err) {
        console.error('Failed to fetch interview prep recommendation', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRec();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-white flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-cyan-400" /> Interview Preparation
      </h1>

      {loading ? (
        <p className="text-gray-400">Loading recommendation...</p>
      ) : recommendation ? (
        <div className="bg-darkCard p-4 rounded-xl border border-cyan-500/30">
          <h2 className="text-xl font-bold text-white mb-2">{recommendation.title}</h2>
          <p className="text-gray-300 mb-4">{recommendation.description}</p>
          <button
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-darkBg font-bold rounded-xl hover:from-cyan-400 hover:to-emerald-400 transition"
          >
            <Play className="w-4 h-4" /> Watch Reel
          </button>
        </div>
      ) : (
        <p className="text-gray-400">No recommendation available.</p>
      )}

      <Link to="/" className="text-cyan-400 hover:underline">← Back to Dashboard</Link>
    </div>
  );
}
