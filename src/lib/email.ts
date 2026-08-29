// Función para enviar email de verificación
// Usando Resend (recomendado) o nodemailer

export async function sendVerificationEmail(email: string, code: string) {
    // Si tienes configurado Resend
    if (process.env.RESEND_API_KEY) {
        try {
            const response = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    from: 'GileAI <noreply@gileai.com>',
                    to: email,
                    subject: 'Código de verificación - GileAI',
                    html: `
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                            <h1 style="color: #ec4899; text-align: center;">¡Bienvenido a GileAI! 💕</h1>
                            <p style="font-size: 16px; color: #333;">Tu código de verificación es:</p>
                            <div style="background: linear-gradient(135deg, #ec4899, #8b5cf6); padding: 20px; border-radius: 10px; text-align: center; margin: 20px 0;">
                                <h2 style="color: white; font-size: 32px; letter-spacing: 8px; margin: 0;">${code}</h2>
                            </div>
                            <p style="font-size: 14px; color: #666;">Este código expirará en 10 minutos.</p>
                            <p style="font-size: 14px; color: #666;">Si no solicitaste este código, puedes ignorar este mensaje.</p>
                        </div>
                    `,
                }),
            });

            if (!response.ok) {
                throw new Error('Error al enviar email con Resend');
            }

            return { success: true };
        } catch (error) {
            console.error('Error con Resend:', error);
            throw error;
        }
    }

    // Fallback: Log en consola (solo para desarrollo)
    console.log('='.repeat(50));
    console.log('📧 CÓDIGO DE VERIFICACIÓN');
    console.log('='.repeat(50));
    console.log(`Email: ${email}`);
    console.log(`Código: ${code}`);
    console.log('='.repeat(50));

    return { success: true };
}
