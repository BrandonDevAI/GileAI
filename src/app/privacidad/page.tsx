import Link from 'next/link';
import { Shield, Lock, Eye, Database, UserCheck, Mail } from 'lucide-react';

export default function PrivacidadPage() {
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
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 mb-6">
                        <Shield className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Política de Privacidad
                    </h1>
                    <p className="text-gray-400 text-lg">
                        Última actualización: {new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>

                {/* Content Sections */}
                <div className="space-y-12">
                    {/* Introducción */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <Eye className="w-6 h-6 text-pink-400" />
                            Introducción
                        </h2>
                        <p className="text-gray-300 leading-relaxed">
                            En GileAI, nos tomamos muy en serio tu privacidad. Esta política describe cómo recopilamos, 
                            usamos y protegemos tu información personal cuando utilizas nuestra plataforma de generación 
                            de frases románticas impulsada por inteligencia artificial.
                        </p>
                    </section>

                    {/* Información que recopilamos */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <Database className="w-6 h-6 text-pink-400" />
                            Información que Recopilamos
                        </h2>
                        <div className="space-y-4 text-gray-300">
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-2">Información de Cuenta</h3>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Nombre y correo electrónico (cuando te registras)</li>
                                    <li>Información de perfil de Google (si usas Google OAuth)</li>
                                    <li>Contraseña encriptada (solo para registro con email)</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-2">Información de Uso</h3>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Frases generadas y contexto proporcionado</li>
                                    <li>Historial de uso de monedas</li>
                                    <li>Preferencias de intensidad y estilo</li>
                                    <li>Datos de sesión anónima (para usuarios no registrados)</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-2">Información Técnica</h3>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Dirección IP y ubicación aproximada</li>
                                    <li>Tipo de navegador y dispositivo</li>
                                    <li>Cookies y tecnologías similares</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Cómo usamos tu información */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <UserCheck className="w-6 h-6 text-pink-400" />
                            Cómo Usamos tu Información
                        </h2>
                        <div className="space-y-3 text-gray-300">
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">•</span>
                                <span>Proporcionar y mejorar nuestros servicios de IA</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">•</span>
                                <span>Personalizar tu experiencia y recomendaciones</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">•</span>
                                <span>Gestionar tu cuenta y suscripción premium</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">•</span>
                                <span>Enviar notificaciones importantes sobre el servicio</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">•</span>
                                <span>Prevenir fraudes y garantizar la seguridad</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">•</span>
                                <span>Cumplir con obligaciones legales</span>
                            </p>
                        </div>
                    </section>

                    {/* Seguridad */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <Lock className="w-6 h-6 text-pink-400" />
                            Seguridad de tus Datos
                        </h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Implementamos medidas de seguridad técnicas y organizativas para proteger tu información:
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                <h3 className="text-white font-semibold mb-2">🔐 Encriptación</h3>
                                <p className="text-gray-400 text-sm">
                                    Todas las contraseñas se encriptan con bcrypt y las comunicaciones usan HTTPS
                                </p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                <h3 className="text-white font-semibold mb-2">🛡️ Autenticación</h3>
                                <p className="text-gray-400 text-sm">
                                    Tokens JWT seguros y autenticación OAuth 2.0 con Google
                                </p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                <h3 className="text-white font-semibold mb-2">🗄️ Base de Datos</h3>
                                <p className="text-gray-400 text-sm">
                                    Almacenamiento seguro en Supabase con backups automáticos
                                </p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                <h3 className="text-white font-semibold mb-2">👁️ Acceso Limitado</h3>
                                <p className="text-gray-400 text-sm">
                                    Solo personal autorizado tiene acceso a datos sensibles
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Tus Derechos */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4">Tus Derechos</h2>
                        <p className="text-gray-300 mb-4">Tienes derecho a:</p>
                        <div className="space-y-3 text-gray-300">
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">✓</span>
                                <span><strong className="text-white">Acceder</strong> a tu información personal</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">✓</span>
                                <span><strong className="text-white">Rectificar</strong> datos incorrectos</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">✓</span>
                                <span><strong className="text-white">Eliminar</strong> tu cuenta y datos</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">✓</span>
                                <span><strong className="text-white">Exportar</strong> tus datos</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-pink-400 mt-1">✓</span>
                                <span><strong className="text-white">Oponerte</strong> al procesamiento de tus datos</span>
                            </p>
                        </div>
                    </section>

                    {/* Cookies */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4">Cookies</h2>
                        <p className="text-gray-300 leading-relaxed">
                            Utilizamos cookies esenciales para el funcionamiento del sitio (autenticación, sesiones) 
                            y cookies analíticas para mejorar tu experiencia. Puedes gestionar las cookies desde la 
                            configuración de tu navegador.
                        </p>
                    </section>

                    {/* Contacto */}
                    <section className="bg-gradient-to-br from-pink-500/10 to-purple-600/10 backdrop-blur-sm rounded-2xl p-8 border border-pink-500/20">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <Mail className="w-6 h-6 text-pink-400" />
                            ¿Preguntas sobre tu Privacidad?
                        </h2>
                        <p className="text-gray-300 mb-6">
                            Si tienes alguna pregunta sobre esta política o quieres ejercer tus derechos, 
                            contáctanos:
                        </p>
                        <Link 
                            href="/contacto"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-pink-500/50 transition-all"
                        >
                            Ir a Contacto
                            <span>→</span>
                        </Link>
                    </section>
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
                            <Link href="/privacidad" className="text-pink-400 hover:text-pink-300 text-sm transition-colors">
                                Privacidad
                            </Link>
                            <Link href="/terminos" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Términos
                            </Link>
                            <Link href="/contacto" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Contacto
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
