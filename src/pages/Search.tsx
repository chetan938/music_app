import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search as SearchIcon } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { TrackList } from '../components/track/TrackList';
import { PlaylistGrid } from '../components/sections/PlaylistGrid';
import { ArtistCard } from '../components/cards/ArtistCard';
import { mockTracks, mockPlaylists, mockArtists } from '../data/mockData';

const genres = [
  { name: 'Pop', color: 'bg-purple-500', image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { name: 'Hip-Hop', color: 'bg-orange-500', image: 'https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { name: 'Rock', color: 'bg-red-500', image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { name: 'Jazz', color: 'bg-blue-500', image: 'https://images.pexels.com/photos/167491/pexels-photo-167491.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { name: 'Electronic', color: 'bg-green-500', image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { name: 'Classical', color: 'bg-yellow-500', image: 'https://images.pexels.com/photos/1677710/pexels-photo-1677710.jpeg?auto=compress&cs=tinysrgb&w=300' },
];

export function Search() {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState({
    tracks: [],
    artists: [],
    playlists: [],
  });

  const handleSearch = (value: string) => {
    setQuery(value);
    
    if (value.trim()) {
      // Simulate search results
      const filteredTracks = mockTracks.filter(track =>
        track.title.toLowerCase().includes(value.toLowerCase()) ||
        track.artist.toLowerCase().includes(value.toLowerCase())
      );
      
      const filteredArtists = mockArtists.filter(artist =>
        artist.name.toLowerCase().includes(value.toLowerCase())
      );
      
      const filteredPlaylists = mockPlaylists.filter(playlist =>
        playlist.name.toLowerCase().includes(value.toLowerCase())
      );
      
      setSearchResults({
        tracks: filteredTracks,
        artists: filteredArtists,
        playlists: filteredPlaylists,
      });
    } else {
      setSearchResults({ tracks: [], artists: [], playlists: [] });
    }
  };

  const hasResults = searchResults.tracks.length > 0 || 
                   searchResults.artists.length > 0 || 
                   searchResults.playlists.length > 0;

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-6"
      >
        {/* Search Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-6">Search</h1>
          
          <div className="relative max-w-md">
            <SearchIcon size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="What do you want to listen to?"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </motion.div>

        {/* Search Results */}
        {query && hasResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Top Results */}
            {searchResults.tracks.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-white mb-6">Songs</h2>
                <TrackList tracks={searchResults.tracks.slice(0, 5)} showArtwork />
              </section>
            )}

            {/* Artists */}
            {searchResults.artists.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-white mb-6">Artists</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {searchResults.artists.map((artist, index) => (
                    <motion.div
                      key={artist.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <ArtistCard artist={artist} />
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* Playlists */}
            {searchResults.playlists.length > 0 && (
              <PlaylistGrid
                title="Playlists"
                playlists={searchResults.playlists}
              />
            )}
          </motion.div>
        )}

        {/* Browse Categories */}
        {!query && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Browse all</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {genres.map((genre, index) => (
                <motion.div
                  key={genre.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  className={`${genre.color} rounded-lg p-4 cursor-pointer relative overflow-hidden h-24 group`}
                >
                  <h3 className="text-white font-semibold text-lg">
                    {genre.name}
                  </h3>
                  <img
                    src={genre.image}
                    alt={genre.name}
                    className="absolute -bottom-2 -right-2 w-16 h-16 object-cover rounded transform rotate-12 group-hover:scale-110 transition-transform"
                  />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* No Results */}
        {query && !hasResults && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-400 text-lg">
              No results found for "{query}"
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Please make sure your words are spelled correctly or use less or different keywords.
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}