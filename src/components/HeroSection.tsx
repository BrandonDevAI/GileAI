"use client";

import React from 'react';
import { Play, Star } from 'lucide-react';
import FloatingHearts from './FloatingHearts';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen gradient-hero pt-24 pb-16 flex items-center overflow-hidden">
      <FloatingHearts />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card shadow-card border border-border/50 mb-8 animate-slide-up">
            <span className="text-lg">✨</span>
            <span className="text-sm font-medium text-muted-foreground">+1K Usuarios. Simple y Efectivo.</span>
          </div>

          {/* Title */}
          <h1 className="block text-gray-900 mb-2 text-5xl sm:text-6xl md:text-7xl font-black text-black leading-tight mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Ser directo sin cagarla
            <br />
            <span className="block bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-600 bg-clip-text text-transparent">ahora es posible.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            GileAI usa IA para decir lo correcto, en el momento exacto.
          </p>

          {/* App Buttons */}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            {/* App Store Button */}
            <button onClick={() => window.location.href = "/app"} className="flex items-center gap-3 px-6 py-3 bg-foreground text-background rounded-xl hover:opacity-90 transition-opacity shadow-lg">
              <img src="/ya.gif" width={100} height={100} alt="" className='m-0 p-0' />
              <div className="text-left">
                <div className="text-xs opacity-80">Empezar Gratis a</div>
                <div className="text-xl font-semibold">GILEAR!!</div>
              </div>
            </button>

            {/* Google Play Button */}
            <button className="flex items-center gap-3 px-6 py-3 bg-secondary text-secondary-foreground rounded-xl border border-border hover:bg-secondary/80 transition-colors">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 " viewBox="0 0 24 24" fill="currentColor"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"></path></svg>
              <div className="text-left">
                <div className="text-xs text-muted-foreground">Descargar en</div>
                <div className="text-base font-semibold">Google Play</div>
              </div>
            </button>
          </div>

          {/* Social Proof */}
          <div className="inline-flex items-center gap-4 px-5 py-3 rounded-full bg-card shadow-card border border-border/50 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            {/* Avatars */}
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 border-2 border-card flex items-center justify-center text-xs text-white font-bold">A</div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 border-2 border-card flex items-center justify-center text-xs text-white font-bold">M</div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-500 border-2 border-card flex items-center justify-center text-xs text-white font-bold">L</div>
            </div>

            <span className="text-sm font-medium text-foreground">+1K Usuarios</span>

            <div className="w-px h-5 bg-border" />

            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-sm font-semibold text-foreground ml-1">4.9/5</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
