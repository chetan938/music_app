// Spotify Web Playback SDK integration
declare global {
  interface Window {
    onSpotifyWebPlaybackSDKReady: () => void;
    Spotify: any;
  }
}

export class SpotifyWebPlayback {
  private player: any = null;
  private deviceId: string | null = null;
  private accessToken: string | null = null;
  private isInitialized = false;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
    this.initializeSDK();
  }

  private initializeSDK() {
    // Load Spotify Web Playback SDK
    const script = document.createElement('script');
    script.src = 'https://sdk.scdn.co/spotify-player.js';
    script.async = true;
    document.head.appendChild(script);

    window.onSpotifyWebPlaybackSDKReady = () => {
      this.createPlayer();
    };
  }

  private createPlayer() {
    this.player = new window.Spotify.Player({
      name: 'Musicfy Web Player',
      getOAuthToken: cb => { cb(this.accessToken!); },
      volume: 0.5
    });

    // Error handling
    this.player.addListener('initialization_error', ({ message }: { message: string }) => {
      console.error('Failed to initialize Spotify player:', message);
    });

    this.player.addListener('authentication_error', ({ message }: { message: string }) => {
      console.error('Failed to authenticate with Spotify:', message);
    });

    this.player.addListener('account_error', ({ message }: { message: string }) => {
      console.error('Failed to validate Spotify account:', message);
    });

    this.player.addListener('playback_error', ({ message }: { message: string }) => {
      console.error('Failed to perform playback:', message);
    });

    // Playback status updates
    this.player.addListener('player_state_changed', (state: any) => {
      console.log('Player state changed:', state);
    });

    // Ready
    this.player.addListener('ready', ({ device_id }: { device_id: string }) => {
      console.log('Ready with Device ID', device_id);
      this.deviceId = device_id;
      this.isInitialized = true;
    });

    // Not Ready
    this.player.addListener('not_ready', ({ device_id }: { device_id: string }) => {
      console.log('Device ID has gone offline', device_id);
    });

    // Connect to the player
    this.player.connect();
  }

  // Play a track by Spotify URI
  async playTrack(spotifyUri: string) {
    if (!this.isInitialized || !this.deviceId) {
      throw new Error('Player not ready yet');
    }

    try {
      const response = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${this.deviceId}`, {
        method: 'PUT',
        body: JSON.stringify({ uris: [spotifyUri] }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to start playback');
      }

      return true;
    } catch (error) {
      console.error('Error playing track:', error);
      throw error;
    }
  }

  // Play a playlist
  async playPlaylist(playlistUri: string, trackIndex: number = 0) {
    if (!this.isInitialized || !this.deviceId) {
      throw new Error('Player not ready yet');
    }

    try {
      const response = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${this.deviceId}`, {
        method: 'PUT',
        body: JSON.stringify({ 
          context_uri: playlistUri,
          offset: { position: trackIndex }
        }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to start playlist playback');
      }

      return true;
    } catch (error) {
      console.error('Error playing playlist:', error);
      throw error;
    }
  }

  // Resume playback
  async resume() {
    if (!this.isInitialized || !this.deviceId) {
      throw new Error('Player not ready yet');
    }

    try {
      const response = await fetch('https://api.spotify.com/v1/me/player/play', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      return response.ok;
    } catch (error) {
      console.error('Error resuming playback:', error);
      return false;
    }
  }

  // Pause playback
  async pause() {
    if (!this.isInitialized || !this.deviceId) {
      throw new Error('Player not ready yet');
    }

    try {
      const response = await fetch('https://api.spotify.com/v1/me/player/pause', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      return response.ok;
    } catch (error) {
      console.error('Error pausing playback:', error);
      return false;
    }
  }

  // Skip to next track
  async next() {
    if (!this.isInitialized || !this.deviceId) {
      throw new Error('Player not ready yet');
    }

    try {
      const response = await fetch('https://api.spotify.com/v1/me/player/next', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      return response.ok;
    } catch (error) {
      console.error('Error skipping to next track:', error);
      return false;
    }
  }

  // Skip to previous track
  async previous() {
    if (!this.isInitialized || !this.deviceId) {
      throw new Error('Player not ready yet');
    }

    try {
      const response = await fetch('https://api.spotify.com/v1/me/player/previous', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      return response.ok;
    } catch (error) {
      console.error('Error skipping to previous track:', error);
      return false;
    }
  }

  // Set volume (0.0 to 1.0)
  async setVolume(volume: number) {
    if (!this.isInitialized || !this.deviceId) {
      throw new Error('Player not ready yet');
    }

    try {
      const response = await fetch(`https://api.spotify.com/v1/me/player/volume?volume_percent=${Math.round(volume * 100)}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      return response.ok;
    } catch (error) {
      console.error('Error setting volume:', error);
      return false;
    }
  }

  // Seek to position in track (in milliseconds)
  async seekTo(position: number) {
    if (!this.isInitialized || !this.deviceId) {
      throw new Error('Player not ready yet');
    }

    try {
      const response = await fetch(`https://api.spotify.com/v1/me/player/seek?position_ms=${position}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      return response.ok;
    } catch (error) {
      console.error('Error seeking to position:', error);
      return false;
    }
  }

  // Get current playback state
  async getCurrentPlaybackState() {
    try {
      const response = await fetch('https://api.spotify.com/v1/me/player', {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      if (!response.ok) {
        return null;
      }

      return response.json();
    } catch (error) {
      console.error('Error getting playback state:', error);
      return null;
    }
  }

  // Check if player is ready
  isReady() {
    return this.isInitialized && this.deviceId !== null;
  }

  // Disconnect player
  disconnect() {
    if (this.player) {
      this.player.disconnect();
    }
  }
}
