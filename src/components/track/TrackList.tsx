import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Heart, MoreHorizontal } from 'lucide-react';
import { Track } from '../../types';
import { usePlayerContext } from '../../context/PlayerContext';
import { formatTime } from '../../utils/formatTime';

interface TrackListProps {
  tracks: Track[];
  showArtwork?: boolean;
  showIndex?: boolean;
}

export function TrackList({ tracks, showArtwork = false, showIndex = false }: TrackListProps) {
  const { playerState, playTrack, togglePlayPause } = usePlayerContext();

  const handleTrackClick = (track: Track, index: number) => {
    if (playerState.currentTrack?.id === track.id) {
      togglePlayPause();
    } else {
      playTrack(track, tracks, index);
    }
  };

  return (
    <div className="space-y-1">
      {tracks.map((track, index) => {
        const isCurrentTrack = playerState.currentTrack?.id === track.id;
        const isPlaying = isCurrentTrack && playerState.isPlaying;

        return (
          <motion.div
            key={track.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group flex items-center space-x-4 p-2 rounded-md hover:bg-gray-800/50 transition-colors cursor-pointer"
            onClick={() => handleTrackClick(track, index)}
          >
            {/* Index/Play Button */}
            <div className="w-6 flex items-center justify-center">
              {showIndex && !isCurrentTrack && (
                <span className="text-sm text-gray-400 group-hover:hidden">
                  {index + 1}
                </span>
              )}
              {isCurrentTrack ? (
                <button className="text-green-500">
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
              ) : (
                <button className="hidden group-hover:block text-white">
                  <Play size={16} />
                </button>
              )}
            </div>

            {/* Artwork */}
            {showArtwork && (
              <img
                src={track.cover_url}
                alt={track.title}
                className="w-10 h-10 rounded object-cover"
              />
            )}

            {/* Track Info */}
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate ${
                isCurrentTrack ? 'text-green-500' : 'text-white'
              }`}>
                {track.title}
              </p>
              <p className="text-xs text-gray-400 truncate">
                {track.artist}
              </p>
            </div>

            {/* Album */}
            <div className="hidden md:block w-48">
              <p className="text-sm text-gray-400 truncate">
                {track.album}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Heart size={16} />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>

            {/* Duration */}
            <span className="text-sm text-gray-400 w-12 text-right">
              {formatTime(track.duration)}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}