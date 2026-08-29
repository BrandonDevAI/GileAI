import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';

// API para activación MANUAL de premium por admin
// En producción, proteger con autenticación de admin

const activateSchema = z.object({
    email: z.string().email('Email inválido'),
    adminKey: z.string().min(1, 'Admin key requerida'),
});

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validar datos
        const validation = activateSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.errors[0].message },
                { status: 400 }
            );
        }

        const { email, adminKey } = validation.data;

        // Verificar clave de admin (en producción usar algo más seguro)
        const ADMIN_KEY = process.env.ADMIN_KEY || 'gileai-admin-2024';
        if (adminKey !== ADMIN_KEY) {
            return NextResponse.json(
                { error: 'No autorizado' },
                { status: 401 }
            );
        }

        // Buscar usuario por email
        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return NextResponse.json(
                { error: 'Usuario no encontrado con ese correo' },
                { status: 404 }
            );
        }

        // Calcular fecha de expiración (30 días desde ahora)
        const premiumUntil = new Date();
        premiumUntil.setDate(premiumUntil.getDate() + 30);

        // Activar premium
        const updatedUser = await prisma.user.update({
            where: { id: user.id },
            data: {
                isPremium: true,
                premiumUntil,
            }
        });

        return NextResponse.json({
            success: true,
            message: `Premium activado para ${email}`,
            user: {
                id: updatedUser.id,
                name: updatedUser.name,
                email: updatedUser.email,
                isPremium: updatedUser.isPremium,
                premiumUntil: updatedUser.premiumUntil,
            }
        });

    } catch (error) {
        console.error('Error activando premium:', error);
        return NextResponse.json(
            { error: 'Error al activar premium' },
            { status: 500 }
        );
    }
}

// GET - Buscar usuario por email (para verificar antes de activar)
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');
        const adminKey = searchParams.get('adminKey');

        // Verificar clave de admin
        const ADMIN_KEY = process.env.ADMIN_KEY || 'gileai-admin-2024';
        if (adminKey !== ADMIN_KEY) {
            return NextResponse.json(
                { error: 'No autorizado' },
                { status: 401 }
            );
        }

        if (!email) {
            return NextResponse.json(
                { error: 'Email requerido' },
                { status: 400 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                name: true,
                email: true,
                coins: true,
                isPremium: true,
                premiumUntil: true,
                createdAt: true,
            }
        });

        if (!user) {
            return NextResponse.json(
                { error: 'Usuario no encontrado' },
                { status: 404 }
            );
        }

        return NextResponse.json({ user });

    } catch (error) {
        console.error('Error buscando usuario:', error);
        return NextResponse.json(
            { error: 'Error al buscar usuario' },
            { status: 500 }
        );
    }
}
