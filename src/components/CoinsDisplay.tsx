'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Coins, Sparkles, Crown } from 'lucide-react';

const CoinsDisplay: React.FC = () => {
    const { coinsState, user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 animate-pulse">
                <div className="w-4 h-4 rounded-full bg-yellow-400/50" />
                <div className="w-6 h-3 bg-white/20 rounded" />
            </div>
        );
    }

    return (
        <div className="flex items-center gap-3">
            {/* Coins indicator */}
            <div className="relative group">
                <div className={`
          flex items-center gap-2 px-4 py-2 rounded-full
          ${coinsState.isPremium
                        ? 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30'
                        : 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30'
                    }
          transition-all duration-300 hover:scale-105
        `}>
                    {coinsState.isPremium ? (
                        <>
                            <Crown className="w-4 h-4 text-yellow-400 animate-pulse" />
                            <span className="text-sm font-bold text-yellow-400">∞</span>
                            <Sparkles className="w-3 h-3 text-yellow-400" />
                        </>
                    ) : (
                        <>
                            <Coins className="w-4 h-4 text-yellow-400" />
                            <span className={`text-sm font-bold ${coinsState.coins > 2 ? 'text-green-400' :
                                coinsState.coins > 0 ? 'text-yellow-400' :
                                    'text-red-400'
                                }`}>
                                {coinsState.coins}
                            </span>
                        </>
                    )}
                </div>

                {/* Tooltip */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    {coinsState.isPremium
                        ? '✨ Frases ilimitadas'
                        : `${coinsState.coins} monedas restantes`
                    }
                </div>
            </div>


        </div>
    );
};

export default CoinsDisplay;
