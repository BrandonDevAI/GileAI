import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, code } = body;

        if (!email || !code) {
            return NextResponse.json(
                { error: 'Email y código son requeridos' },
                { status: 400 }
            );
        }

        // Buscar código de verificación
        const verification = await prisma.emailVerification.findFirst({
            where: {
                email,
                code,
            }
        });

        if (!verification) {
            return NextResponse.json(
                { error: 'Código inválido' },
                { status: 400 }
            );
        }

        // Verificar si el código ha expirado
        if (new Date() > verification.expiresAt) {
            await prisma.emailVerification.delete({
                where: { id: verification.id }
            });
            return NextResponse.json(
                { error: 'El código ha expirado. Solicita uno nuevo.' },
                { status: 400 }
            );
        }

        // Código válido, eliminar de la base de datos
        await prisma.emailVerification.delete({
            where: { id: verification.id }
        });

        return NextResponse.json({
            success: true,
            message: 'Email verificado correctamente',
        });

    } catch (error) {
        console.error('Error verificando código:', error);
        return NextResponse.json(
            { error: 'Error al verificar código' },
            { status: 500 }
        );
    }
}
