import { Shield, Menu, X, SunMedium, Moon } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

type NavbarProps = {
  currentPage: string;
  onNavigate: (page: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
};

export const Navbar = ({ currentPage, onNavigate, theme, onToggleTheme }: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();

  const navItems = user
    ? [
        { label: 'Home', value: 'home' },
        { label: 'Dashboard', value: 'dashboard' },
        { label: 'Scanner', value: 'scanner' },
        { label: 'Wallet', value: 'wallet' },
      ]
    : [{ label: 'Home', value: 'home' }];

  return (
    <nav className="bg-black/95 dark:bg-black/95 backdrop-blur-md border-b border-green-500/20 sticky top-0 z-50 shadow-lg shadow-green-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-2 rounded-lg group-hover:from-green-400 group-hover:to-green-500 transition-all duration-300 shadow-lg shadow-green-500/50">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent group-hover:from-green-300 group-hover:to-green-400 transition-all duration-300">
              Z+
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`text-sm font-medium transition-all duration-300 ${
                  currentPage === item.value
                    ? 'text-green-400 font-semibold'
                    : 'text-gray-300 hover:text-green-400 dark:text-gray-300 dark:hover:text-green-400'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-full border border-green-500/30 hover:bg-green-500/10 hover:border-green-500/50 transition-all duration-300"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-green-400" />
              ) : (
                <SunMedium className="w-4 h-4 text-green-400" />
              )}
            </button>
            {user ? (
              <div className="flex items-center space-x-4">
                {profile && (
                  <span                   className="text-sm text-green-400">
                    {profile.free_scans_used}/5 free scans
                  </span>
                )}
                <button
                  onClick={signOut}
                  className="text-sm font-medium text-gray-300 hover:text-green-400 transition-all duration-300"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => onNavigate('auth')}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-lg font-medium hover:from-green-400 hover:to-green-500 transition-all duration-300 shadow-lg shadow-green-500/50 hover:shadow-green-500/70 transform hover:scale-105"
              >
                Get Started
              </button>
            )}
          </div>

          <button
            className="md:hidden text-green-400 hover:text-green-300 transition-colors duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-black/98 border-t border-green-500/20 backdrop-blur-md">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onNavigate(item.value);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  currentPage === item.value
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'text-gray-300 hover:bg-green-500/10 hover:text-green-400'
                }`}
              >
                {item.label}
              </button>
            ))}
            {user ? (
              <button
                onClick={() => {
                  signOut();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-green-500/10 hover:text-green-400 transition-all duration-300"
              >
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => {
                  onNavigate('auth');
                  setMobileMenuOpen(false);
                }}
                className="block w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg font-medium hover:from-green-400 hover:to-green-500 transition-all duration-300 shadow-lg shadow-green-500/50"
              >
                Get Started
              </button>
            )}
            <div className="pt-3 border-t border-green-500/20 flex items-center justify-between px-1">
              <span className="text-xs text-green-400/70">Theme</span>
              <button
                onClick={() => {
                  onToggleTheme();
                }}
                aria-label="Toggle color theme"
                className="p-2 rounded-full border border-green-500/30 hover:bg-green-500/10 hover:border-green-500/50 transition-all duration-300"
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 text-gray-700" />
                ) : (
                  <SunMedium className="w-4 h-4 text-yellow-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
