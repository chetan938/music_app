# Spotify Integration Setup

This guide will help you set up Spotify authentication in your Musicfy app.

## Step 1: Get Spotify Credentials

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click "Create App"
4. Fill in the app details:
   - **App name**: Musicfy (or your preferred name)
   - **App description**: Music streaming app
   - **Website**: `http://localhost:5173` (for development)
   - **Redirect URI**: `http://localhost:5173/callback`
5. Click "Save"
6. Copy your **Client ID** and **Client Secret**

## Step 2: Create Environment File

1. In your project root (`C:\Users\CHETAN\Desktop\musicfy\project\`), create a file called `.env`
2. Add your credentials:

```env
# Supabase Configuration (if you have it)
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Spotify Configuration
VITE_SPOTIFY_CLIENT_ID=your_spotify_client_id_here
VITE_SPOTIFY_CLIENT_SECRET=your_spotify_client_secret_here
```

## Step 3: Update Spotify App Settings

1. Go back to your Spotify app in the developer dashboard
2. Click "Edit Settings"
3. Add these redirect URIs:
   - `http://localhost:5173/callback` (for development)
   - `https://yourdomain.com/callback` (for production)
4. Save changes

## Step 4: Test the Integration

1. Start your development server: `npm run dev`
2. Go to your app and click "Continue with Spotify"
3. You should be redirected to Spotify for authorization
4. After authorizing, you'll be redirected back to your app

## Features Available

Once connected, you can:
- Access user's Spotify profile
- Search for tracks
- Get user's playlists
- Get user's top tracks
- Control playback (if you add those scopes)

## Troubleshooting

- **"Missing Spotify environment variables"**: Check your `.env` file
- **Redirect URI mismatch**: Ensure the redirect URI in Spotify dashboard matches your app
- **CORS errors**: Make sure you're using the correct redirect URI

## Security Notes

- Never commit your `.env` file to version control
- The `.env` file is already in `.gitignore`
- Client Secret should be kept secure (though it's exposed in frontend for this demo app)
- For production, consider using a backend to handle the OAuth flow 