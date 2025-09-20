import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Navigation } from './components/layout/Navigation';
import { MobileNavigation } from './components/layout/MobileNavigation';
import { Player } from './components/player/Player';
import { PlayerProvider } from './context/PlayerContext';
import { useAuth } from './hooks/useAuth';
import { Auth } from './pages/Auth';
import { Home } from './pages/Home';
import { Search } from './pages/Search';
import { Library } from './pages/Library';
import { Profile } from './pages/Profile';
import { SpotifyCallback } from './pages/SpotifyCallback';

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center" role="status">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Musicfy...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/callback" element={<SpotifyCallback />} />
        <Route path="*" element={<Auth />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex overflow-hidden">
      {/* Desktop Navigation */}
      <div className="hidden md:block">
        <Navigation />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/library" element={<Library />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/callback" element={<SpotifyCallback />} />
        </Routes>
        {/* Mobile Navigation */}
        <MobileNavigation />
        {/* Player */}
        <Player />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <PlayerProvider>
        <AppContent />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1f2937',
              color: '#fff',
              border: '1px solid #374151',
            },
          }}
        />
      </PlayerProvider>
    </Router>
  );
}