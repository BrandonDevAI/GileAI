"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import FloatingHearts from "@/components/FloatingHearts";
import CoinsDisplay from "@/components/CoinsDisplay";
import { useAuth } from "@/contexts/AuthContext";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Sparkles, Copy, Loader2, Wand2, Mic, Square, LogOut, Crown } from "lucide-react";
import Link from "next/link";

// Fixed intensity levels
const INTENSITY_LEVELS = [
    { value: 0, label: "Muy suave", emoji: "😇" },
    { value: 25, label: "Suave", emoji: "😊" },
    { value: 50, label: "Equilibrado", emoji: "😏" },
    { value: 75, label: "Atrevido", emoji: "😈" },
    { value: 100, label: "Picante", emoji: "🌶️" },
];

export default function AppPage() {
    const router = useRouter();
    const {
        user,
        coinsState,
        consumeCoin,
        setShowRegistrationModal,
        logout
    } = useAuth();

    const [intensity, setIntensity] = useState([50]);
    const [context, setContext] = useState("");
    const [generatedContent, setGeneratedContent] = useState("");
    const [hasContext, setHasContext] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const timerRef = useRef<NodeJS.Timeout | null>(null);


    // Get current intensity level info
    const getCurrentIntensityLevel = () => {
        const val = intensity[0];
        if (val <= 12) return INTENSITY_LEVELS[0];
        if (val <= 37) return INTENSITY_LEVELS[1];
        if (val <= 62) return INTENSITY_LEVELS[2];
        if (val <= 87) return INTENSITY_LEVELS[3];
        return INTENSITY_LEVELS[4];
    };

    const currentLevel = getCurrentIntensityLevel();

    // Verificar si puede generar (tiene monedas o es premium)
    const canGenerate = coinsState.isPremium || coinsState.coins > 0;

    // Generate phrase without context
    const generatePhrase = async (skipCoinCheck = false) => {
        // Verificar monedas antes de generar (excepto la primera vez)
        if (!skipCoinCheck) {
            const coinResult = await consumeCoin(2); // 2 monedas para texto

            if (coinResult.needsRegistration) {
                // Ya se muestra el modal automáticamente
                return;
            }

            if (coinResult.needsSubscription) {
                toast.error("¡Te quedaste sin monedas!");
                router.push('/suscripcion');
                return;
            }

            if (!coinResult.success) {
                return;
            }
        }

        setIsLoading(true);
        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    context: "",
                    intensity: intensity[0],
                    withContext: false
                }),
            });

            if (!response.ok) throw new Error("Failed to generate");

            const data = await response.json();
            setGeneratedContent(data.phrase);
            setHasContext(false);
        } catch (error) {
            toast.error("Error al generar la frase. Intenta de nuevo.");
        } finally {
            setIsLoading(false);
        }
    };

    // Generate phrases with context (multiple intensities)
    const generateWithContext = async (transcribedContext: string) => {
        // Verificar monedas antes de generar
        const coinResult = await consumeCoin(3); // 3 monedas para audio

        if (coinResult.needsRegistration) {
            return;
        }

        if (coinResult.needsSubscription) {
            toast.error("¡Te quedaste sin monedas!");
            router.push('/suscripcion');
            return;
        }

        if (!coinResult.success) {
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    context: transcribedContext,
                    intensity: intensity[0],
                    withContext: true
                }),
            });

            if (!response.ok) throw new Error("Failed to generate");

            const data = await response.json();
            setGeneratedContent(data.phrase);
            setHasContext(data.hasContext);
        } catch (error) {
            toast.error("Error al generar las frases. Intenta de nuevo.");
        } finally {
            setIsLoading(false);
        }
    };

    // Start voice recording
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

            // Check for supported mime types (for wider browser compatibility)
            const mimeType = MediaRecorder.isTypeSupported('audio/webm')
                ? 'audio/webm'
                : 'audio/mp4';

            const mediaRecorder = new MediaRecorder(stream, { mimeType });
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
                stream.getTracks().forEach(track => track.stop());

                // Transcribe audio using OpenAI Whisper
                if (audioChunksRef.current.length > 0) {
                    await transcribeAudio(audioBlob);
                }
            };

            // Request data every 1 second to ensure we capture chunks
            mediaRecorder.start(1000);
            setIsRecording(true);
            setRecordingTime(0);

            // Start timer
            timerRef.current = setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);

            toast.info("🎙️ Escuchando... Describe la situación");
        } catch (error) {
            console.error("Recording error:", error);
            toast.error("No se pudo acceder al micrófono. Revisa los permisos.");
        }
    };

    // Stop recording
    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        }
    };

    // Transcribe audio using API
    const transcribeAudio = async (audioBlob: Blob) => {
        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append('audio', audioBlob, 'recording.webm');

            const response = await fetch("/api/transcribe", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) throw new Error("Failed to transcribe");

            const data = await response.json();
            const transcribedText = data.text;

            if (!transcribedText || transcribedText.trim() === "") {
                toast.error("No se detectó voz clara. Intenta hablar más fuerte.");
                setIsLoading(false);
                setContext("");
                return;
            }

            setContext(transcribedText);
            toast.success("¡Contexto capturado!");

            // Generate phrases with the context
            await generateWithContext(transcribedText);
        } catch (error) {
            console.error("Transcription error:", error);
            toast.error("Error al procesar el audio. Intenta de nuevo.");
            setIsLoading(false);
        }
    };

    // Auto-generate on mount (primera frase gratis, no consume moneda)
    // No auto-generation, strictly follow coin rules from start

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    // Auto-redirect to subscription if logged in and 0 coins
    useEffect(() => {
        if (user && !coinsState.isPremium && coinsState.coins <= 0 && !isLoading) {
            // Small delay to ensure user sees the 0 coins state update or avoids race conditions
            const timeout = setTimeout(() => {
                router.push('/suscripcion');
            }, 1000);
            return () => clearTimeout(timeout);
        }
    }, [user, coinsState.coins, coinsState.isPremium, isLoading, router]);

    const handleCopy = (text?: string) => {
        const textToCopy = text || generatedContent;
        if (!textToCopy) return;
        navigator.clipboard.writeText(textToCopy);
        toast.success("¡Frase copiada!");
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleLogout = async () => {
        await logout();
        toast.success("¡Hasta pronto!");
        router.push('/');
    };

    return (
        <main className="relative min-h-screen gradient-hero flex flex-col items-center pt-6 pb-20 overflow-hidden">
            <FloatingHearts />

            {/* Header with coins and user info */}
            <div className="relative z-10 w-full max-w-md px-4 mb-4">
                <div className="flex items-center justify-between">
                    <CoinsDisplay />

                    <div className="flex items-center gap-3">
                        {/* User Profile & Logout */}
                        {user && (
                            <>
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                                    <img
                                        src={'/logo.gif'}
                                        alt={user.name || 'Usuario'}
                                        className="w-7 h-7 rounded-full border-2 border-white/30"
                                    />
                                    <span className="text-sm font-medium text-white hidden sm:inline">
                                        {user.name || 'Usuario'}
                                    </span>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="p-2 rounded-full bg-white/10 border border-white/20 text-white hover:bg-red-500/20 hover:border-red-500/30 hover:text-red-400 transition-all"
                                    title="Cerrar sesión"
                                >
                                    <LogOut className="w-4 h-4" />
                                </button>
                            </>
                        )}

                        {/* Premium Button - Show if NOT premium (regardless of login status) */}
                        {!coinsState.isPremium && (
                            <Link
                                href="/suscripcion"
                                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30 text-yellow-600 hover:from-yellow-500/30 hover:to-amber-500/30 transition-all text-sm font-medium"
                            >
                                <Crown className="w-3 h-3" />
                                <span className="hidden sm:inline">Premium</span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-md px-4 flex flex-col items-center gap-6">
                {/* Logo */}
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                        <img src="/logo.gif" alt="logo" className="w-full h-full object-contain" />
                    </div>
                    <span className="text-3xl font-black bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent tracking-tight">
                        GileAI
                    </span>
                </div>

                {/* Voice Recording Button - Main Feature */}
                <div className="w-full flex flex-col items-center gap-4">
                    <p className="text-sm text-muted-foreground text-center">
                        {isRecording ? "Grabando..." : "Toca para describir la situación (opcional)"}
                    </p>

                    <button
                        onClick={isRecording ? stopRecording : startRecording}
                        disabled={isLoading}
                        className={`
                            relative w-28 h-28 rounded-full flex items-center justify-center
                            transition-all duration-300 transform hover:scale-105 active:scale-95
                            ${isRecording
                                ? 'bg-red-500 animate-pulse shadow-[0_0_40px_rgba(239,68,68,0.5)]'
                                : 'bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 shadow-[0_0_30px_rgba(236,72,153,0.4)]'
                            }
                        `}
                    >
                        {isRecording ? (
                            <div className="flex flex-col items-center">
                                <Square className="w-10 h-10 text-white fill-white" />
                                <span className="text-white text-xs mt-1 font-bold">{formatTime(recordingTime)}</span>
                            </div>
                        ) : (
                            <Mic className="w-12 h-12 text-white" />
                        )}

                        {/* Pulse rings when recording */}
                        {isRecording && (
                            <>
                                <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-20" />
                                <div className="absolute inset-[-10px] rounded-full border-2 border-red-400 animate-pulse opacity-50" />
                            </>
                        )}
                    </button>

                    {context && (
                        <div className="w-full bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-pink-100">
                            <p className="text-xs text-muted-foreground mb-1">Contexto detectado:</p>
                            <p className="text-sm text-gray-700 italic">"{context}"</p>
                        </div>
                    )}
                </div>

                {/* Generate Button (without context) */}
                <div className="w-full">
                    <Button
                        onClick={() => generatePhrase()}
                        disabled={isLoading || isRecording}
                        className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-6 rounded-xl shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        ) : (
                            <Wand2 className="w-5 h-5 mr-2" />
                        )}
                        {isLoading ? "Generando..." : `Generar Frase${!coinsState.isPremium ? ' (2 🪙)' : ''}`}
                    </Button>

                    {/* Warning when low on coins */}
                    {!coinsState.isPremium && coinsState.coins > 0 && coinsState.coins <= 2 && (
                        <p className="text-center text-xs text-amber-600 mt-2">
                            ⚠️ Te quedan {coinsState.coins} moneda{coinsState.coins !== 1 ? 's' : ''}
                        </p>
                    )}

                    {/* No coins message */}
                    {!coinsState.isPremium && coinsState.coins === 0 && !coinsState.isAuthenticated && (
                        <button
                            onClick={() => setShowRegistrationModal(true)}
                            className="w-full mt-3 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-bold hover:from-yellow-600 hover:to-amber-600 transition-all"
                        >
                            ¡Inicia sesión y obtén más monedas! 🪙
                        </button>
                    )}

                    {!coinsState.isPremium && coinsState.coins === 0 && coinsState.isAuthenticated && (
                        <Link
                            href="/suscripcion"
                            className="block w-full mt-3 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-bold text-center hover:from-yellow-600 hover:to-amber-600 transition-all"
                        >
                            ¡Hazte Premium para frases ilimitadas! 👑
                        </Link>
                    )}
                </div>


                {/* Generated Result Card */}
                {generatedContent && (
                    <div className="w-full animate-scale-in">
                        {hasContext ? (
                            // Multiple phrases format with scenario
                            <div className="relative bg-white/95 backdrop-blur-md border-2 border-pink-100 rounded-2xl p-5 shadow-card">
                                <div className="prose prose-sm max-w-none">
                                    <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                                        {generatedContent.split('\n').map((line, index) => {
                                            // Style different parts
                                            if (line.startsWith('Escenario:')) {
                                                return (
                                                    <div key={index} className="mb-4">
                                                        <span className="font-bold text-purple-600">{line}</span>
                                                    </div>
                                                );
                                            }
                                            if (line.startsWith('🎯') || line.startsWith('🔥') || line.startsWith('🌶️')) {
                                                return (
                                                    <div key={index} className="mt-4 mb-1">
                                                        <span className="font-bold text-pink-600">{line}</span>
                                                    </div>
                                                );
                                            }
                                            if (line.startsWith('"') && line.endsWith('"')) {
                                                return (
                                                    <div
                                                        key={index}
                                                        className="bg-gradient-to-r from-pink-50 to-purple-50 p-3 rounded-lg mb-2 cursor-pointer hover:from-pink-100 hover:to-purple-100 transition-colors group"
                                                        onClick={() => handleCopy(line.replace(/"/g, ''))}
                                                    >
                                                        <span className="text-gray-800 font-medium">{line}</span>
                                                        <Copy className="w-4 h-4 inline-block ml-2 text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                );
                                            }
                                            return <p key={index} className="text-gray-600">{line}</p>;
                                        })}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            // Single phrase format
                            <div className="relative bg-white/90 backdrop-blur-md border-2 border-pink-100 rounded-2xl p-6 shadow-card hover:shadow-lg transition-shadow">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                                        <Sparkles className="w-3 h-3" />
                                        {currentLevel.emoji} {intensity[0]}% {currentLevel.label}
                                    </div>
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="h-8 w-8 text-muted-foreground hover:text-pink-500"
                                        onClick={() => handleCopy()}
                                    >
                                        <Copy className="w-4 h-4" />
                                    </Button>
                                </div>

                                <p className="text-xl md:text-2xl font-bold text-center text-gray-800 leading-snug my-4">
                                    "{generatedContent}"
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Intensity Slider */}
                <div className="w-full space-y-4 pt-2 bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-white/50 shadow-sm">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex flex-col items-center">
                            <span className="text-xl">😇</span>
                            <span className="text-xs font-bold text-muted-foreground mt-1">Suave</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-2xl">{currentLevel.emoji}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-xl">🌶️</span>
                            <span className="text-xs font-bold text-muted-foreground mt-1">Picante</span>
                        </div>
                    </div>

                    <Slider
                        value={intensity}
                        onValueChange={setIntensity}
                        max={100}
                        step={25}
                        className="w-full"
                    />

                    <div className="text-center">
                        <span className={`text-sm font-bold px-4 py-1.5 rounded-full ${intensity[0] <= 25 ? 'bg-blue-100 text-blue-600' :
                            intensity[0] <= 50 ? 'bg-pink-100 text-pink-600' :
                                intensity[0] <= 75 ? 'bg-orange-100 text-orange-600' :
                                    'bg-red-100 text-red-600'
                            }`}>
                            {currentLevel.emoji} {currentLevel.label} — {intensity[0]}%
                        </span>
                    </div>
                </div>

                {/* Quick tips */}
                <div className="text-center text-xs text-muted-foreground mt-4 px-4">
                    <p>💡 <strong>Tip:</strong> Graba describiendo la situación para frases más personalizadas</p>
                </div>
            </div>
        </main>
    );
}
