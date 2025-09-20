import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Menu, Zap, BarChart3, Settings, LogOut } from 'lucide-react';

export default function AppShell({ user, currentView, onViewChange, onLogin, onLogout }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">AuraFlow</span>
            </div>
          </div>

          {/* Navigation */}
          {user && (
            <nav className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => onViewChange('dashboard')}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  currentView === 'dashboard'
                    ? 'bg-white/20 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                Projects
              </button>
              <button
                onClick={() => onViewChange('analytics')}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  currentView === 'analytics'
                    ? 'bg-white/20 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <BarChart3 className="w-4 h-4 inline mr-1" />
                Analytics
              </button>
            </nav>
          )}

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <ConnectButton />
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {user.email?.[0]?.toUpperCase() || 'U'}
                    </span>
                  </div>
                  <button
                    onClick={onLogout}
                    className="text-gray-300 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <button
                onClick={onLogin}
                className="btn-primary"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}