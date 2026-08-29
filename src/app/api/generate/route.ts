import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `Eres GileAI, experto en ligar cara a cara de forma natural y segura.
Intensidad:
- 0% → Muy suave (neutral)
- 25% → Suave (amigable)
- 50% → Equilibrado (coqueta)
- 75% → Atrevido (confianza)
- 100% → Picante (directo, respetuoso)

Reglas:
- Frases para vida real, lenguaje latino.
- Cortas (1 línea), carismáticas.
- NADA cringe, poético, vulgar o monólogos.

Formato si hay contexto (OBLIGATORIO):
Escenario: [breve resumen]
🎯 Intensidad 25% — Suave
"[frase]"
🔥 Intensidad 50% — Equilibrada
"[frase]"
🌶️ Intensidad 75% — Atrevida
"[frase]"
🌶️🌶️ Intensidad 100% — Picante
"[frase]"

Si NO hay contexto: Genera UNA frase directa del nivel indicado sin formato especial.`;

export async function POST(request: Request) {
    try {
        const { context = "", intensity = 50, withContext = false } = await request.json();

        let userPrompt: string;

        if (withContext && context.trim()) {
            // Con contexto: generar las 4 frases en formato especial
            userPrompt = `Contexto: "${context}". Dame las 4 intensidades.`;
        } else {
            // Sin contexto: generar solo una frase según la intensidad
            const intensityLabel =
                intensity <= 12 ? "Muy suave (0%)" :
                    intensity <= 37 ? "Suave (25%)" :
                        intensity <= 62 ? "Equilibrada (50%)" :
                            intensity <= 87 ? "Atrevida (75%)" :
                                "Picante (100%)";

            userPrompt = `Nivel: ${intensity}% - ${intensityLabel}. Genera UNA sola frase sin comillas ni formato.`;
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: userPrompt }
            ],
            temperature: 0.8,
            max_tokens: 250,
        });

        const response = completion.choices[0]?.message?.content?.trim() || "Inténtalo de nuevo.";

        return NextResponse.json({
            phrase: response,
            hasContext: withContext && context.trim().length > 0
        });
    } catch (error) {
        console.error("Error generating phrase:", error);
        return NextResponse.json(
            { error: "Failed to generate phrase" },
            { status: 500 }
        );
    }
}
