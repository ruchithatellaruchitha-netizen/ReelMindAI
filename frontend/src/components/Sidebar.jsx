import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  History, 
  Sparkles, 
  Compass, 
  Route, 
  BarChart3, 
  User, 
  Settings, 
  LogOut,
  ShieldCheck,
  X
} from 'lucide-react';
import useAuth from '../hooks/useAuth';

export default function Sidebar({ isOpen, onClose, onRunTrap }) {
  const { logout, currentUser } = useAuth();

  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Reel History', path: '/history', icon: History },
    { label: 'My Interests', path: '/interests', icon: Compass },
    { label: 'AI Recommendations', path: '/recommendations', icon: Sparkles },
    { label: 'Learning Path', path: '/learning-path', icon: Route },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'Profile', path: '/profile', icon: User },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="md:hidden fixed inset-0 bg-darkBg/80 backdrop-blur-sm z-40" 
        />
      )}

      <aside className={`fixed top-0 left-0 bottom-0 w-64 bg-darkCard/95 border-r border-darkBorder z-50 flex flex-col justify-between transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div>
          {/* Brand Header */}
          <div className="h-16 px-6 flex items-center justify-between border-b border-darkBorder">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-teal-400 to-emerald-400 flex items-center justify-center text-darkBg font-black text-xl shadow-glow">
                R
              </div>
              <div>
                <span className="font-black text-lg text-white tracking-tight">ReelMind<span className="text-cyan-400">AI</span></span>
                <span className="block text-[9px] text-emerald-400 font-bold tracking-widest uppercase">Smart Reel Agent</span>
              </div>
            </div>
            <button onClick={onClose} className="md:hidden text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Action Button: Built-in Trap Simulation */}
          <div className="p-4 border-b border-darkBorder/60">
            <button
              onClick={() => { onRunTrap(); if(onClose) onClose(); }}
              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-950/60 to-teal-950/60 hover:from-cyan-900/80 hover:to-teal-900/80 border border-cyan-500/40 text-cyan-200 font-bold text-xs flex items-center justify-between transition-all group shadow-glow"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                Test Built-in Trap
              </span>
              <span className="text-[9px] bg-emerald-500/20 px-1.5 py-0.5 rounded text-emerald-300 font-bold">Inspect</span>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => { if(onClose) onClose(); }}
                  className={({ isActive }) => `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive 
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-glow' 
                      : 'text-gray-400 hover:text-gray-200 hover:bg-darkBg/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Account & Logout */}
        <div className="p-4 border-t border-darkBorder space-y-3">
          <div className="px-3 py-2 bg-darkBg/80 rounded-xl border border-darkBorder flex items-center justify-between text-xs">
            <span className="text-gray-400 truncate max-w-[120px]">{currentUser?.email || 'Logged In'}</span>
            <span className="font-bold text-emerald-400">Active</span>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
