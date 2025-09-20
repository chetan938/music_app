export interface User {
  id: string;
  email: string;
  username: string;
  display_name: string;
  avatar_url?: string;
  is_premium: boolean;
  created_at: string;
  updated_at: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  cover_url: string;
  audio_url: string;
  genre: string;
  release_date: string;
  play_count: number;
  is_liked: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  cover_url: string;
  owner_id: string;
  owner_name: string;
  is_public: boolean;
  is_collaborative: boolean;
  track_count: number;
  duration: number;
  created_at: string;
  updated_at: string;
  tracks?: Track[];
}

export interface Artist {
  id: string;
  name: string;
  image_url: string;
  genre: string;
  monthly_listeners: number;
  is_verified: boolean;
  bio: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  cover_url: string;
  release_date: string;
  track_count: number;
  duration: number;
  genre: string;
}

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  queue: Track[];
  currentIndex: number;
  shuffle: boolean;
  repeat: 'off' | 'track' | 'playlist';
  volume: number;
  position: number;
  duration: number;
}

export interface SearchResults {
  tracks: Track[];
  artists: Artist[];
  albums: Album[];
  playlists: Playlist[];
}