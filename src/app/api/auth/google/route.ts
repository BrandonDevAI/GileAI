import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';
import { generateToken } from '@/lib/auth';

export async function POST(request: Request) {
    console.log('🔵 POST /api/auth/google - Inicio');
    try {
        const body = await request.json();
        console.log('📦 Body recibido:', body);
        
        const { idToken, email, name, googleId } = body;

        if (!email || !googleId) {
            console.error('❌ Datos incompletos:', { email, googleId });
            return NextResponse.json(
                { error: 'Datos de Google incompletos' },
                { status: 400 }
            );
        }

        console.log('👤 Buscando usuario con email:', email);
        // Buscar o crear usuario
        let user = await prisma.user.findUnique({
            where: { email }
        });

        if (user) {
            console.log('✅ Usuario encontrado:', user.id);
            // Usuario existe, actualizar si es necesario
            if (!user.provider || user.provider === 'email') {
                console.log('🔄 Actualizando provider a Google');
                user = await prisma.user.update({
                    where: { id: user.id },
                    data: {
                        provider: 'google',
                        providerId: googleId,
                        emailVerified: true,
                    }
                });
            }
        } else {
            console.log('➕ Creando nuevo usuario');
            // Crear nuevo usuario con Google
            user = await prisma.user.create({
                data: {
                    name: name || email.split('@')[0],
                    email,
                    provider: 'google',
                    providerId: googleId,
                    emailVerified: true,
                    coins: 5, // 5 monedas al registrarse
                }
            });
            console.log('✅ Usuario creado:', user.id);
        }

        // Verificar si premium ha expirado
        let isPremium = user.isPremium;
        if (isPremium && user.premiumUntil && new Date() > new Date(user.premiumUntil)) {
            isPremium = false;
            await prisma.user.update({
                where: { id: user.id },
                data: { isPremium: false, premiumUntil: null }
            });
        }

        // Generar token
        const token = generateToken({ userId: user.id, email: user.email });
        console.log('🔑 Token generado');

        // Establecer cookie
        const cookieStore = await cookies();
        cookieStore.set('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7, // 7 días
            path: '/',
        });
        console.log('🍪 Cookie establecida');

        const responseData = {
            success: true,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                coins: user.coins,
                isPremium,
                premiumUntil: user.premiumUntil,
                emailVerified: user.emailVerified,
            }
        };
        
        console.log('✅ Respuesta exitosa:', responseData);
        return NextResponse.json(responseData);

    } catch (error) {
        console.error('💥 Error en autenticación con Google:', error);
        return NextResponse.json(
            { error: 'Error al autenticar con Google' },
            { status: 500 }
        );
    }
}
