import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Play } from 'lucide-react';
import { api } from '../services/api';
import TrapModal from '../components/TrapModal';

export default function TrapTest() {
  const [testId, setTestId] = useState('java');
  const [result, setResult] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const runTest = async () => {
    try {
      const data = await api.runBuiltInTrapDemo(testId);
      setResult(data);
      setShowModal(true);
    } catch (err) {
      console.error('Trap demo error', err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-white flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-cyan-400" /> Built-in Trap Test
      </h1>

      <div className="bg-darkCard p-4 rounded-xl border border-cyan-500/30 space-y-4">
        <label className="block text-sm font-medium text-gray-300">Select Test Scenario</label>
        <select
          value={testId}
          onChange={(e) => setTestId(e.target.value)}
          className="mt-1 block w-full bg-darkBg border border-darkBorder rounded-md text-white py-2 px-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="java">Java → Software Engineering</option>
          <option value="ai">AI Hype Rejection</option>
          <option value="hardware">Developer Hardware</option>
        </select>
        <button
          onClick={runTest}
          className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-darkBg font-bold rounded-xl hover:from-cyan-400 hover:to-emerald-400 transition"
        >
          <Play className="w-4 h-4" /> Run Test
        </button>
      </div>

      <Link to="/" className="text-cyan-400 hover:underline">
        ← Back to Dashboard
      </Link>

      {showModal && result && (
        <TrapModal trapData={result} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
