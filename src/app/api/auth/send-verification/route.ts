import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { sendVerificationEmail } from '@/lib/email';

// Generar código de 6 dígitos
function generateVerificationCode(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email } = body;

        if (!email || !email.includes('@')) {
            return NextResponse.json(
                { error: 'Email inválido' },
                { status: 400 }
            );
        }

        // Verificar que sea un email de Gmail
        if (!email.endsWith('@gmail.com')) {
            return NextResponse.json(
                { error: 'Solo se permiten correos de Gmail (@gmail.com)' },
                { status: 400 }
            );
        }

        // Verificar si el email ya está registrado
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser && existingUser.emailVerified) {
            return NextResponse.json(
                { error: 'Este correo ya está registrado y verificado' },
                { status: 400 }
            );
        }

        // Eliminar códigos anteriores del mismo email
        await prisma.emailVerification.deleteMany({
            where: { email }
        });

        // Generar nuevo código
        const code = generateVerificationCode();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutos

        // Guardar código en la base de datos
        await prisma.emailVerification.create({
            data: {
                email,
                code,
                expiresAt,
            }
        });

        // Enviar email con el código
        await sendVerificationEmail(email, code);

        return NextResponse.json({
            success: true,
            message: 'Código de verificación enviado',
        });

    } catch (error) {
        console.error('Error enviando código de verificación:', error);
        return NextResponse.json(
            { error: 'Error al enviar código de verificación' },
            { status: 500 }
        );
    }
}
