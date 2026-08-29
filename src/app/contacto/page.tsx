import Link from 'next/link';
import { Mail, Heart, Twitter, Instagram, Github, Youtube, MessageCircle } from 'lucide-react';

export default function ContactoPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
            {/* Header */}
            <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-2xl">💕</span>
                        <span className="text-xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                            GileAI
                        </span>
                    </Link>
                    <Link 
                        href="/"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        Volver al inicio
                    </Link>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-4xl mx-auto px-4 py-16">
                {/* Hero */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 mb-6 animate-pulse">
                        <Heart className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Contáctanos
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        ¿Tienes preguntas, sugerencias o simplemente quieres saludar? 
                        Nos encantaría saber de ti. Síguenos en nuestras redes sociales.
                    </p>
                </div>

                {/* Social Links - Estilo Patreon */}
                <div className="max-w-md mx-auto">
                    <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-6 text-center">
                            Síguenos en Redes Sociales
                        </h2>
                        
                        <div className="space-y-4">
                            {/* Email */}
                            <a 
                                href="mailto:hola@gileai.com"
                                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-pink-500/50 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                    <Mail className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-white font-semibold">Email</h3>
                                    <p className="text-gray-400 text-sm">hola@gileai.com</p>
                                </div>
                                <span className="text-gray-400 group-hover:text-pink-400 transition-colors">→</span>
                            </a>

                            {/* Twitter/X */}
                            <a 
                                href="https://twitter.com/gileai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                    <Twitter className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-white font-semibold">Twitter / X</h3>
                                    <p className="text-gray-400 text-sm">@gileai</p>
                                </div>
                                <span className="text-gray-400 group-hover:text-blue-400 transition-colors">→</span>
                            </a>

                            {/* Instagram */}
                            <a 
                                href="https://instagram.com/gileai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-pink-500/50 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                    <Instagram className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-white font-semibold">Instagram</h3>
                                    <p className="text-gray-400 text-sm">@gileai</p>
                                </div>
                                <span className="text-gray-400 group-hover:text-pink-400 transition-colors">→</span>
                            </a>

                            {/* Discord */}
                            <a 
                                href="https://discord.gg/gileai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                    <MessageCircle className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-white font-semibold">Discord</h3>
                                    <p className="text-gray-400 text-sm">Únete a nuestra comunidad</p>
                                </div>
                                <span className="text-gray-400 group-hover:text-indigo-400 transition-colors">→</span>
                            </a>

                            {/* GitHub */}
                            <a 
                                href="https://github.com/gileai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gray-500/50 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                    <Github className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-white font-semibold">GitHub</h3>
                                    <p className="text-gray-400 text-sm">@gileai</p>
                                </div>
                                <span className="text-gray-400 group-hover:text-gray-300 transition-colors">→</span>
                            </a>

                            {/* YouTube */}
                            <a 
                                href="https://youtube.com/@gileai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-500/50 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                    <Youtube className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-white font-semibold">YouTube</h3>
                                    <p className="text-gray-400 text-sm">@gileai</p>
                                </div>
                                <span className="text-gray-400 group-hover:text-red-400 transition-colors">→</span>
                            </a>
                        </div>
                    </div>

                    {/* Support Section */}
                    <div className="mt-8 bg-gradient-to-br from-pink-500/10 to-purple-600/10 backdrop-blur-sm rounded-2xl p-6 border border-pink-500/20 text-center">
                        <h3 className="text-xl font-bold text-white mb-2">
                            ¿Te gusta GileAI? 💕
                        </h3>
                        <p className="text-gray-300 mb-4">
                            Apóyanos compartiendo con tus amigos o haciéndote Premium
                        </p>
                        <Link 
                            href="/suscripcion"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-pink-500/50 transition-all"
                        >
                            Ver Planes Premium
                            <span>→</span>
                        </Link>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-16">
                    <h2 className="text-3xl font-bold text-white mb-8 text-center">
                        Preguntas Frecuentes
                    </h2>
                    <div className="space-y-4">
                        <details className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 group">
                            <summary className="text-white font-semibold cursor-pointer list-none flex items-center justify-between">
                                <span>¿Cómo funciona el sistema de monedas?</span>
                                <span className="text-pink-400 group-open:rotate-180 transition-transform">▼</span>
                            </summary>
                            <p className="text-gray-300 mt-4 leading-relaxed">
                                Cada generación de frase consume 1 moneda. Los usuarios anónimos reciben 5 monedas gratis, 
                                y al registrarte obtienes 5 monedas adicionales. Los usuarios Premium tienen generaciones ilimitadas.
                            </p>
                        </details>

                        <details className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 group">
                            <summary className="text-white font-semibold cursor-pointer list-none flex items-center justify-between">
                                <span>¿Puedo cancelar mi suscripción Premium?</span>
                                <span className="text-pink-400 group-open:rotate-180 transition-transform">▼</span>
                            </summary>
                            <p className="text-gray-300 mt-4 leading-relaxed">
                                Sí, puedes cancelar tu suscripción en cualquier momento desde tu perfil. 
                                Seguirás teniendo acceso Premium hasta el final del período pagado.
                            </p>
                        </details>

                        <details className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 group">
                            <summary className="text-white font-semibold cursor-pointer list-none flex items-center justify-between">
                                <span>¿Mis datos están seguros?</span>
                                <span className="text-pink-400 group-open:rotate-180 transition-transform">▼</span>
                            </summary>
                            <p className="text-gray-300 mt-4 leading-relaxed">
                                Absolutamente. Usamos encriptación de última generación, autenticación segura con Google OAuth, 
                                y almacenamiento en Supabase. Lee nuestra <Link href="/privacidad" className="text-pink-400 hover:text-pink-300">Política de Privacidad</Link> para más detalles.
                            </p>
                        </details>

                        <details className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 group">
                            <summary className="text-white font-semibold cursor-pointer list-none flex items-center justify-between">
                                <span>¿Puedo usar las frases generadas comercialmente?</span>
                                <span className="text-pink-400 group-open:rotate-180 transition-transform">▼</span>
                            </summary>
                            <p className="text-gray-300 mt-4 leading-relaxed">
                                Las frases generadas son de tu propiedad y puedes usarlas libremente para fines personales. 
                                Para uso comercial, contáctanos para discutir opciones de licencia.
                            </p>
                        </details>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/10 bg-black/20 backdrop-blur-sm mt-20">
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-400 text-sm">
                            © {new Date().getFullYear()} GileAI. Todos los derechos reservados.
                        </p>
                        <div className="flex gap-6">
                            <Link href="/privacidad" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Privacidad
                            </Link>
                            <Link href="/terminos" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Términos
                            </Link>
                            <Link href="/contacto" className="text-pink-400 hover:text-pink-300 text-sm transition-colors">
                                Contacto
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
