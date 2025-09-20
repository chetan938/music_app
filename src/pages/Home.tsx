import React from 'react';
import { motion } from 'framer-motion';
import { PlaylistGrid } from '../components/sections/PlaylistGrid';
import { TrackList } from '../components/track/TrackList';
import { SpotifyPlayer } from '../components/SpotifyPlayer';
import { mockPlaylists, mockTracks } from '../data/mockData';
import { Playlist } from '../types';

export function Home() {
  const handlePlaylistClick = (playlist: Playlist) => {
    console.log('Clicked playlist:', playlist.name);
  };

  const recentlyPlayed = mockTracks.slice(0, 6);
  const madeForYou = mockPlaylists.slice(0, 5);
  const charts = mockPlaylists.slice(0, 5);

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-6"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            Good evening
          </h1>
          <p className="text-gray-400">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </motion.div>

        {/* Spotify Player */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-8"
        >
          <SpotifyPlayer />
        </motion.section>

        {/* Quick Access Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockPlaylists.slice(0, 6).map((playlist, index) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-r from-gray-800/50 to-gray-700/30 rounded-md p-3 flex items-center space-x-4 cursor-pointer group hover:bg-gray-700/50 transition-all duration-300"
                onClick={() => handlePlaylistClick(playlist)}
              >
                <img
                  src={playlist.cover_url}
                  alt={playlist.name}
                  className="w-12 h-12 rounded object-cover shadow-md"
                />
                <span className="font-medium text-white truncate">
                  {playlist.name}
                </span>
                <motion.div
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-0 h-0 border-l-[6px] border-l-black border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent ml-0.5"
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Recently Played */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Recently played</h2>
          <TrackList tracks={recentlyPlayed} showArtwork />
        </motion.section>

        {/* Made for You */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <PlaylistGrid
            title="Made for you"
            playlists={madeForYou}
            onPlaylistClick={handlePlaylistClick}
          />
        </motion.div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <PlaylistGrid
            title="Charts"
            playlists={charts}
            onPlaylistClick={handlePlaylistClick}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}