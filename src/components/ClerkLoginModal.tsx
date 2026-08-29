'use client';

import React from 'react';
import { X, Coins, Sparkles } from 'lucide-react';
import { useSignIn } from '@clerk/nextjs';
import { OAuthStrategy } from '@clerk/types';

interface ClerkLoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ClerkLoginModal: React.FC<ClerkLoginModalProps> = ({ isOpen, onClose }) => {
    const { signIn } = useSignIn();
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState('');

    if (!isOpen) return null;

    const handleOAuthSignIn = async (strategy: OAuthStrategy) => {
        if (!signIn) return;
        
        setIsLoading(true);
        setError('');

        try {
            await signIn.authenticateWithRedirect({
                strategy,
                redirectUrl: '/app',
                redirectUrlComplete: '/app',
            });
        } catch (err: any) {
            console.error('Error en OAuth:', err);
            setError(err.errors?.[0]?.message || 'Error al iniciar sesión');
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-md bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 rounded-3xl border border-purple-500/30 shadow-2xl shadow-purple-500/20 overflow-hidden animate-scale-in">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-purple-500/10 pointer-events-none" />

                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
                >
                    <X className="w-5 h-5 text-white" />
                </button>

                {/* Content */}
                <div className="relative p-8">
                    {/* Icon */}
                    <div className="flex justify-center mb-6">
                        <div className="relative">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-500 flex items-center justify-center animate-pulse">
                                <Coins className="w-10 h-10 text-white" />
                            </div>
                            <div className="absolute -top-1 -right-1">
                                <Sparkles className="w-6 h-6 text-yellow-400" />
                            </div>
                        </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-bold text-center text-white mb-2">
                        ¡Bienvenido a GileAI!
                    </h2>
                    <p className="text-center text-gray-400 mb-8">
                        Inicia sesión para obtener más monedas y funciones exclusivas
                    </p>

                    {/* OAuth Buttons */}
                    <div className="space-y-3">
                        {/* Google */}
                        <button
                            onClick={() => handleOAuthSignIn('oauth_google')}
                            disabled={isLoading}
                            className="w-full py-4 px-4 rounded-xl bg-white text-gray-700 font-semibold flex items-center justify-center gap-3 hover:bg-gray-100 active:bg-gray-200 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            Continuar con Google
                        </button>

                        {/* Apple */}
                        <button
                            onClick={() => handleOAuthSignIn('oauth_apple')}
                            disabled={isLoading}
                            className="w-full py-4 px-4 rounded-xl bg-black text-white font-semibold flex items-center justify-center gap-3 hover:bg-gray-900 active:bg-gray-800 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed border border-white/10"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                            </svg>
                            Continuar con Apple
                        </button>

                        {/* TikTok */}
                        <button
                            onClick={() => handleOAuthSignIn('oauth_tiktok')}
                            disabled={isLoading}
                            className="w-full py-4 px-4 rounded-xl bg-gradient-to-r from-[#00f2ea] to-[#ff0050] text-white font-semibold flex items-center justify-center gap-3 hover:opacity-90 active:opacity-80 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                            </svg>
                            Continuar con TikTok
                        </button>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div className="mt-4 p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 text-sm text-center">
                            {error}
                        </div>
                    )}

                    {/* Info */}
                    <p className="text-xs text-gray-400 text-center mt-6">
                        Al continuar, aceptas nuestros{' '}
                        <a href="/terminos" className="text-pink-400 hover:text-pink-300">
                            Términos
                        </a>{' '}
                        y{' '}
                        <a href="/privacidad" className="text-pink-400 hover:text-pink-300">
                            Política de Privacidad
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ClerkLoginModal;
