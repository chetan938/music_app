import React from 'react';
import { motion } from 'framer-motion';
import { PlaylistCard } from '../cards/PlaylistCard';
import { Playlist } from '../../types';

interface PlaylistGridProps {
  title: string;
  playlists: Playlist[];
  onPlaylistClick?: (playlist: Playlist) => void;
}

export function PlaylistGrid({ title, playlists, onPlaylistClick }: PlaylistGridProps) {
  return (
    <section className="mb-8">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-white mb-6"
      >
        {title}
      </motion.h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {playlists.map((playlist, index) => (
          <motion.div
            key={playlist.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <PlaylistCard
              playlist={playlist}
              onClick={() => onPlaylistClick?.(playlist)}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}