import { useState, useEffect } from 'react';
import { getSpotifyAuthUrl, getSpotifyToken, spotifyApi } from '../lib/spotify';
import { SpotifyWebPlayback } from '../lib/spotifyWebPlayback';

interface SpotifyUser {
  id: string;
  display_name: string;
  email: string;
  images: Array<{ url: string }>;
}

interface SpotifyTrack {
  id: string;
  name: string;
  artists: Array<{ name: string }>;
  album: {
    name: string;
    images: Array<{ url: string }>;
  };
  duration_ms: number;
  uri: string;
}

interface SpotifyPlaylist {
  id: string;
  name: string;
  description: string;
  images: Array<{ url: string }>;
  tracks: {
    total: number;
    items: Array<{ track: SpotifyTrack }>;
  };
}

export const useSpotify = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [user, setUser] = useState<SpotifyUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [webPlayback, setWebPlayback] = useState<SpotifyWebPlayback | null>(null);
  const [currentPlayback, setCurrentPlayback] = useState<any>(null);

  // Check if user is returning from Spotify auth
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    
    if (code) {
      handleSpotifyCallback(code);
    }
  }, []);

  // Check for existing token in localStorage
  useEffect(() => {
    const token = localStorage.getItem('spotify_access_token');
    if (token) {
      setAccessToken(token);
      fetchUserProfile(token);
    }
  }, []);

  const handleSpotifyCallback = async (code: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const tokenData = await getSpotifyToken(code);
      const { access_token, refresh_token } = tokenData;
      
      // Store tokens
      localStorage.setItem('spotify_access_token', access_token);
      if (refresh_token) {
        localStorage.setItem('spotify_refresh_token', refresh_token);
      }
      
      setAccessToken(access_token);
      await fetchUserProfile(access_token);
      
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
      
    } catch (err) {
      setError('Failed to authenticate with Spotify');
      console.error('Spotify auth error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUserProfile = async (token: string) => {
    try {
      const userData = await spotifyApi.get<SpotifyUser>('/me', token);
      setUser(userData);
    } catch (err) {
      console.error('Failed to fetch user profile:', err);
    }
  };

  const login = () => {
    const authUrl = getSpotifyAuthUrl();
    window.location.href = authUrl;
  };

  const logout = () => {
    localStorage.removeItem('spotify_access_token');
    localStorage.removeItem('spotify_refresh_token');
    setAccessToken(null);
    setUser(null);
  };

  const searchTracks = async (query: string): Promise<SpotifyTrack[]> => {
    if (!accessToken) throw new Error('Not authenticated');
    
    try {
      const response = await spotifyApi.searchTracks(query, accessToken) as { tracks?: { items: SpotifyTrack[] } };
      return response.tracks?.items || [];
    } catch (err) {
      console.error('Search failed:', err);
      throw err;
    }
  };

  const getUserPlaylists = async (): Promise<SpotifyPlaylist[]> => {
    if (!accessToken) throw new Error('Not authenticated');
    
    try {
      const response = await spotifyApi.getPlaylists(accessToken) as { items?: SpotifyPlaylist[] };
      return response.items || [];
    } catch (err) {
      console.error('Failed to fetch playlists:', err);
      throw err;
    }
  };

  const getTopTracks = async (): Promise<SpotifyTrack[]> => {
    if (!accessToken) throw new Error('Not authenticated');
    
    try {
      const response = await spotifyApi.getTopTracks(accessToken) as { items?: SpotifyTrack[] };
      return response.items || [];
    } catch (err) {
      console.error('Failed to fetch top tracks:', err);
      throw err;
    }
  };

  // Initialize Web Playback SDK when we get an access token
  useEffect(() => {
    if (accessToken && !webPlayback) {
      const player = new SpotifyWebPlayback(accessToken);
      setWebPlayback(player);
    }
  }, [accessToken, webPlayback]);

  // Playback methods
  const playTrack = async (spotifyUri: string) => {
    if (!webPlayback) throw new Error('Player not ready');
    return await webPlayback.playTrack(spotifyUri);
  };

  const playPlaylist = async (playlistUri: string, trackIndex: number = 0) => {
    if (!webPlayback) throw new Error('Player not ready');
    return await webPlayback.playPlaylist(playlistUri, trackIndex);
  };

  const pause = async () => {
    if (!webPlayback) throw new Error('Player not ready');
    return await webPlayback.pause();
  };

  const resume = async () => {
    if (!webPlayback) throw new Error('Player not ready');
    return await webPlayback.resume();
  };

  const next = async () => {
    if (!webPlayback) throw new Error('Player not ready');
    return await webPlayback.next();
  };

  const previous = async () => {
    if (!webPlayback) throw new Error('Player not ready');
    return await webPlayback.previous();
  };

  const setVolume = async (volume: number) => {
    if (!webPlayback) throw new Error('Player not ready');
    return await webPlayback.setVolume(volume);
  };

  const seekTo = async (position: number) => {
    if (!webPlayback) throw new Error('Player not ready');
    return await webPlayback.seekTo(position);
  };

  const getPlaybackState = async () => {
    if (!webPlayback) return null;
    const state = await webPlayback.getCurrentPlaybackState();
    setCurrentPlayback(state);
    return state;
  };

  return {
    // State
    accessToken,
    user,
    isLoading,
    error,
    isAuthenticated: !!accessToken,
    webPlayback,
    currentPlayback,
    
    // Actions
    login,
    logout,
    searchTracks,
    getUserPlaylists,
    getTopTracks,
    
    // Playback
    playTrack,
    playPlaylist,
    pause,
    resume,
    next,
    previous,
    setVolume,
    seekTo,
    getPlaybackState,
  };
}; 