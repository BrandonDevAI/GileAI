"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut } from 'lucide-react';

const Header: React.FC = () => {
  const { user, coinsState, setShowRegistrationModal, logout } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center">
            <img src="/logo.gif" alt="logo" />
          </div>
          <a href="/" className='text-2xl font-black bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent tracking-tight hover:opacity-80 transition-opacity'>GileAI</a>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {!coinsState.isAuthenticated || !user ? (
            <Button
              onClick={() => setShowRegistrationModal(true)}
              size="sm"
              className="h-9 px-6 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:opacity-90 text-white shadow-button"
            >
              Iniciar Sesión
            </Button>
          ) : (
            <div className="flex items-center gap-3">
              {/* User Avatar and Name */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-pink-500/10 to-purple-600/10 border border-pink-500/20">
                <img 
                  src={'/logo.gif'} 
                  alt={user?.name || 'Usuario'}
                  className="w-7 h-7 rounded-full border-2 border-pink-500/30"
                />
                <span className="text-sm font-medium text-foreground hidden sm:inline">
                  {user?.name || 'Usuario'}
                </span>
              </div>

              {/* Logout Button */}
              <Button
                onClick={() => logout()}
                variant="outline"
                size="sm"
                className="h-9 px-3 border-border/60 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-500 transition-all"
                title="Cerrar sesión"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

