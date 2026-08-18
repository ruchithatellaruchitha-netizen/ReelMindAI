import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, ShieldCheck, User, LogOut } from 'lucide-react';
import useAuth from '../hooks/useAuth';

export default function Header({ onMenuClick, onRunTrap }) {
  const { currentUser, logout } = useAuth();

  return (
    <header className="h-16 bg-darkCard/90 backdrop-blur-md border-b border-darkBorder sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between">
      {/* Mobile Toggle & Brand Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-darkBg"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Link to="/" className="flex items-center gap-2 group">
          <h1 className="text-base font-black tracking-tight text-white flex items-center gap-2">
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent group-hover:opacity-90">
              ReelMindAI
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-bold">
              v1.0
            </span>
          </h1>
        </Link>
        <p className="text-[11px] text-mutedText hidden lg:block">
          "Don't stop scrolling. Make your scrolling smarter."
        </p>
      </div>

      {/* Action Buttons & User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onRunTrap}
          className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600/30 to-emerald-600/30 hover:from-cyan-600/50 hover:to-emerald-600/50 border border-cyan-400/40 text-cyan-200 font-bold text-xs shadow-glow transition-all"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Test Built-in Trap</span>
        </button>

        {/* Live User Pill */}
        {currentUser && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-darkBg border border-darkBorder">
            <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold text-xs border border-cyan-500/40">
              <User className="w-3.5 h-3.5" />
            </div>
            <div className="hidden sm:block text-left text-xs">
              <div className="font-bold text-gray-200 leading-tight">
                {currentUser.displayName || currentUser.email?.split('@')[0] || 'Learner'}
              </div>
              <div className="text-[9px] text-emerald-400 font-semibold">
                Authenticated
              </div>
            </div>
            <button
              onClick={logout}
              className="ml-1 text-gray-400 hover:text-rose-400 transition-colors p-1"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
