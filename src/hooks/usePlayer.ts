import { useState, useRef, useEffect } from 'react';
import { Track, PlayerState } from '../types';

export function usePlayer() {
  const audioRef = useRef<HTMLAudioElement>(new Audio());
  const [playerState, setPlayerState] = useState<PlayerState>({
    currentTrack: null,
    isPlaying: false,
    queue: [],
    currentIndex: 0,
    shuffle: false,
    repeat: 'off',
    volume: 0.7,
    position: 0,
    duration: 0,
  });

  useEffect(() => {
    const audio = audioRef.current;
    
    const updateTime = () => {
      setPlayerState(prev => ({
        ...prev,
        position: audio.currentTime,
        duration: audio.duration || 0,
      }));
    };

    const handleEnded = () => {
      if (playerState.repeat === 'track') {
        audio.currentTime = 0;
        audio.play();
      } else {
        skipToNext();
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadedmetadata', updateTime);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadedmetadata', updateTime);
    };
  }, [playerState.repeat]);

  const playTrack = (track: Track, queue?: Track[], index?: number) => {
    const audio = audioRef.current;
    
    setPlayerState(prev => ({
      ...prev,
      currentTrack: track,
      queue: queue || [track],
      currentIndex: index || 0,
      isPlaying: true,
    }));

    audio.src = track.audio_url;
    audio.volume = playerState.volume;
    audio.play();
  };

  const togglePlayPause = () => {
    const audio = audioRef.current;
    
    if (playerState.isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    
    setPlayerState(prev => ({
      ...prev,
      isPlaying: !prev.isPlaying,
    }));
  };

  const skipToNext = () => {
    const nextIndex = (playerState.currentIndex + 1) % playerState.queue.length;
    const nextTrack = playerState.queue[nextIndex];
    
    if (nextTrack) {
      playTrack(nextTrack, playerState.queue, nextIndex);
    }
  };

  const skipToPrevious = () => {
    const prevIndex = playerState.currentIndex === 0 
      ? playerState.queue.length - 1 
      : playerState.currentIndex - 1;
    const prevTrack = playerState.queue[prevIndex];
    
    if (prevTrack) {
      playTrack(prevTrack, playerState.queue, prevIndex);
    }
  };

  const seekTo = (position: number) => {
    const audio = audioRef.current;
    audio.currentTime = position;
    setPlayerState(prev => ({ ...prev, position }));
  };

  const setVolume = (volume: number) => {
    const audio = audioRef.current;
    audio.volume = volume;
    setPlayerState(prev => ({ ...prev, volume }));
  };

  const toggleShuffle = () => {
    setPlayerState(prev => ({ ...prev, shuffle: !prev.shuffle }));
  };

  const toggleRepeat = () => {
    const modes: PlayerState['repeat'][] = ['off', 'playlist', 'track'];
    const currentIndex = modes.indexOf(playerState.repeat);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setPlayerState(prev => ({ ...prev, repeat: nextMode }));
  };

  return {
    playerState,
    playTrack,
    togglePlayPause,
    skipToNext,
    skipToPrevious,
    seekTo,
    setVolume,
    toggleShuffle,
    toggleRepeat,
  };
}