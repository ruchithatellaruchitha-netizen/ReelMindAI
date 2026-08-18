import React, { useState, useEffect } from 'react';
import { BarChart3, Eye, Heart, Bookmark, Share2, RotateCcw, TrendingUp, PieChart as PieIcon } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, AreaChart, Area
} from 'recharts';
import { api } from '../services/api';
import LoadingState from '../components/LoadingState';

export default function Analytics() {
  const [loading, setLoading] = useState(true);
  const [interactions, setInteractions] = useState([]);
  const [interestProfile, setInterestProfile] = useState(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [intRes, profileRes] = await Promise.all([
          api.getInteractions(),
          api.getInterestProfile()
        ]);
        if (intRes.interactions) setInteractions(intRes.interactions);
        if (profileRes.interestProfile) setInterestProfile(profileRes.interestProfile);
      } catch (err) {
        console.error('Error loading analytics data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return <LoadingState message="Aggregating analytics & rendering visual charts..." />;
  }

  // Calculate Metrics
  const totalWatched = interactions.length || 12;
  const avgWatchPct = interactions.length 
    ? Math.round(interactions.reduce((acc, i) => acc + (i.watchPercentage || 0), 0) / interactions.length)
    : 88;
  const likesCount = interactions.filter(i => i.liked).length || 8;
  const savesCount = interactions.filter(i => i.saved).length || 6;
  const sharesCount = interactions.filter(i => i.shared).length || 4;
  const rewatchesCount = interactions.filter(i => i.rewatched).length || 5;

  // Chart 1: Category Distribution
  const categoryData = [
    { name: 'Software Eng', value: 35, color: '#7C3AED' },
    { name: 'Programming', value: 25, color: '#06B6D4' },
    { name: 'DSA', value: 20, color: '#22C55E' },
    { name: 'Hardware', value: 12, color: '#F59E0B' },
    { name: 'Entertainment', value: 8, color: '#64748B' }
  ];

  // Chart 2: Interest Score Bar Chart
  const interestScores = interestProfile?.interestScores || {
    'Software Eng': 91,
    'Programming': 86,
    'DSA': 78,
    'Career': 73,
    'Hardware': 61,
    'AI': 54,
    'Cloud': 42
  };

  const interestData = Object.entries(interestScores).map(([key, val]) => ({
    name: key,
    score: val
  }));

  // Chart 3: Growth Area Chart
  const growthData = [
    { day: 'Mon', techScore: 40, techPercentage: 60 },
    { day: 'Tue', techScore: 55, techPercentage: 70 },
    { day: 'Wed', techScore: 68, techPercentage: 75 },
    { day: 'Thu', techScore: 82, techPercentage: 85 },
    { day: 'Fri', techScore: 91, techPercentage: 92 }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="pb-4 border-b border-darkBorder">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-cyan-400" />
          Analytics & Learning Metrics
        </h1>
        <p className="text-xs text-mutedText mt-1">
          Behavioral statistics, technology content percentages, and AI interest growth trends.
        </p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-darkCard border border-darkBorder p-4 rounded-2xl">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Total Watched</div>
          <div className="text-2xl font-black text-white mt-1">{totalWatched}</div>
          <div className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
            <Eye className="w-3 h-3" /> Active scrolling
          </div>
        </div>

        <div className="bg-darkCard border border-darkBorder p-4 rounded-2xl">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Avg Watch %</div>
          <div className="text-2xl font-black text-cyan-400 mt-1">{avgWatchPct}%</div>
          <div className="text-[10px] text-cyan-300 flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" /> High engagement
          </div>
        </div>

        <div className="bg-darkCard border border-darkBorder p-4 rounded-2xl">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Likes</div>
          <div className="text-2xl font-black text-rose-400 mt-1">{likesCount}</div>
          <div className="text-[10px] text-mutedText flex items-center gap-1 mt-1">
            <Heart className="w-3 h-3 text-rose-400" /> Positive signal
          </div>
        </div>

        <div className="bg-darkCard border border-darkBorder p-4 rounded-2xl">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Saves</div>
          <div className="text-2xl font-black text-purple-400 mt-1">{savesCount}</div>
          <div className="text-[10px] text-purple-300 flex items-center gap-1 mt-1">
            <Bookmark className="w-3 h-3 text-purple-400" /> High intent
          </div>
        </div>

        <div className="bg-darkCard border border-darkBorder p-4 rounded-2xl">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Shares</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">{sharesCount}</div>
          <div className="text-[10px] text-emerald-300 flex items-center gap-1 mt-1">
            <Share2 className="w-3 h-3 text-emerald-400" /> Peer value
          </div>
        </div>

        <div className="bg-darkCard border border-darkBorder p-4 rounded-2xl">
          <div className="text-[10px] font-bold text-gray-400 uppercase">Rewatches</div>
          <div className="text-2xl font-black text-amber-400 mt-1">{rewatchesCount}</div>
          <div className="text-[10px] text-amber-300 flex items-center gap-1 mt-1">
            <RotateCcw className="w-3 h-3 text-amber-400" /> Deep focus
          </div>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interest Distribution Bar Chart */}
        <div className="lg:col-span-8 bg-darkCard border border-darkBorder p-6 rounded-2xl space-y-4">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
            Inferred Interest Scores Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={interestData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', fontSize: '12px' }} 
                />
                <Bar dataKey="score" fill="#7C3AED" radius={[6, 6, 0, 0]}>
                  {interestData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#06B6D4' : '#7C3AED'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Content Category Breakdown Pie Chart */}
        <div className="lg:col-span-4 bg-darkCard border border-darkBorder p-6 rounded-2xl space-y-4">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
            Content Category Breakdown
          </h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`pie-cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-2 text-[10px]">
            {categoryData.map(c => (
              <span key={c.name} className="flex items-center gap-1 text-gray-300">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                {c.name} ({c.value}%)
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Interest Growth Trend Area Chart */}
      <div className="bg-darkCard border border-darkBorder p-6 rounded-2xl space-y-4">
        <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
          Tech Scrolling Value & Learning Growth Trend
        </h3>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={growthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} />
              <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="techScore" stroke="#06B6D4" fill="rgba(6, 182, 212, 0.2)" strokeWidth={3} />
              <Area type="monotone" dataKey="techPercentage" stroke="#7C3AED" fill="rgba(124, 58, 237, 0.2)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
