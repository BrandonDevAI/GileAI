import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
    console.log('🔵 POST /api/auth/sync-clerk - Inicio');
    try {
        // Verificar autenticación de Clerk
        const { userId } = await auth();
        
        if (!userId) {
            console.error('❌ No autenticado - userId:', userId);
            return NextResponse.json(
                { error: 'No autenticado' },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { clerkId, email, name } = body;
        console.log('📦 Datos recibidos:', { clerkId, email, name });

        if (!clerkId || !email) {
            console.error('❌ Datos incompletos:', { clerkId, email });
            return NextResponse.json(
                { error: 'Datos incompletos' },
                { status: 400 }
            );
        }

        // Buscar usuario en Supabase
        console.log('🔍 Buscando usuario con email:', email);
        let user = await prisma.user.findUnique({
            where: { email }
        });

        if (user) {
            console.log('✅ Usuario encontrado en Supabase:', user.id);
            console.log('💰 Monedas actuales:', user.coins);
            // Usuario existe, solo actualizar datos si es necesario
            if (user.providerId !== clerkId || user.name !== name) {
                console.log('🔄 Actualizando datos del usuario');
                user = await prisma.user.update({
                    where: { id: user.id },
                    data: {
                        providerId: clerkId,
                        name: name,
                        emailVerified: true,
                        provider: 'clerk',
                    }
                });
            }
        } else {
            console.log('➕ Creando nuevo usuario en Supabase');
            // Crear nuevo usuario con 5 monedas (bonus por registrarse)
            user = await prisma.user.create({
                data: {
                    name,
                    email,
                    provider: 'clerk',
                    providerId: clerkId,
                    emailVerified: true,
                    coins: 5, // Solo 5 monedas al registrarse
                    isPremium: false,
                }
            });
            console.log('✅ Usuario creado en Supabase:', user.id, 'con 5 monedas');
        }

        // Verificar si premium ha expirado
        let isPremium = user.isPremium;
        if (isPremium && user.premiumUntil && new Date() > new Date(user.premiumUntil)) {
            console.log('⏰ Premium expirado, actualizando...');
            isPremium = false;
            await prisma.user.update({
                where: { id: user.id },
                data: { isPremium: false, premiumUntil: null }
            });
        }

        const responseData = {
            success: true,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                coins: user.coins,
                isPremium,
            }
        };

        console.log('✅ Respuesta exitosa:', responseData);
        return NextResponse.json(responseData);

    } catch (error) {
        console.error('💥 Error syncing Clerk user:', error);
        return NextResponse.json(
            { error: 'Error al sincronizar usuario' },
            { status: 500 }
        );
    }
}
