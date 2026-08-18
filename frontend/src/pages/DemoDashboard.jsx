import React from 'react';
import Dashboard from './Dashboard';

// Simple wrapper that provides a no‑op onRunTrap handler for the Dashboard when accessed publicly.
export default function DemoDashboard() {
  const handleRunTrap = () => {
    // Optional: you could open the TrapModal here or simply do nothing.
    console.warn('Trap test not available in public demo mode');
  };

  return <Dashboard onRunTrap={handleRunTrap} />;
}
