import React, { useState, useEffect } from 'react';
import { useSpotify } from '../hooks/useSpotify';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

export function SpotifyPlayer() {
  const { 
    isAuthenticated, 
    currentPlayback, 
    playTrack, 
    pause, 
    resume, 
    next, 
    previous, 
    setVolume,
    seekTo,
    getPlaybackState 
  } = useSpotify();

  const [volume, setVolume] = useState(0.5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const [progress, setProgress] = useState(0);

  // Update playback state
  useEffect(() => {
    if (currentPlayback) {
      setIsPlaying(!currentPlayback.is_playing);
      setCurrentTrack(currentPlayback.item);
      if (currentPlayback.progress_ms && currentPlayback.item?.duration_ms) {
        setProgress((currentPlayback.progress_ms / currentPlayback.item.duration_ms) * 100);
      }
    }
  }, [currentPlayback]);

  // Poll for playback state updates
  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(() => {
        getPlaybackState();
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isAuthenticated, getPlaybackState]);

  const handlePlayPause = async () => {
    try {
      if (isPlaying) {
        await pause();
      } else {
        await resume();
      }
      setIsPlaying(!isPlaying);
    } catch (error) {
      console.error('Playback error:', error);
    }
  };

  const handleVolumeChange = async (newVolume: number) => {
    setVolume(newVolume);
    try {
      await setVolume(newVolume);
    } catch (error) {
      console.error('Volume change error:', error);
    }
  };

  const handleSeek = async (e: React.MouseEvent<HTMLDivElement>) => {
    if (!currentTrack) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const newProgress = (x / width) * 100;
    const newPosition = (newProgress / 100) * currentTrack.duration_ms;
    
    try {
      await seekTo(newPosition);
      setProgress(newProgress);
    } catch (error) {
      console.error('Seek error:', error);
    }
  };

  const playSampleTrack = async () => {
    // This is a sample Spotify track URI - you can replace with any track
    const sampleTrackUri = 'spotify:track:4iV5W9uYEdYUVa79Axb7Rh'; // "Blinding Lights" by The Weeknd
    try {
      await playTrack(sampleTrackUri);
    } catch (error) {
      console.error('Error playing track:', error);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="p-4 bg-gray-800 rounded-lg">
        <p className="text-white text-center">Please connect to Spotify to use the player</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 max-w-md mx-auto">
      <h3 className="text-white text-lg font-semibold mb-4">Spotify Player</h3>
      
      {/* Sample Track Button */}
      <button
        onClick={playSampleTrack}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg mb-4 transition-colors"
      >
        Play Sample Track
      </button>

      {/* Current Track Info */}
      {currentTrack && (
        <div className="mb-4 p-3 bg-gray-700 rounded-lg">
          <div className="flex items-center space-x-3">
            <img 
              src={currentTrack.album?.images[0]?.url} 
              alt={currentTrack.name}
              className="w-12 h-12 rounded-md"
            />
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium truncate">{currentTrack.name}</p>
              <p className="text-gray-300 text-sm truncate">
                {currentTrack.artists?.map((a: any) => a.name).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Playback Controls */}
      <div className="flex items-center justify-center space-x-4 mb-4">
        <button
          onClick={previous}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <SkipBack size={20} />
        </button>
        
        <button
          onClick={handlePlayPause}
          className="w-12 h-12 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center text-white transition-colors"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
        
        <button
          onClick={next}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <SkipForward size={20} />
        </button>
      </div>

      {/* Progress Bar */}
      {currentTrack && (
        <div className="mb-4">
          <div
            className="h-2 bg-gray-600 rounded-full cursor-pointer"
            onClick={handleSeek}
          >
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>{Math.floor((progress / 100) * (currentTrack.duration_ms / 1000 / 60))}:{Math.floor((progress / 100) * (currentTrack.duration_ms / 1000) % 60).toString().padStart(2, '0')}</span>
            <span>{Math.floor(currentTrack.duration_ms / 1000 / 60)}:{Math.floor((currentTrack.duration_ms / 1000) % 60).toString().padStart(2, '0')}</span>
          </div>
        </div>
      )}

      {/* Volume Control */}
      <div className="flex items-center space-x-2">
        <Volume2 size={16} className="text-gray-400" />
        <div className="flex-1">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>
        <span className="text-gray-400 text-sm w-8">{Math.round(volume * 100)}%</span>
      </div>

      {/* Instructions */}
      <div className="mt-4 p-3 bg-blue-900/20 border border-blue-700/30 rounded-lg">
        <p className="text-blue-300 text-sm">
          💡 <strong>How to play songs:</strong>
        </p>
        <ul className="text-blue-200 text-xs mt-2 space-y-1">
          <li>• Click "Play Sample Track" to play a demo song</li>
          <li>• Use the controls to play/pause, skip, and adjust volume</li>
          <li>• Click the progress bar to seek to different positions</li>
          <li>• Make sure you have Spotify Premium for full playback control</li>
        </ul>
      </div>
    </div>
  );
}
