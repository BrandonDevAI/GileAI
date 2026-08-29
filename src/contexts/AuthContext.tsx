'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface User {
    id: string;
    name: string;
    email: string;
    coins: number;
    isPremium: boolean;
    premiumUntil: string | null;
}

interface CoinsState {
    coins: number;
    isPremium: boolean;
    isAuthenticated: boolean;
    needsRegistration: boolean;
    needsSubscription: boolean;
}

interface AuthContextType {
    user: User | null;
    coinsState: CoinsState;
    isLoading: boolean;
    sessionId: string | null;
    // Auth actions
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    register: (name: string, email: string, password: string, emailVerified?: boolean) => Promise<{ success: boolean; error?: string }>;
    loginWithGoogle: (credential: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => Promise<void>;
    // Coin actions
    consumeCoin: () => Promise<{ success: boolean; needsRegistration?: boolean; needsSubscription?: boolean }>;
    refreshCoins: () => Promise<void>;
    refreshUser: () => Promise<void>;
    // Modal control
    showRegistrationModal: boolean;
    setShowRegistrationModal: (show: boolean) => void;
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

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [coinsState, setCoinsState] = useState<CoinsState>({
        coins: 5,
        isPremium: false,
        isAuthenticated: false,
        needsRegistration: false,
        needsSubscription: false,
    });
    const [isLoading, setIsLoading] = useState(true);
    const [sessionId, setSessionId] = useState<string | null>(null);
    const [showRegistrationModal, setShowRegistrationModal] = useState(false);

    // Inicializar session ID
    useEffect(() => {
        const sid = getOrCreateSessionId();
        setSessionId(sid);
    }, []);

    // Obtener usuario actual al cargar
    const refreshUser = useCallback(async () => {
        try {
            const response = await fetch('/api/auth/me');
            const data = await response.json();
            setUser(data.user);

            if (data.user) {
                setCoinsState(prev => ({
                    ...prev,
                    coins: data.user.isPremium ? -1 : data.user.coins,
                    isPremium: data.user.isPremium,
                    isAuthenticated: true,
                    needsRegistration: false,
                }));
            }
        } catch (error) {
            console.error('Error refreshing user:', error);
        }
    }, []);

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

    // Inicializar al montar
    useEffect(() => {
        const init = async () => {
            setIsLoading(true);
            await refreshUser();
            await refreshCoins();
            setIsLoading(false);
        };

        if (sessionId) {
            init();
        }
    }, [sessionId, refreshUser, refreshCoins]);

    // Login
    const login = async (email: string, password: string) => {
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                return { success: false, error: data.error };
            }

            setUser(data.user);
            setCoinsState({
                coins: data.user.isPremium ? -1 : data.user.coins,
                isPremium: data.user.isPremium,
                isAuthenticated: true,
                needsRegistration: false,
                needsSubscription: false,
            });
            setShowRegistrationModal(false);

            return { success: true };
        } catch (error) {
            console.error('Error en login:', error);
            return { success: false, error: 'Error de conexión' };
        }
    };

    // Register
    const register = async (name: string, email: string, password: string, emailVerified: boolean = false) => {
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, emailVerified }),
            });

            const data = await response.json();

            if (!response.ok) {
                return { success: false, error: data.error };
            }

            setUser(data.user);
            setCoinsState({
                coins: data.user.coins, // 5 monedas nuevas
                isPremium: false,
                isAuthenticated: true,
                needsRegistration: false,
                needsSubscription: false,
            });
            setShowRegistrationModal(false);

            return { success: true };
        } catch (error) {
            console.error('Error en registro:', error);
            return { success: false, error: 'Error de conexión' };
        }
    };

    // Login with Google
    const loginWithGoogle = async (credential: string) => {
        console.log('🔐 loginWithGoogle iniciado');
        try {
            // Decodificar el JWT de Google para obtener la información del usuario
            const payload = JSON.parse(atob(credential.split('.')[1]));
            console.log('👤 Payload de Google:', payload);
            
            const requestBody = {
                idToken: credential,
                email: payload.email,
                name: payload.name,
                googleId: payload.sub,
            };
            console.log('📤 Enviando a /api/auth/google:', requestBody);
            
            const response = await fetch('/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody),
            });

            const data = await response.json();
            console.log('📥 Respuesta del servidor:', data);

            if (!response.ok) {
                console.error('❌ Error del servidor:', data.error);
                return { success: false, error: data.error };
            }

            setUser(data.user);
            setCoinsState({
                coins: data.user.isPremium ? -1 : data.user.coins,
                isPremium: data.user.isPremium,
                isAuthenticated: true,
                needsRegistration: false,
                needsSubscription: false,
            });
            setShowRegistrationModal(false);

            return { success: true };
        } catch (error) {
            console.error('Error en login con Google:', error);
            return { success: false, error: 'Error de conexión' };
        }
    };

    // Logout
    const logout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            setUser(null);

            // Al cerrar sesión, NO generamos un nuevo ID. 
            // El usuario vuelve a su estado anónimo con el ID que ya tenía.
            await refreshCoins();

            setCoinsState(prev => ({
                ...prev,
                isAuthenticated: false,
                needsRegistration: false,
                needsSubscription: false,
            }));
        } catch (error) {
            console.error('Error en logout:', error);
        }
    };

    // Consumir moneda
    const consumeCoin = async () => {
        try {
            const response = await fetch('/api/coins', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sessionId }),
            });

            const data = await response.json();

            if (data.needsRegistration) {
                setCoinsState(prev => ({
                    ...prev,
                    coins: 0,
                    needsRegistration: true,
                }));
                setShowRegistrationModal(true);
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
                user,
                coinsState,
                isLoading,
                sessionId,
                login,
                register,
                loginWithGoogle,
                logout,
                consumeCoin,
                refreshCoins,
                refreshUser,
                showRegistrationModal,
                setShowRegistrationModal,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
