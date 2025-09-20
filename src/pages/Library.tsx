import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid, List, Search, Plus } from 'lucide-react';
import { PlaylistCard } from '../components/cards/PlaylistCard';
import { TrackList } from '../components/track/TrackList';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { mockPlaylists, mockTracks } from '../data/mockData';

export function Library() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlaylists = mockPlaylists.filter(playlist =>
    playlist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const likedSongs = mockTracks.filter(track => track.is_liked);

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
          className="flex flex-col md:flex-row md:items-center justify-between mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-4 md:mb-0">Your Library</h1>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search in your library"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'text-white bg-gray-800' : 'text-gray-400 hover:text-white'}`}
              >
                <List size={18} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'text-white bg-gray-800' : 'text-gray-400 hover:text-white'}`}
              >
                <Grid size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-4 mb-8"
        >
          <Button>
            <Plus size={16} className="mr-2" />
            Create Playlist
          </Button>
          <Button variant="secondary">
            <Plus size={16} className="mr-2" />
            Create Folder
          </Button>
        </motion.div>

        {/* Recently Played Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold text-white mb-4">Recently played</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-4 flex items-center space-x-4 cursor-pointer hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded flex items-center justify-center">
                <span className="text-white font-bold">❤️</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Liked Songs</h3>
                <p className="text-purple-200 text-sm">{likedSongs.length} songs</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Made by You Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">Made by you</h2>
          
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredPlaylists.map((playlist, index) => (
                <motion.div
                  key={playlist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <PlaylistCard playlist={playlist} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredPlaylists.map((playlist, index) => (
                <motion.div
                  key={playlist.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800/50 cursor-pointer group"
                >
                  <img
                    src={playlist.cover_url}
                    alt={playlist.name}
                    className="w-12 h-12 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium truncate">{playlist.name}</h3>
                    <p className="text-gray-400 text-sm truncate">
                      Playlist • {playlist.track_count} songs
                    </p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="sm" variant="ghost">
                      <span className="w-0 h-0 border-l-[6px] border-l-white border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.section>

        {/* No Results */}
        {searchQuery && filteredPlaylists.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-400 text-lg">
              No playlists found for "{searchQuery}"
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}