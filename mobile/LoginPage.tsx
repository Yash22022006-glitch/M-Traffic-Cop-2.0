
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, User as UserIcon, ArrowRight, Activity, MapPin, Search } from 'lucide-react';
import { signInUser } from '../services/api';
import { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
  onLoginError: (message: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onLoginError }) => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handlePortalSelect = async (type: 'police' | 'public') => {
    setIsAuthenticating(true);
    try {
      // murugan&222 is Admin (Police HQ)
      // murugan_222 is Public (User Portal)
      const identifier = type === 'police' ? 'murugan&222' : 'murugan_222';
      const user = await signInUser(identifier, '123');
      onLogin(user);
    } catch (error: any) {
      onLoginError(error.message || 'Failed to enter portal.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Background Accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        {/* Header */}
        <div className="text-center mb-4">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="inline-block p-2 bg-indigo-600 rounded-xl shadow-2xl shadow-indigo-600/20 mb-2"
          >
            <Shield className="w-5 h-5 text-white" />
          </motion.div>
          <h1 className="text-xl md:text-3xl font-black tracking-tighter mb-0.5 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
            M-TRAFFIC COP
          </h1>
          <p className="text-gray-400 text-[7px] md:text-[9px] font-medium tracking-[0.4em] uppercase">
            Next-Gen AI Traffic Enforcement
          </p>
        </div>

        {/* Portal Selection Grid - Stacked for maximum vertical efficiency */}
        <div className="grid gap-2">
          {/* Police Portal */}
          <motion.button
            whileHover={{ scale: 1.01, x: 2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => handlePortalSelect('police')}
            disabled={isAuthenticating}
            className="group relative bg-gray-900/40 border border-white/5 p-2 rounded-xl text-left transition-all hover:bg-indigo-600/10 hover:border-indigo-500/30 overflow-hidden"
          >
            <div className="flex items-center space-x-3 relative z-10">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/20">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-bold leading-none mb-0.5">Police Portal</h2>
                <p className="text-gray-500 text-[8px] leading-tight truncate">
                  HQ Command & Dispatch
                </p>
              </div>
              <div className="flex items-center text-indigo-400 font-bold text-[7px] tracking-widest uppercase group-hover:translate-x-1 transition-transform shrink-0">
                ENTER <ArrowRight className="ml-1 w-2 h-2" />
              </div>
            </div>
          </motion.button>

          {/* Public Portal */}
          <motion.button
            whileHover={{ scale: 1.01, x: 2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => handlePortalSelect('public')}
            disabled={isAuthenticating}
            className="group relative bg-gray-900/40 border border-white/5 p-2 rounded-xl text-left transition-all hover:bg-blue-600/10 hover:border-blue-500/30 overflow-hidden"
          >
            <div className="flex items-center space-x-3 relative z-10">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/20">
                <UserIcon className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-bold leading-none mb-0.5">User Portal</h2>
                <p className="text-gray-500 text-[8px] leading-tight truncate">
                  Reports & Case Status
                </p>
              </div>
              <div className="flex items-center text-blue-400 font-bold text-[7px] tracking-widest uppercase group-hover:translate-x-1 transition-transform shrink-0">
                ENTER <ArrowRight className="ml-1 w-2 h-2" />
              </div>
            </div>
          </motion.button>
        </div>

        {/* Loading State */}
        {isAuthenticating && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center z-50"
          >
            <div className="w-10 h-10 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-indigo-400 font-black tracking-widest uppercase text-[10px]">Syncing with Secure HQ...</p>
          </motion.div>
        )}

        {/* Footer */}
        <div className="mt-4 text-center opacity-20">
          <p className="text-[6px] font-bold tracking-[0.5em] uppercase text-gray-500">
            Vision Intelligence Engine v4.0
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;

