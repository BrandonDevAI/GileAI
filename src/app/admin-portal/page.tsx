'use client';

import React, { useState } from 'react';
import { Search, UserCheck, Shield, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdminPortal() {
    const [adminKey, setAdminKey] = useState('');
    const [searchEmail, setSearchEmail] = useState('');
    const [foundUser, setFoundUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setFoundUser(null);
        setMessage({ type: '', text: '' });

        try {
            const resp = await fetch(`/api/admin/activate-premium?email=${searchEmail}&adminKey=${adminKey}`);
            const data = await resp.json();

            if (resp.ok) {
                setFoundUser(data.user);
            } else {
                setMessage({ type: 'error', text: data.error || 'Error al buscar usuario' });
            }
        } catch (err) {
            setMessage({ type: 'error', text: 'Error de conexión' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleActivate = async () => {
        setIsLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const resp = await fetch('/api/admin/activate-premium', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: foundUser.email, adminKey }),
            });
            const data = await resp.json();

            if (resp.ok) {
                setMessage({ type: 'success', text: data.message });
                setFoundUser(data.user);
            } else {
                setMessage({ type: 'error', text: data.error || 'Error al activar' });
            }
        } catch (err) {
            setMessage({ type: 'error', text: 'Error de conexión' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white p-6 font-sans">
            <div className="max-w-2xl mx-auto">
                <header className="flex items-center gap-3 mb-12">
                    <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-400">
                        <Shield className="w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black">Portal Admin GileAI</h1>
                        <p className="text-slate-400">Activación manual de Premium</p>
                    </div>
                </header>

                <section className="space-y-6">
                    {/* Admin Key */}
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl">
                        <label className="block text-sm font-medium text-slate-400 mb-2">Admin Key</label>
                        <input
                            type="password"
                            value={adminKey}
                            onChange={(e) => setAdminKey(e.target.value)}
                            placeholder="Ingresa la clave maestra"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        />
                    </div>

                    {/* Search form */}
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <input
                            type="email"
                            value={searchEmail}
                            onChange={(e) => setSearchEmail(e.target.value)}
                            placeholder="Buscar por correo del usuario..."
                            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        />
                        <button
                            disabled={isLoading || !adminKey}
                            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
                        >
                            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                            <span>Buscar</span>
                        </button>
                    </form>

                    {/* Messages */}
                    {message.text && (
                        <div className={`p-4 rounded-xl flex items-center gap-3 ${message.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            }`}>
                            {message.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                            <p>{message.text}</p>
                        </div>
                    )}

                    {/* User Result */}
                    {foundUser && (
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 animate-in fade-in slide-in-from-bottom-4">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold mb-1">{foundUser.name}</h3>
                                    <p className="text-slate-400">{foundUser.email}</p>
                                </div>
                                <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${foundUser.isPremium ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-slate-700 text-slate-400'
                                    }`}>
                                    {foundUser.isPremium ? 'Premium' : 'Gratis'}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
                                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                                    <p className="text-slate-500 mb-1">Monedas</p>
                                    <p className="text-xl font-bold">{foundUser.coins}</p>
                                </div>
                                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                                    <p className="text-slate-500 mb-1">Miembro desde</p>
                                    <p className="font-medium">{new Date(foundUser.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>

                            {foundUser.isPremium && foundUser.premiumUntil && (
                                <div className="mb-8 p-4 bg-amber-500/5 rounded-2xl border border-amber-500/10 text-amber-200/80 text-center text-sm">
                                    Premium activo hasta: <span className="font-bold text-amber-400">{new Date(foundUser.premiumUntil).toLocaleString()}</span>
                                </div>
                            )}

                            <button
                                onClick={handleActivate}
                                disabled={isLoading}
                                className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${foundUser.isPremium
                                        ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-xl shadow-indigo-500/20'
                                    }`}
                            >
                                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <UserCheck className="w-6 h-6" />}
                                {foundUser.isPremium ? 'Ya es Premium (Extender 30 días)' : 'Activar Premium (30 días)'}
                            </button>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
