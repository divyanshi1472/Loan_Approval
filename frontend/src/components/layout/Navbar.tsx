import { useState } from 'react';
import { Moon, Sun, User as UserIcon, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { type User } from '../features/AuthModal';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode, user, onLoginClick, onLogout }: NavbarProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  return (
    <header className="flex justify-between items-center py-6 px-4 md:px-8 mb-8 sticky top-0 bg-background/80 dark:bg-foreground/80 backdrop-blur-md z-50 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white font-extrabold text-xl md:text-2xl shadow-lg shadow-primary-500/30">
            L
          </div>
          <h1 className="text-xl md:text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">
            LoanIntel AI
          </h1>
        </motion.div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={toggleDarkMode}
            className="p-2 md:p-3 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors bg-white/50 dark:bg-slate-800/50 backdrop-blur border border-slate-200 dark:border-slate-700"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-5 h-5 md:w-5 md:h-5 text-amber-400" /> : <Moon className="w-5 h-5 md:w-5 md:h-5 text-indigo-600" />}
          </button>

          {user ? (
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1.5 pr-4 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full bg-slate-200" />
                <span className="text-sm font-bold text-slate-800 dark:text-slate-200 hidden sm:block">{user.username}</span>
              </button>
              
              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-48 bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-slate-700 py-2 z-50 overflow-hidden"
                  >
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 mb-2 sm:hidden">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{user.username}</p>
                    </div>
                    <button 
                      onClick={() => {
                        onLogout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium flex items-center gap-2 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button 
              onClick={onLoginClick}
              className="flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors text-sm"
            >
              <UserIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Log In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
