import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Artist } from '../../types';

interface ArtistCardProps {
  artist: Artist;
  onClick?: () => void;
}

export function ArtistCard({ artist, onClick }: ArtistCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-gray-800/30 p-4 rounded-lg cursor-pointer group hover:bg-gray-800/50 transition-all duration-300"
      onClick={onClick}
    >
      <div className="relative mb-4">
        <img
          src={artist.image_url}
          alt={artist.name}
          className="w-full aspect-square object-cover rounded-full shadow-lg"
        />
        <motion.button
          initial={{ scale: 0 }}
          whileHover={{ scale: 1.1 }}
          className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-green-400"
        >
          <Play size={20} className="text-black ml-0.5" />
        </motion.button>
      </div>
      
      <h3 className="font-semibold text-white mb-1 truncate text-center">
        {artist.name}
      </h3>
      <p className="text-sm text-gray-400 text-center capitalize">
        {artist.genre}
      </p>
    </motion.div>
  );
}