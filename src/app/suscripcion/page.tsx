'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import {
    Crown,
    Sparkles,
    MessageSquareHeart,
    Flame,
    Zap,
    Check,
    ArrowLeft,
    ExternalLink,
    Phone
} from 'lucide-react';
import Link from 'next/link';

export default function SuscripcionPage() {
    const router = useRouter();
    const { user, coinsState, isLoading } = useAuth();
    const [showQR, setShowQR] = useState(false);



    // Redirigir si ya es premium
    useEffect(() => {
        if (!isLoading && coinsState.isPremium) {
            router.push('/app');
        }
    }, [isLoading, coinsState.isPremium, router]);

    const handleYaPague = () => {
        const mensaje = encodeURIComponent('¡Ya pagué! Te envío mi comprobante y mi correo');
        const telefono = '51923982072'; // +51 923 982 072
        window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
    };

    const beneficios = [
        {
            icon: MessageSquareHeart,
            text: 'Generar frases ilimitadas',
            color: 'from-pink-500 to-rose-500'
        },
        {
            icon: Sparkles,
            text: 'Frases contextuales ilimitadas',
            color: 'from-purple-500 to-indigo-500'
        },
        {
            icon: Flame,
            text: 'Frases intensas ilimitadas',
            color: 'from-orange-500 to-red-500'
        },
        {
            icon: Zap,
            text: 'Respuestas instantáneas',
            color: 'from-yellow-500 to-amber-500'
        },
    ];

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-pink-500/30 border-t-pink-500 rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] relative overflow-hidden font-sans">
            {/* Ultra-premium animated background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Fixed Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

                {/* Moving Blobs */}
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-pink-500/30 rounded-full blur-[130px] animate-blob-slow" />
                <div className="absolute top-[10%] right-[-5%] w-[50%] h-[50%] bg-purple-600/30 rounded-full blur-[130px] animate-blob-slow animation-delay-2000" />
                <div className="absolute bottom-[-10%] left-[10%] w-[55%] h-[55%] bg-blue-600/20 rounded-full blur-[130px] animate-blob-slow animation-delay-4000" />

                {/* Dynamic Shine Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent animate-pulse-slow"></div>
            </div>

            {/* Header */}
            <header className="relative z-10 p-4 sm:p-6 flex justify-between items-center bg-black/20 backdrop-blur-md border-b border-white/5">
                <Link
                    href="/app"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all font-medium"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Volver</span>
                </Link>
                <div className="text-xl font-black bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">GileAI</div>
            </header>

            {/* Content */}
            <main className="relative z-10 container mx-auto px-4 py-12">
                <div className="max-w-lg mx-auto">
                    {/* Hero Header */}
                    <div className="text-center mb-12">
                        <div className="inline-block relative mb-6">
                            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-600 flex items-center justify-center shadow-[0_0_50px_rgba(236,72,153,0.3)] animate-float rotation-slow">
                                <Crown className="w-12 h-12 text-white" />
                            </div>
                            <div className="absolute -top-3 -right-3">
                                <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
                            </div>
                        </div>

                        <h1 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tighter">
                            ¡Hazte <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">Premium</span>!
                        </h1>
                        <p className="text-gray-400 text-lg font-medium">
                            Desbloquea el acceso ilimitado a GileAI
                        </p>
                    </div>

                    {/* Price Card */}
                    <div className="relative group mb-8">
                        <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-purple-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 text-center">
                            <div className="inline-flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-gray-400">S/</span>
                                <span className="text-6xl font-black text-white bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">9.99</span>
                                <span className="text-lg text-gray-500 font-medium">/mes</span>
                            </div>
                        </div>
                    </div>

                    {/* Beneficios List */}
                    <div className="grid grid-cols-1 gap-3 mb-10">
                        {beneficios.map((beneficio, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.07] hover:border-white/10 hover:scale-[1.02] transition-all duration-300 backdrop-blur-sm group"
                            >
                                <div className={`p-3 rounded-xl bg-gradient-to-br ${beneficio.color} shadow-lg shadow-black/20`}>
                                    <beneficio.icon className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-white font-semibold text-lg flex-1">{beneficio.text}</span>
                                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
                                    <Check className="w-4 h-4 text-green-400" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* QR Payment Section */}
                    <div className="relative mb-8">
                        <div className="bg-gradient-to-br from-white/[0.08] to-transparent rounded-[2.5rem] border border-white/10 p-8">
                            <h3 className="text-xl font-bold text-white text-center mb-6 flex items-center justify-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
                                Paga con <span className="text-purple-400">Yape</span>
                            </h3>

                            {!showQR ? (
                                <button
                                    onClick={() => setShowQR(true)}
                                    className="w-full py-5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-500 hover:to-indigo-600 text-white font-bold text-xl transition-all shadow-xl shadow-purple-500/20 hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    Ver Código QR
                                </button>
                            ) : (
                                <div className="space-y-6 animate-scale-in">
                                    <div className="relative bg-white rounded-3xl p-5 mx-auto w-fit shadow-[0_0_40px_rgba(255,255,255,0.1)] group">
                                        <div className="relative w-56 h-56 rounded-2xl overflow-hidden border-2 border-slate-100">
                                            <img
                                                src="/qr.jpeg"
                                                alt="QR Para Yape"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        {/* Corner accents */}
                                        <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-purple-500 rounded-tl-xl shadow-sm"></div>
                                        <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-purple-500 rounded-br-xl shadow-sm"></div>
                                    </div>

                                    <div className="text-center space-y-2">
                                        <p className="text-gray-400 font-medium">Escanea y transfiere</p>
                                        <div className="inline-flex flex-col items-center bg-white/5 py-2 px-6 rounded-2xl border border-white/5">
                                            <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Monto Exacto</span>
                                            <span className="text-2xl font-black text-white tracking-tight">S/ 9.99</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Action Button */}
                    <div className="space-y-4">
                        <button
                            onClick={handleYaPague}
                            className="w-full py-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xl shadow-2xl shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center gap-4 group"
                        >
                            <span>¡YA PAGUÉ!</span>
                            <div className="p-1.5 bg-white/20 rounded-lg group-hover:rotate-12 transition-transform">
                                <ExternalLink className="w-5 h-5 text-white" />
                            </div>
                        </button>

                        <p className="text-center text-gray-500 text-sm font-medium px-4">
                            Al hacer clic serás redirigido a WhatsApp para enviar tu comprobante. 🚀
                        </p>
                    </div>

                    {/* Manual Info */}
                    <div className="mt-12 p-6 rounded-3xl bg-amber-500/5 border border-amber-500/20 backdrop-blur-sm">
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-500 flex-shrink-0">
                                <Zap className="w-5 h-5" />
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                <strong className="text-amber-400">Activación Manual:</strong> Verificaremos tu pago y activaremos tu cuenta en menos de 24 horas laborables. No olvides enviar tu correo registrado por WhatsApp.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-15px) rotate(3deg); }
                }
                @keyframes blob {
                    0%, 100% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                }
                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 0.7; }
                }
                .animate-float {
                    animation: float 4s ease-in-out infinite;
                }
                .animate-blob-slow {
                    animation: blob 10s infinite;
                }
                .animate-pulse-slow {
                    animation: pulse-slow 8s ease-in-out infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
                .rotation-slow {
                    animation: float 6s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
}
