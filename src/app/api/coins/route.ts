import { NextResponse } from 'next/server';
import { getCurrentUser, decrementUserCoins, decrementAnonymousCoins, getAnonymousSession } from '@/lib/auth';

// GET - Obtener monedas actuales
export async function GET(request: Request) {
    try {
        // Verificar si hay usuario autenticado
        const user = await getCurrentUser();

        if (user) {
            return NextResponse.json({
                coins: user.isPremium ? -1 : user.coins, // -1 = ilimitado
                isPremium: user.isPremium,
                isAuthenticated: true,
            });
        }

        // Usuario anónimo - obtener desde query
        const { searchParams } = new URL(request.url);
        const sessionId = searchParams.get('sessionId');

        if (!sessionId) {
            return NextResponse.json({
                coins: 5, // Default para nuevas sesiones
                isPremium: false,
                isAuthenticated: false,
            });
        }

        // Obtener sesión anónima
        const session = await getAnonymousSession(sessionId);

        return NextResponse.json({
            coins: session.coins,
            isPremium: false,
            isAuthenticated: false,
        });

    } catch (error) {
        console.error('Error obteniendo monedas:', error);
        return NextResponse.json(
            { error: 'Error al obtener monedas' },
            { status: 500 }
        );
    }
}

// POST - Consumir una moneda
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { sessionId, amount = 1 } = body;

        // Verificar si hay usuario autenticado
        const user = await getCurrentUser();

        if (user) {
            const result = await decrementUserCoins(user.id, amount);

            if (!result.success) {
                return NextResponse.json({
                    success: false,
                    coins: result.coins,
                    needsSubscription: true,
                    message: 'Te quedaste sin monedas',
                });
            }

            return NextResponse.json({
                success: true,
                coins: result.coins,
                isPremium: result.isPremium,
                isAuthenticated: true,
            });
        }

        // Usuario anónimo
        if (!sessionId) {
            return NextResponse.json(
                { error: 'Session ID requerido' },
                { status: 400 }
            );
        }

        const result = await decrementAnonymousCoins(sessionId, amount);

        if (!result.success) {
            return NextResponse.json({
                success: false,
                coins: 0,
                needsRegistration: true,
                message: '¿Quieres más monedas?',
            });
        }

        return NextResponse.json({
            success: true,
            coins: result.coins,
            isAuthenticated: false,
        });

    } catch (error) {
        console.error('Error consumiendo moneda:', error);
        return NextResponse.json(
            { error: 'Error al consumir moneda' },
            { status: 500 }
        );
    }
}

