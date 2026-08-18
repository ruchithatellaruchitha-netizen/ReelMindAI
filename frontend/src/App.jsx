import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TrapModal from './components/TrapModal';
import Dashboard from './pages/Dashboard';
import ReelHistory from './pages/ReelHistory';
import Interests from './pages/Interests';
import Recommendations from './pages/Recommendations';
import LearningPath from './pages/LearningPath';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { api } from './services/api';

/**
 * Protected Route Wrapper
 * Mandates authentication - redirects to /login if not logged in
 */
function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();
  if (loading) return null;
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [trapData, setTrapData] = useState(null);
  const [showTrapModal, setShowTrapModal] = useState(false);

  const handleRunTrap = async () => {
    try {
      const res = await api.runBuiltInTrapDemo();
      if (res.success) {
        setTrapData(res);
        setShowTrapModal(true);
      }
    } catch (err) {
      console.error('Error running trap test:', err);
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-darkText flex">
      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onRunTrap={handleRunTrap}
      />

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-w-0">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          onRunTrap={handleRunTrap}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard onRunTrap={handleRunTrap} />} />
            <Route path="/history" element={<ReelHistory />} />
            <Route path="/interests" element={<Interests />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/learning-path" element={<LearningPath />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      {/* Reactive Test Built-in Trap Inspection Modal */}
      {showTrapModal && (
        <TrapModal
          trapData={trapData}
          onClose={() => setShowTrapModal(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
