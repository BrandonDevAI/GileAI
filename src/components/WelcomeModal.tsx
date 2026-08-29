"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { X, Coins, Sparkles, Heart } from 'lucide-react';
import { useRouter } from "next/navigation"

const WelcomeModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter()

  useEffect(() => {
    const hasVisited = localStorage.getItem('gileai-visited-v2');
    if (!hasVisited) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('gileai-visited-v2', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-md animate-fade-in"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md bg-gradient-to-br from-slate-900 via-purple-900/40 to-slate-900 rounded-3xl shadow-2xl border border-white/10 p-8 animate-scale-in">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Heart className="w-24 h-24 text-pink-500" />
        </div>

        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5 text-white/50" />
        </button>

        {/* Content */}
        <div className="text-center">
          {/* Icon/Badge */}
          <div className="relative inline-flex items-center justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Coins className="w-10 h-10 text-white animate-pulse" />
            </div>
            <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400" />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-black text-white mb-3">
            ¡Bienvenido a <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">GileAI</span>!
          </h2>

          {/* Subtitle */}
          <p className="text-gray-300 text-base leading-relaxed mb-6">
            Te regalamos <span className="text-yellow-400 font-bold">5 monedas iniciales</span> para que empieces a ligar con frases diseñadas por expertos.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3 text-left p-3 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300">
              <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400 shrink-0">1</div>
              <p>Cada frase que generes consume <span className="text-white font-medium">1 moneda</span>.</p>
            </div>
            <div className="flex items-center gap-3 text-left p-3 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">2</div>
              <p>Regístrate para obtener <span className="text-white font-medium">5 monedas más</span> gratis.</p>
            </div>
          </div>

          {/* CTA */}
          <Button
            onClick={() => {
              handleClose();
              router.push('/app');
            }}
            className="w-full h-14 text-lg font-bold bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white rounded-2xl shadow-xl shadow-pink-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            ¡Empezar a ligar! 🚀
          </Button>

          <p className="mt-4 text-xs text-gray-500">
            Sin suscripciones automáticas. Sin trampas.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
