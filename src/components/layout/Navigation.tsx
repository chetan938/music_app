import React from 'react';
import { motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Search, Library, User, Heart, Clock } from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/search', icon: Search, label: 'Search' },
  { to: '/library', icon: Library, label: 'Your Library' },
];

const libraryItems = [
  { to: '/liked', icon: Heart, label: 'Liked Songs' },
  { to: '/recent', icon: Clock, label: 'Recently Played' },
];

export function Navigation() {
  const location = useLocation();

  return (
    <nav className="w-64 bg-black p-6 flex flex-col h-full">
      {/* Logo */}
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">
          Music<span className="text-green-500">fy</span>
        </h1>
      </motion.div>

      {/* Main Navigation */}
      <div className="space-y-2 mb-8">
        {navItems.map((item, index) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                )
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          </motion.div>
        ))}
      </div>

      {/* Library Section */}
      <div className="space-y-2 mb-8">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3">
          Library
        </h3>
        {libraryItems.map((item, index) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: (navItems.length + index) * 0.1 }}
          >
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                )
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          </motion.div>
        ))}
      </div>

      {/* Profile */}
      <motion.div
        className="mt-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            clsx(
              'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200',
              isActive
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            )
          }
        >
          <User size={20} />
          <span>Profile</span>
        </NavLink>
      </motion.div>
    </nav>
  );
}