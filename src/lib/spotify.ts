// Spotify API configuration and authentication
const SPOTIFY_CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const SPOTIFY_CLIENT_SECRET = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;

if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET) {
  throw new Error('Missing Spotify environment variables. Please check your .env file.');
}

// Spotify API endpoints
export const SPOTIFY_CONFIG = {
  clientId: SPOTIFY_CLIENT_ID,
  clientSecret: SPOTIFY_CLIENT_SECRET,
  authUrl: 'https://accounts.spotify.com/authorize',
  tokenUrl: 'https://accounts.spotify.com/api/token',
  apiBase: 'https://api.spotify.com/v1',
  redirectUri: window.location.origin + '/callback', // You can customize this
  scopes: [
    'user-read-private',
    'user-read-email',
    'user-read-playback-state',
    'user-modify-playback-state',
    'user-read-currently-playing',
    'playlist-read-private',
    'playlist-read-collaborative',
    'streaming'
  ].join(' ')
};

// Generate Spotify authorization URL
export const getSpotifyAuthUrl = () => {
  const params = new URLSearchParams({
    client_id: SPOTIFY_CONFIG.clientId,
    response_type: 'code',
    redirect_uri: SPOTIFY_CONFIG.redirectUri,
    scope: SPOTIFY_CONFIG.scopes,
    state: Math.random().toString(36).substring(7) // Random state for security
  });
  
  return `${SPOTIFY_CONFIG.authUrl}?${params.toString()}`;
};

// Exchange authorization code for access token
export const getSpotifyToken = async (code: string) => {
  const response = await fetch(SPOTIFY_CONFIG.tokenUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${btoa(`${SPOTIFY_CONFIG.clientId}:${SPOTIFY_CONFIG.clientSecret}`)}`
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: SPOTIFY_CONFIG.redirectUri
    })
  });

  if (!response.ok) {
    throw new Error('Failed to get Spotify token');
  }

  return response.json();
};

// Make authenticated API calls to Spotify
export const spotifyApi = {
  async get<T>(endpoint: string, token: string): Promise<T> {
    const response = await fetch(`${SPOTIFY_CONFIG.apiBase}${endpoint}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Spotify API error: ${response.status}`);
    }

    return response.json();
  },

  // Get user's playlists
  async getPlaylists(token: string) {
    return this.get('/me/playlists', token);
  },

  // Get user's top tracks
  async getTopTracks(token: string) {
    return this.get('/me/top/tracks?limit=20', token);
  },

  // Search for tracks
  async searchTracks(query: string, token: string) {
    return this.get(`/search?q=${encodeURIComponent(query)}&type=track&limit=20`, token);
  }
}; 