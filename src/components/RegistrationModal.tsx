'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { X, Coins, Sparkles, Eye, EyeOff, Mail } from 'lucide-react';

const RegistrationModal: React.FC = () => {
    const { showRegistrationModal, setShowRegistrationModal, register, login, loginWithGoogle } = useAuth();
    const [isLogin, setIsLogin] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [error, setError] = useState('');
    const [showVerification, setShowVerification] = useState(false);
    const [verificationCode, setVerificationCode] = useState('');
    const [codeSent, setCodeSent] = useState(false);

    // Form states
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Cargar Google Sign-In script
    useEffect(() => {
        if (typeof window !== 'undefined' && !window.google) {
            const script = document.createElement('script');
            script.src = 'https://accounts.google.com/gsi/client';
            script.async = true;
            script.defer = true;
            document.body.appendChild(script);
        }
    }, []);

    if (!showRegistrationModal) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (isLogin) {
                // LOGIN: directo sin verificación
                const result = await login(email, password);
                if (!result.success) {
                    setError(result.error || 'Error desconocido');
                }
            } else {
                // REGISTRO: con verificación de email
                if (!showVerification) {
                    // Paso 1: Enviar código de verificación
                    if (!email || !email.includes('@')) {
                        setError('Por favor ingresa un email válido');
                        setIsLoading(false);
                        return;
                    }

                    const response = await fetch('/api/auth/send-verification', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email }),
                    });

                    const data = await response.json();

                    if (!response.ok) {
                        setError(data.error || 'Error al enviar código');
                        setIsLoading(false);
                        return;
                    }

                    setCodeSent(true);
                    setShowVerification(true);
                    setError('');
                } else {
                    // Paso 2: Verificar código y registrar
                    if (!verificationCode || verificationCode.length !== 6) {
                        setError('Por favor ingresa el código de 6 dígitos');
                        setIsLoading(false);
                        return;
                    }

                    const verifyResponse = await fetch('/api/auth/verify-code', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email, code: verificationCode }),
                    });

                    const verifyData = await verifyResponse.json();

                    if (!verifyResponse.ok) {
                        setError(verifyData.error || 'Código inválido');
                        setIsLoading(false);
                        return;
                    }

                    // Código verificado, proceder con el registro
                    const result = await register(name, email, password, true);
                    if (!result.success) {
                        setError(result.error || 'Error al registrar');
                    }
                }
            }
        } catch (err) {
            setError('Error de conexión');
        } finally {
            setIsLoading(false);
        }
    };

    // Google Sign-In (sin verificación adicional)
    const handleGoogleSignIn = () => {
        console.log('🔵 Iniciando Google Sign-In...');
        setError('');
        setIsGoogleLoading(true);

        try {
            if (typeof window !== 'undefined' && window.google) {
                console.log('✅ Google SDK disponible');
                console.log('🔑 Client ID:', process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);
                
                window.google.accounts.id.initialize({
                    client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '',
                    callback: async (response: any) => {
                        console.log('🎉 Callback de Google recibido!');
                        console.log('📦 Response:', response);
                        
                        const result = await loginWithGoogle(response.credential);
                        console.log('📊 Resultado de loginWithGoogle:', result);
                        
                        if (!result.success) {
                            console.error('❌ Error en loginWithGoogle:', result.error);
                            setError(result.error || 'Error al autenticar con Google');
                        } else {
                            console.log('✅ Login exitoso!');
                        }
                        setIsGoogleLoading(false);
                    },
                });

                console.log('🚀 Mostrando popup de Google...');
                // Usar prompt() para mostrar el popup de selección de cuenta
                window.google.accounts.id.prompt();
                
                // Timeout para resetear el loading si no se muestra el popup
                setTimeout(() => {
                    console.log('⏱️ Timeout alcanzado');
                    setIsGoogleLoading(false);
                }, 3000);
            } else {
                console.error('❌ Google SDK no disponible');
                setError('Google Sign-In no está disponible. Recarga la página.');
                setIsGoogleLoading(false);
            }
        } catch (err) {
            console.error('💥 Error al inicializar Google Sign-In:', err);
            setError('Error al autenticar con Google');
            setIsGoogleLoading(false);
        }
    };

    const resetForm = () => {
        setName('');
        setEmail('');
        setPassword('');
        setError('');
        setShowVerification(false);
        setVerificationCode('');
        setCodeSent(false);
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        resetForm();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => setShowRegistrationModal(false)}
            />

            {/* Modal */}
            <div className="relative w-full max-w-md bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 rounded-3xl border border-purple-500/30 shadow-2xl shadow-purple-500/20 overflow-hidden animate-scale-in">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-purple-500/10 pointer-events-none" />

                {/* Close button */}
                <button
                    onClick={() => setShowRegistrationModal(false)}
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
                        {showVerification 
                            ? 'Verifica tu correo' 
                            : isLogin 
                                ? '¡Bienvenido de vuelta!' 
                                : '¿Quieres más monedas?'
                        }
                    </h2>
                    <p className="text-center text-gray-400 mb-6">
                        {showVerification
                            ? 'Ingresa el código que enviamos a tu correo'
                            : isLogin
                                ? 'Inicia sesión para continuar'
                                : '¡Regístrate y obtén 5 monedas gratis!'
                        }
                    </p>

                    {/* Google Sign-In Button - Solo si NO está en modo verificación */}
                    {!showVerification && (
                        <>
                            <button
                                type="button"
                                onClick={handleGoogleSignIn}
                                disabled={isGoogleLoading || isLoading}
                                className="w-full py-3 px-4 rounded-xl bg-white text-gray-700 font-semibold flex items-center justify-center gap-3 hover:bg-gray-100 active:bg-gray-200 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isGoogleLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-gray-300 border-t-gray-700 rounded-full animate-spin" />
                                        Autenticando...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                        </svg>
                                        {isLogin ? 'Iniciar sesión con Google' : 'Registrarse con Google'}
                                    </>
                                )}
                            </button>

                            {/* Divider */}
                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-white/20"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-slate-900 text-gray-400">O continúa con email</span>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && !showVerification && (
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                                    Nombre
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Tu nombre"
                                    required={!isLogin}
                                    disabled={codeSent}
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all disabled:opacity-50"
                                />
                            </div>
                        )}

                        {!showVerification && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5">
                                        Correo electrónico {!isLogin && <span className="text-pink-400">(solo Gmail)</span>}
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="tu@gmail.com"
                                        required
                                        disabled={codeSent}
                                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all disabled:opacity-50"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5">
                                        Contraseña
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            required
                                            minLength={6}
                                            disabled={codeSent}
                                            className="w-full px-4 py-3 pr-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all disabled:opacity-50"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Verification Code Input - Solo para REGISTRO */}
                        {showVerification && !isLogin && (
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                                    <Mail className="w-4 h-4 inline mr-2" />
                                    Código de verificación
                                </label>
                                <p className="text-sm text-gray-400 mb-3">
                                    Hemos enviado un código de 6 dígitos a <span className="text-pink-400">{email}</span>
                                </p>
                                <input
                                    type="text"
                                    value={verificationCode}
                                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    placeholder="000000"
                                    maxLength={6}
                                    autoFocus
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-center text-2xl tracking-widest placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowVerification(false);
                                        setVerificationCode('');
                                        setCodeSent(false);
                                    }}
                                    className="mt-2 text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                    ← Volver a editar datos
                                </button>
                            </div>
                        )}

                        {/* Error message */}
                        {error && (
                            <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-lg shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    {showVerification ? 'Verificando...' : isLogin ? 'Iniciando sesión...' : 'Enviando código...'}
                                </span>
                            ) : (
                                showVerification ? 'Verificar y Registrarse 🎉' : isLogin ? 'Iniciar Sesión' : 'Continuar →'
                            )}
                        </button>
                    </form>

                    {!isLogin && !showVerification && (
                        <p className="text-xs text-gray-400 text-center mt-2">
                            📧 Te enviaremos un código de verificación a tu correo
                        </p>
                    )}

                    {/* Toggle login/register */}
                    <div className="mt-6 text-center">
                        <p className="text-gray-400">
                            {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
                            <button
                                type="button"
                                onClick={toggleMode}
                                className="ml-2 text-pink-400 hover:text-pink-300 font-semibold transition-colors"
                            >
                                {isLogin ? 'Regístrate' : 'Inicia sesión'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegistrationModal;
