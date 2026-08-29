import Link from 'next/link';
import { FileText, CheckCircle, XCircle, AlertTriangle, Scale } from 'lucide-react';

export default function TerminosPage() {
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
                        <FileText className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Términos y Condiciones
                    </h1>
                    <p className="text-gray-400 text-lg">
                        Última actualización: {new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>

                {/* Content Sections */}
                <div className="space-y-12">
                    {/* Aceptación */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <Scale className="w-6 h-6 text-pink-400" />
                            Aceptación de los Términos
                        </h2>
                        <p className="text-gray-300 leading-relaxed">
                            Al acceder y utilizar GileAI, aceptas estar sujeto a estos términos y condiciones. 
                            Si no estás de acuerdo con alguna parte de estos términos, no debes usar nuestro servicio.
                        </p>
                    </section>

                    {/* Descripción del Servicio */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4">Descripción del Servicio</h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            GileAI es una plataforma que utiliza inteligencia artificial para generar frases románticas 
                            personalizadas. Ofrecemos:
                        </p>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                                <div>
                                    <p className="text-white font-semibold">Versión Gratuita</p>
                                    <p className="text-gray-400 text-sm">5 monedas iniciales + 5 monedas al registrarte</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-pink-400 mt-1 flex-shrink-0" />
                                <div>
                                    <p className="text-white font-semibold">Versión Premium</p>
                                    <p className="text-gray-400 text-sm">Generaciones ilimitadas y funciones exclusivas</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Uso Aceptable */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <CheckCircle className="w-6 h-6 text-green-400" />
                            Uso Aceptable
                        </h2>
                        <p className="text-gray-300 mb-4">Te comprometes a:</p>
                        <div className="space-y-2 text-gray-300">
                            <p className="flex items-start gap-2">
                                <span className="text-green-400 mt-1">✓</span>
                                <span>Usar el servicio solo para fines legales y románticos</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-green-400 mt-1">✓</span>
                                <span>Proporcionar información veraz al registrarte</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-green-400 mt-1">✓</span>
                                <span>Mantener la confidencialidad de tu cuenta</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-green-400 mt-1">✓</span>
                                <span>Respetar los derechos de propiedad intelectual</span>
                            </p>
                        </div>
                    </section>

                    {/* Uso Prohibido */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <XCircle className="w-6 h-6 text-red-400" />
                            Uso Prohibido
                        </h2>
                        <p className="text-gray-300 mb-4">Está estrictamente prohibido:</p>
                        <div className="space-y-2 text-gray-300">
                            <p className="flex items-start gap-2">
                                <span className="text-red-400 mt-1">✗</span>
                                <span>Usar el servicio para acosar, amenazar o intimidar</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-red-400 mt-1">✗</span>
                                <span>Generar contenido ofensivo, discriminatorio o ilegal</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-red-400 mt-1">✗</span>
                                <span>Intentar hackear, explotar o dañar el sistema</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-red-400 mt-1">✗</span>
                                <span>Revender o redistribuir el servicio sin autorización</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-red-400 mt-1">✗</span>
                                <span>Crear múltiples cuentas para abusar del sistema de monedas</span>
                            </p>
                        </div>
                    </section>

                    {/* Monedas y Suscripciones */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4">Monedas y Suscripciones</h2>
                        <div className="space-y-4 text-gray-300">
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-2">Sistema de Monedas</h3>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Cada generación de frase consume 1 moneda</li>
                                    <li>Usuarios anónimos reciben 5 monedas iniciales</li>
                                    <li>Al registrarte, recibes 5 monedas adicionales</li>
                                    <li>Las monedas no son reembolsables ni transferibles</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-2">Suscripción Premium</h3>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Generaciones ilimitadas sin consumir monedas</li>
                                    <li>Acceso a funciones exclusivas</li>
                                    <li>Puedes cancelar en cualquier momento</li>
                                    <li>No hay reembolsos por períodos no utilizados</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Propiedad Intelectual */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4">Propiedad Intelectual</h2>
                        <div className="space-y-4 text-gray-300">
                            <p>
                                <strong className="text-white">Contenido Generado:</strong> Las frases generadas por la IA 
                                son de tu propiedad y puedes usarlas libremente para fines personales.
                            </p>
                            <p>
                                <strong className="text-white">Plataforma:</strong> GileAI, su diseño, código, marca y 
                                tecnología son propiedad exclusiva de GileAI y están protegidos por leyes de propiedad intelectual.
                            </p>
                        </div>
                    </section>

                    {/* Limitación de Responsabilidad */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <AlertTriangle className="w-6 h-6 text-yellow-400" />
                            Limitación de Responsabilidad
                        </h2>
                        <div className="space-y-3 text-gray-300">
                            <p>
                                GileAI se proporciona "tal cual" sin garantías de ningún tipo. No garantizamos que:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>El servicio esté disponible sin interrupciones</li>
                                <li>Las frases generadas sean perfectas o apropiadas para todos los contextos</li>
                                <li>El servicio esté libre de errores o vulnerabilidades</li>
                            </ul>
                            <p className="mt-4">
                                No somos responsables de daños indirectos, incidentales o consecuentes derivados del uso del servicio.
                            </p>
                        </div>
                    </section>

                    {/* Modificaciones */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4">Modificaciones del Servicio</h2>
                        <p className="text-gray-300 leading-relaxed">
                            Nos reservamos el derecho de modificar, suspender o discontinuar el servicio en cualquier momento. 
                            También podemos actualizar estos términos ocasionalmente. Te notificaremos de cambios significativos 
                            por email o mediante un aviso en la plataforma.
                        </p>
                    </section>

                    {/* Terminación */}
                    <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4">Terminación de Cuenta</h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Podemos suspender o terminar tu cuenta si:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4 text-gray-300">
                            <li>Violas estos términos y condiciones</li>
                            <li>Usas el servicio de manera fraudulenta o abusiva</li>
                            <li>No pagas tu suscripción premium</li>
                        </ul>
                        <p className="text-gray-300 leading-relaxed mt-4">
                            Puedes eliminar tu cuenta en cualquier momento desde la configuración de tu perfil.
                        </p>
                    </section>

                    {/* Contacto */}
                    <section className="bg-gradient-to-br from-pink-500/10 to-purple-600/10 backdrop-blur-sm rounded-2xl p-8 border border-pink-500/20">
                        <h2 className="text-2xl font-bold text-white mb-4">¿Preguntas sobre los Términos?</h2>
                        <p className="text-gray-300 mb-6">
                            Si tienes alguna pregunta sobre estos términos y condiciones, no dudes en contactarnos.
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
                            <Link href="/privacidad" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Privacidad
                            </Link>
                            <Link href="/terminos" className="text-pink-400 hover:text-pink-300 text-sm transition-colors">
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
