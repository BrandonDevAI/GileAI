import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const audioFile = formData.get('audio') as Blob;

        if (!audioFile) {
            return NextResponse.json(
                { error: "No audio file provided" },
                { status: 400 }
            );
        }

        // Convert Blob to File for OpenAI API
        const file = new File([audioFile], 'audio.webm', { type: audioFile.type });

        const transcription = await openai.audio.transcriptions.create({
            file: file,
            model: "whisper-1",
            language: "es",
            response_format: "text",
        });

        // Clean hallucinations (Whisper often returns these for silence/noise)
        let cleanedText = transcription.trim();
        const hallucinations = [
            "amara.org",
            "subtítulos por la comunidad",
            "subtitulado por",
            "comunidad de amara.org",
            "watching",
            "thank you",
            "transcription by",
            "subtitles by"
        ];

        if (hallucinations.some(h => cleanedText.toLowerCase().includes(h)) || cleanedText.length < 3) {
            cleanedText = "";
        }

        return NextResponse.json({ text: cleanedText });
    } catch (error) {
        console.error("Error transcribing audio:", error);
        return NextResponse.json(
            { error: "Failed to transcribe audio" },
            { status: 500 }
        );
    }
}
