import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
import { useSpotify } from '../hooks/useSpotify';
import toast from 'react-hot-toast';

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signIn, signUp } = useAuth();
  const { login: spotifyLogin } = useSpotify();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) {
          // If it's the demo account and credentials are invalid, suggest creating it
          if (email === 'demo@musicfy.com' && error.message.includes('Invalid login credentials')) {
            toast.error('Demo account not found. Please create it first by switching to Sign Up.');
            setLoading(false);
            return;
          }
          throw error;
        }
        toast.success('Welcome back!');
      } else {
        const { error } = await signUp(email, password, username);
        if (error) {
          // Handle case where user already exists
          if (error.message.includes('already registered')) {
            toast.error('This email is already registered. Please sign in instead.');
            setIsLogin(true);
            setLoading(false);
            return;
          }
          throw error;
        }
        toast.success('Account created successfully! You can now sign in.');
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      let errorMessage = 'Something went wrong';
      
      if (error.message.includes('Invalid login credentials')) {
        errorMessage = 'Invalid email or password. Please check your credentials.';
      } else if (error.message.includes('Email not confirmed')) {
        errorMessage = 'Please check your email and confirm your account.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setEmail('demo@musicfy.com');
    setPassword('demo123');
    setUsername('Demo User');
    setIsLogin(true);
  };

  const handleCreateDemoAccount = async () => {
    setLoading(true);
    try {
      const { error } = await signUp('demo@musicfy.com', 'demo123', 'Demo User');
      if (error) {
        if (error.message.includes('already registered')) {
          toast.success('Demo account already exists! You can sign in now.');
          handleDemoLogin();
        } else {
          throw error;
        }
      } else {
        toast.success('Demo account created! You can now sign in.');
        handleDemoLogin();
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to create demo account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-green-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Music<span className="text-green-500">fy</span>
          </h1>
          <p className="text-gray-400">
            {isLogin ? 'Welcome back' : 'Join the music revolution'}
          </p>
        </motion.div>

        {/* Auth Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <Input
                label="Username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
              />
            )}
            
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
            
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />

            <Button
              type="submit"
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Loading...' : (isLogin ? 'Sign In' : 'Create Account')}
            </Button>
          </form>

          {/* Spotify Login */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-black/50 text-gray-400">Or continue with</span>
              </div>
            </div>
            
            <Button
              type="button"
              onClick={spotifyLogin}
              className="w-full mt-4 bg-green-600 hover:bg-green-500 text-white"
              variant="secondary"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.479 12.84c.361.181.54.78.481 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
              Continue with Spotify
            </Button>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-green-500 hover:text-green-400 text-sm font-medium transition-colors"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : 'Already have an account? Sign in'
              }
            </button>
          </div>

          {/* Demo Account Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700"
          >
            <h4 className="text-sm font-medium text-white mb-3">Demo Account</h4>
            <div className="space-y-2 mb-3">
              <p className="text-xs text-gray-400">
                Email: demo@musicfy.com
              </p>
              <p className="text-xs text-gray-400">
                Password: demo123
              </p>
            </div>
            <div className="flex space-x-2">
              <Button
                type="button"
                onClick={handleDemoLogin}
                disabled={loading}
                className="flex-1 text-xs py-2"
                variant="secondary"
              >
                Use Demo
              </Button>
              <Button
                type="button"
                onClick={handleCreateDemoAccount}
                disabled={loading}
                className="flex-1 text-xs py-2"
                variant="secondary"
              >
                Create Demo
              </Button>
            </div>
          </motion.div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center space-y-2"
        >
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-400">
            <span>✨ Premium Quality</span>
            <span>🎵 Unlimited Music</span>
            <span>📱 Cross-Device</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}