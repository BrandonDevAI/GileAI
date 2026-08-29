"use client";

import React from 'react';
import { Sparkles, Zap, MessageSquare, Flame, Target, MessageCircle } from 'lucide-react';

const FeaturesSection: React.FC = () => {
    const steps = [
        {
            number: "1",
            title: "Genera al Instante",
            description: "Sin rodeos. Presiona el botón y GileAI te dará el abridor perfecto para romper el hielo de inmediato. Ideal cuando necesitas una respuesta rápida y efectiva.",
            icon: <Sparkles className="w-6 h-6 text-pink-500" />,
            image: "/1.png", // Assuming this shows the general app
            badge: "Rápido"
        },
        {
            number: "2",
            title: "Controla la Intensidad",
            description: "Desde lo más dulce hasta lo más picante. Tú eliges el tono de la conversación con nuestro slider de intensidad. Se adapta a tu estilo y al nivel de confianza.",
            icon: <Flame className="w-6 h-6 text-orange-500" />,
            image: "/2.png", // Image 2 has intensity as per user
            badge: "Personalizable"
        },
        {
            number: "3",
            title: "Contexto Inteligente",
            description: "Describe la situación o la persona. Nuestra IA analiza los detalles para crear una frase única y contextualizada que maximiza tus probabilidades de éxito.",
            icon: <Target className="w-6 h-6 text-purple-500" />,
            image: "/3.png", // Image 3 has context as per user
            badge: "Preciso"
        }
    ];

    return (
        <section className="py-24 bg-white overflow-hidden" id="como-funciona">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 border border-pink-100 mb-6">
                        <span className="text-pink-500 text-sm font-bold tracking-wider uppercase">✨ ¿CÓMO FUNCIONA?</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                        Domina el arte de conversar <br />
                        <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent">
                            en 3 simples pasos
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600">
                        GileAI utiliza inteligencia artificial avanzada para darte las respuestas más naturales y precisas, adaptadas a cada situación.
                    </p>
                </div>

                {/* Steps */}
                <div className="space-y-32">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}
                        >
                            {/* Image/Mockup Side */}
                            <div className="flex-1 relative">
                                <div className="relative group">
                                    {/* Decorative backgrounds */}
                                    <div className={`absolute -inset-4 bg-gradient-to-tr ${index === 0 ? 'from-pink-100 to-rose-100' : index === 1 ? 'from-orange-100 to-amber-100' : 'from-purple-100 to-indigo-100'} rounded-[2.5rem] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity`} />

                                    {/* Phone Mockup Frame */}
                                    <div className="relative bg-gray-900 rounded-[2.5rem] p-3 shadow-2xl border-4 border-gray-800 max-w-[320px] mx-auto transform hover:rotate-2 transition-transform duration-500">
                                        <div className="relative bg-white rounded-[2rem] overflow-hidden aspect-[9/19.5]">
                                            <img
                                                src={step.image}
                                                alt={step.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    {/* Step Number Badge */}
                                    <div className="absolute -top-6 -left-6 md:-left-8 w-16 h-16 rounded-2xl bg-white shadow-xl flex items-center justify-center text-3xl font-black text-gray-900 border border-gray-100 z-20">
                                        {step.number}
                                    </div>
                                </div>
                            </div>

                            {/* Text Side */}
                            <div className="flex-1 text-center md:text-left">
                                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${index === 0 ? 'bg-pink-50 text-pink-600' : index === 1 ? 'bg-orange-50 text-orange-600' : 'bg-purple-50 text-purple-600'} text-xs font-bold uppercase tracking-wider mb-6`}>
                                    {step.icon}
                                    {step.badge}
                                </div>
                                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                                    {step.title}
                                </h3>
                                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                    {step.description}
                                </p>

                                {/* Micro-features or stats for each step */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-pink-200 transition-colors">
                                        <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center">
                                            <Zap className="w-4 h-4 text-pink-600" />
                                        </div>
                                        <span className="text-sm font-semibold text-gray-700">100% Natual</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-pink-200 transition-colors">
                                        <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                                            <MessageCircle className="w-4 h-4 text-purple-600" />
                                        </div>
                                        <span className="text-sm font-semibold text-gray-700">+98% Éxito</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Benefits (Inspired by Image 1 cards) */}
                <div className="mt-40 pt-20 border-t border-gray-100">
                    <div className="text-center mb-16">
                        <h3 className="text-3xl font-bold text-gray-900">¿Por qué elegir GileAI?</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Ahorra tiempo", desc: "No más vueltas a la cabeza. Obtén el texto perfecto en segundos.", icon: <Zap className="text-blue-500" /> },
                            { title: "Conexión profunda", desc: "Comunícate mejor y construye relaciones más sólidas.", icon: <Sparkles className="text-pink-500" /> },
                            { title: "Análisis Inteligente", desc: "Detectamos el tono y el contexto automáticamente.", icon: <Target className="text-indigo-500" /> },
                            { title: "Domina el Chat", desc: "Mejora tu carisma y habilidades sociales con cada uso.", icon: <MessageSquare className="text-rose-500" /> }
                        ].map((feature, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h4 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h4>
                                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
