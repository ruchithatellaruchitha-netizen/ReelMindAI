import React from 'react';
import { User, Mail, ShieldCheck, Award } from 'lucide-react';
import useAuth from '../hooks/useAuth';

export default function Profile() {
  const { currentUser } = useAuth();

  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      <div className="pb-4 border-b border-darkBorder">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <User className="w-6 h-6 text-cyan-400" />
          Student Account Profile
        </h1>
        <p className="text-xs text-mutedText mt-1">
          Personal technology learning account and authentication profile details.
        </p>
      </div>

      <div className="bg-darkCard border border-cyan-500/30 rounded-2xl p-6 shadow-glow flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-400 via-teal-400 to-emerald-400 text-darkBg font-black text-3xl flex items-center justify-center shadow-glow">
          {currentUser?.displayName ? currentUser.displayName[0] : 'S'}
        </div>

        <div className="space-y-2 text-center sm:text-left flex-1">
          <h2 className="text-2xl font-black text-white">
            {currentUser?.displayName || 'Tech Learner Student'}
          </h2>
          <p className="text-xs text-cyan-400 font-semibold flex items-center justify-center sm:justify-start gap-1">
            <Mail className="w-3.5 h-3.5" />
            {currentUser?.email || 'student@university.edu'}
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs font-semibold rounded-full border border-cyan-500/40">
              Inferred Track: Software Engineering
            </span>
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/40">
              Status: Authenticated
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-darkCard border border-darkBorder p-5 rounded-2xl space-y-3">
          <div className="text-xs font-bold text-gray-400 uppercase flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            Account Status & Security
          </div>
          <div className="text-sm text-gray-200">
            Authentication: <span className="font-bold text-emerald-400">Authenticated Learner Session</span>
          </div>
          <div className="text-xs text-mutedText">
            UID: <code className="bg-darkBg px-2 py-0.5 rounded text-cyan-300">{currentUser?.uid || 'live-student-uid'}</code>
          </div>
        </div>

        <div className="bg-darkCard border border-darkBorder p-5 rounded-2xl space-y-3">
          <div className="text-xs font-bold text-gray-400 uppercase flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            Learning Badges
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="px-2.5 py-1 bg-cyan-950/60 text-cyan-300 text-xs font-bold rounded-lg border border-cyan-500/40">
              🛡️ Built-in Trap Passed
            </span>
            <span className="px-2.5 py-1 bg-emerald-950/60 text-emerald-300 text-xs font-bold rounded-lg border border-emerald-500/40">
              ⚡ Smart Scroll Learner
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
