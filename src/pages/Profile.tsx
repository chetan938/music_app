import React from 'react';
import { motion } from 'framer-motion';
import { Settings, ExternalLink, Users, Music } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { TrackList } from '../components/track/TrackList';
import { useAuth } from '../hooks/useAuth';
import { mockTracks } from '../data/mockData';

export function Profile() {
  const { user, signOut } = useAuth();
  
  const topTracks = mockTracks.slice(0, 5);
  const recentlyPlayed = mockTracks.slice(2, 7);

  const stats = [
    { label: 'Followers', value: '1,234', icon: Users },
    { label: 'Following', value: '567', icon: Users },
    { label: 'Playlists', value: '42', icon: Music },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative"
      >
        {/* Profile Header */}
        <div className="relative h-80 bg-gradient-to-b from-purple-800 via-purple-900 to-black">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-8 left-8 flex items-end space-x-6"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-2xl">
              <span className="text-4xl font-bold text-white">
                {user?.email?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            
            <div>
              <p className="text-sm font-medium text-white/80 mb-2">Profile</p>
              <h1 className="text-5xl font-bold text-white mb-4">
                {user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Music Lover'}
              </h1>
              <div className="flex items-center space-x-4 text-sm text-white/80">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="flex items-center space-x-1">
                    <stat.icon size={16} />
                    <span>{stat.value} {stat.label.toLowerCase()}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="px-8 py-6 flex items-center space-x-4"
        >
          <Button>
            <ExternalLink size={16} className="mr-2" />
            Share Profile
          </Button>
          <Button variant="secondary">
            <Settings size={16} className="mr-2" />
            Edit Profile
          </Button>
          <Button variant="ghost" onClick={signOut}>
            Sign Out
          </Button>
        </motion.div>

        {/* Content */}
        <div className="px-8 space-y-12">
          {/* Top tracks this month */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Top tracks this month</h2>
            <p className="text-gray-400 text-sm mb-4">Only visible to you</p>
            <TrackList tracks={topTracks} showArtwork showIndex />
          </motion.section>

          {/* Recently played */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Recently played</h2>
            <TrackList tracks={recentlyPlayed} showArtwork />
          </motion.section>

          {/* Stats */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Listening stats</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-2">Minutes listened</h3>
                <p className="text-3xl font-bold text-white">12,547</p>
                <p className="text-blue-200 text-sm">This month</p>
              </div>
              <div className="bg-gradient-to-br from-green-600 to-teal-600 rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-2">Different artists</h3>
                <p className="text-3xl font-bold text-white">234</p>
                <p className="text-green-200 text-sm">This month</p>
              </div>
              <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-2">Top genre</h3>
                <p className="text-3xl font-bold text-white">Pop</p>
                <p className="text-orange-200 text-sm">45% of listening time</p>
              </div>
            </div>
          </motion.section>
        </div>
      </motion.div>
    </div>
  );
}