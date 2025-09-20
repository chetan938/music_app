import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Heart } from 'lucide-react';
import { usePlayerContext } from '../../context/PlayerContext';
import { formatTime } from '../../utils/formatTime';

export function Player() {
  const { 
    playerState, 
    togglePlayPause, 
    skipToPrevious, 
    skipToNext, 
    seekTo,
    setVolume,
    toggleShuffle,
    toggleRepeat
  } = usePlayerContext();

  const { currentTrack, isPlaying, position, duration, shuffle, repeat, volume } = playerState;

  if (!currentTrack) return null;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const newPosition = (x / width) * duration;
    seekTo(newPosition);
  };

  const handleVolumeChange = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const newVolume = Math.max(0, Math.min(1, x / width));
    setVolume(newVolume);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-gray-900 to-black border-t border-gray-800 px-4 py-3 z-50"
      >
        {/* Mobile Layout */}
        <div className="md:hidden">
          <div className="flex items-center space-x-3">
            <img
              src={currentTrack.cover_url}
              alt={currentTrack.title}
              className="w-12 h-12 rounded-md object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">
                {currentTrack.title}
              </p>
              <p className="text-gray-400 text-xs truncate">
                {currentTrack.artist}
              </p>
            </div>
            <button
              onClick={togglePlayPause}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-2">
            <div
              className="h-1 bg-gray-700 rounded-full cursor-pointer"
              onClick={handleSeek}
            >
              <div
                className="h-full bg-green-500 rounded-full transition-all duration-100"
                style={{ width: `${(position / duration) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between">
          {/* Track Info */}
          <div className="flex items-center space-x-4 w-1/4">
            <img
              src={currentTrack.cover_url}
              alt={currentTrack.title}
              className="w-14 h-14 rounded-md object-cover"
            />
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">
                {currentTrack.title}
              </p>
              <p className="text-gray-400 text-xs truncate">
                {currentTrack.artist}
              </p>
            </div>
            <button className="text-gray-400 hover:text-white transition-colors">
              <Heart size={16} />
            </button>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center space-y-2 w-1/2">
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleShuffle}
                className={`transition-colors ${
                  shuffle ? 'text-green-500' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Shuffle size={16} />
              </button>
              <button
                onClick={skipToPrevious}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <SkipBack size={20} />
              </button>
              <button
                onClick={togglePlayPause}
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button
                onClick={skipToNext}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <SkipForward size={20} />
              </button>
              <button
                onClick={toggleRepeat}
                className={`transition-colors ${
                  repeat !== 'off' ? 'text-green-500' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Repeat size={16} />
                {repeat === 'track' && (
                  <span className="absolute -top-1 -right-1 w-1 h-1 bg-green-500 rounded-full" />
                )}
              </button>
            </div>

            {/* Progress */}
            <div className="flex items-center space-x-2 w-full">
              <span className="text-xs text-gray-400 w-10">
                {formatTime(position)}
              </span>
              <div
                className="flex-1 h-1 bg-gray-700 rounded-full cursor-pointer group"
                onClick={handleSeek}
              >
                <div
                  className="h-full bg-gray-300 rounded-full relative group-hover:bg-green-500 transition-colors"
                  style={{ width: `${(position / duration) * 100}%` }}
                >
                  <div className="absolute -right-1 -top-1 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <span className="text-xs text-gray-400 w-10">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume */}
          <div className="flex items-center space-x-2 w-1/4 justify-end">
            <Volume2 size={16} className="text-gray-400" />
            <div
              className="w-20 h-1 bg-gray-700 rounded-full cursor-pointer group"
              onClick={handleVolumeChange}
            >
              <div
                className="h-full bg-gray-300 rounded-full relative group-hover:bg-green-500 transition-colors"
                style={{ width: `${volume * 100}%` }}
              >
                <div className="absolute -right-1 -top-1 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}