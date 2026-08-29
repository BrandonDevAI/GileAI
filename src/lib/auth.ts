import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import prisma from './prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'gileai-super-secret-key-2024';
const TOKEN_EXPIRY = '7d';

export interface JWTPayload {
    userId: string;
    email: string;
}

// Generar hash de contraseña
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
}

// Verificar contraseña
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

// Generar JWT Token
export function generateToken(payload: JWTPayload): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
}

// Verificar y decodificar JWT Token
export function verifyToken(token: string): JWTPayload | null {
    try {
        return jwt.verify(token, JWT_SECRET) as JWTPayload;
    } catch {
        return null;
    }
}

// Obtener usuario actual desde cookies
export async function getCurrentUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    if (!token) return null;

    const payload = verifyToken(token);
    if (!payload) return null;

    const user = await prisma.user.findUnique({
        where: { id: payload.userId },
        select: {
            id: true,
            name: true,
            email: true,
            coins: true,
            isPremium: true,
            premiumUntil: true,
        }
    });

    // Verificar si premium ha expirado
    if (user && user.isPremium && user.premiumUntil) {
        if (new Date() > new Date(user.premiumUntil)) {
            // Premium expirado, actualizar en DB
            await prisma.user.update({
                where: { id: user.id },
                data: { isPremium: false, premiumUntil: null }
            });
            return { ...user, isPremium: false, premiumUntil: null };
        }
    }

    return user;
}

// Obtener o crear sesión anónima
export async function getAnonymousSession(sessionId: string) {
    let session = await prisma.anonymousSession.findUnique({
        where: { sessionId }
    });

    if (!session) {
        session = await prisma.anonymousSession.create({
            data: { sessionId }
        });
    }

    return session;
}

// Descontar moneda de sesión anónima
export async function decrementAnonymousCoins(sessionId: string, amount: number = 1): Promise<{ success: boolean; coins: number }> {
    const session = await getAnonymousSession(sessionId);

    if (session.coins < amount) {
        return { success: false, coins: session.coins };
    }

    const updated = await prisma.anonymousSession.update({
        where: { sessionId },
        data: { coins: session.coins - amount }
    });

    return { success: true, coins: updated.coins };
}

// Descontar moneda de usuario registrado
export async function decrementUserCoins(userId: string, amount: number = 1): Promise<{ success: boolean; coins: number; isPremium: boolean }> {
    const user = await prisma.user.findUnique({
        where: { id: userId }
    });

    if (!user) {
        return { success: false, coins: 0, isPremium: false };
    }

    // Premium tiene monedas ilimitadas
    if (user.isPremium && user.premiumUntil && new Date() < new Date(user.premiumUntil)) {
        return { success: true, coins: -1, isPremium: true }; // -1 indica ilimitado
    }

    if (user.coins < amount) {
        return { success: false, coins: user.coins, isPremium: false };
    }

    const updated = await prisma.user.update({
        where: { id: userId },
        data: { coins: user.coins - amount }
    });

    return { success: true, coins: updated.coins, isPremium: false };
}
