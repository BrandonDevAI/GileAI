import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';
import { hashPassword, generateToken } from '@/lib/auth';
import { z } from 'zod';

const registerSchema = z.object({
    name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
    emailVerified: z.boolean().optional(),
});

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validar datos
        const validation = registerSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.errors[0].message },
                { status: 400 }
            );
        }

        const { name, email, password, emailVerified = false } = validation.data;

        // Verificar que sea un email de Gmail si no está verificado por OAuth
        if (!emailVerified && !email.endsWith('@gmail.com')) {
            return NextResponse.json(
                { error: 'Solo se permiten correos de Gmail (@gmail.com)' },
                { status: 400 }
            );
        }

        // Verificar si el email ya existe
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return NextResponse.json(
                { error: 'Este correo ya está registrado' },
                { status: 400 }
            );
        }

        // Crear usuario con 5 monedas iniciales
        const hashedPassword = await hashPassword(password);
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                coins: 5, // 5 monedas al registrarse
                emailVerified,
                provider: 'email',
            }
        });

        // Generar token
        const token = generateToken({ userId: user.id, email: user.email });

        // Establecer cookie
        const cookieStore = await cookies();
        cookieStore.set('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7, // 7 días
            path: '/',
        });

        return NextResponse.json({
            success: true,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                coins: user.coins,
                isPremium: user.isPremium,
            }
        });

    } catch (error) {
        console.error('Error en registro:', error);
        return NextResponse.json(
            { error: 'Error al registrar usuario' },
            { status: 500 }
        );
    }
}
