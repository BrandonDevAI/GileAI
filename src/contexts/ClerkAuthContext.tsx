'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useUser, useAuth as useClerkAuth } from '@clerk/nextjs';
import ClerkLoginModal from '@/components/ClerkLoginModal';

interface CoinsState {
    coins: number;
    isPremium: boolean;
    isAuthenticated: boolean;
    needsRegistration: boolean;
    needsSubscription: boolean;
}

interface AuthContextType {
    user: any | null;
    coinsState: CoinsState;
    isLoading: boolean;
    sessionId: string | null;
    // Coin actions
    consumeCoin: (amount?: number) => Promise<{ success: boolean; needsRegistration?: boolean; needsSubscription?: boolean }>;
    refreshCoins: () => Promise<void>;
    refreshUser: () => Promise<void>;
    // Modal control
    showLoginModal: boolean;
    setShowLoginModal: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Generar ID de sesión único
function generateSessionId(): string {
    return 'sess_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Obtener o crear session ID desde localStorage
function getOrCreateSessionId(): string {
    if (typeof window === 'undefined') return '';

    let sessionId = localStorage.getItem('gileai_session_id');
    if (!sessionId) {
        sessionId = generateSessionId();
        localStorage.setItem('gileai_session_id', sessionId);
    }
    return sessionId;
}

export function ClerkAuthProvider({ children }: { children: ReactNode }) {
    const { user: clerkUser, isLoaded } = useUser();
    const { isSignedIn } = useClerkAuth();
    
    const [coinsState, setCoinsState] = useState<CoinsState>({
        coins: 5,
        isPremium: false,
        isAuthenticated: false,
        needsRegistration: false,
        needsSubscription: false,
    });
    const [isLoading, setIsLoading] = useState(true);
    const [sessionId, setSessionId] = useState<string | null>(null);
    const [showLoginModal, setShowLoginModal] = useState(false);

    // Inicializar session ID
    useEffect(() => {
        const sid = getOrCreateSessionId();
        setSessionId(sid);
    }, []);

    // Sincronizar usuario de Clerk con Supabase
    const syncUserWithSupabase = useCallback(async () => {
        if (!clerkUser || !isSignedIn) return;

        try {
            const response = await fetch('/api/auth/sync-clerk', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    clerkId: clerkUser.id,
                    email: clerkUser.primaryEmailAddress?.emailAddress,
                    name: clerkUser.fullName || clerkUser.firstName || 'Usuario',
                }),
            });

            if (response.ok) {
                const data = await response.json();
                setCoinsState(prev => ({
                    ...prev,
                    coins: data.user.isPremium ? -1 : data.user.coins,
                    isPremium: data.user.isPremium,
                    isAuthenticated: true,
                }));
            }
        } catch (error) {
            console.error('Error syncing user:', error);
        }
    }, [clerkUser, isSignedIn]);

    // Obtener monedas actuales
    const refreshCoins = useCallback(async () => {
        try {
            const url = sessionId
                ? `/api/coins?sessionId=${sessionId}`
                : '/api/coins';

            const response = await fetch(url);
            const data = await response.json();

            setCoinsState(prev => ({
                ...prev,
                coins: data.coins,
                isPremium: data.isPremium,
                isAuthenticated: data.isAuthenticated,
            }));
        } catch (error) {
            console.error('Error refreshing coins:', error);
        }
    }, [sessionId]);

    // Refresh user
    const refreshUser = useCallback(async () => {
        if (isSignedIn && clerkUser) {
            await syncUserWithSupabase();
        }
    }, [isSignedIn, clerkUser, syncUserWithSupabase]);

    // Inicializar
    useEffect(() => {
        const init = async () => {
            if (!isLoaded) return;
            
            setIsLoading(true);
            
            if (isSignedIn && clerkUser) {
                await syncUserWithSupabase();
            } else if (sessionId) {
                await refreshCoins();
            }
            
            setIsLoading(false);
        };

        init();
    }, [isLoaded, isSignedIn, clerkUser, sessionId, syncUserWithSupabase, refreshCoins]);

    // Consumir moneda
    const consumeCoin = async (amount: number = 1) => {
        try {
            const response = await fetch('/api/coins', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sessionId, amount }),
            });

            const data = await response.json();

            if (data.needsRegistration) {
                setCoinsState(prev => ({
                    ...prev,
                    coins: 0,
                    needsRegistration: true,
                }));
                setShowLoginModal(true);
                return { success: false, needsRegistration: true };
            }

            if (data.needsSubscription) {
                setCoinsState(prev => ({
                    ...prev,
                    coins: 0,
                    needsSubscription: true,
                }));
                return { success: false, needsSubscription: true };
            }

            setCoinsState(prev => ({
                ...prev,
                coins: data.coins,
                isPremium: data.isPremium,
            }));

            return { success: data.success };
        } catch (error) {
            console.error('Error consumiendo moneda:', error);
            return { success: false };
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user: clerkUser,
                coinsState,
                isLoading,
                sessionId,
                consumeCoin,
                refreshCoins,
                refreshUser,
                showLoginModal,
                setShowLoginModal,
            }}
        >
            {children}
            <ClerkLoginModal 
                isOpen={showLoginModal} 
                onClose={() => setShowLoginModal(false)} 
            />
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within a ClerkAuthProvider');
    }
    return context;
}
