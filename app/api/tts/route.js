import { NextResponse } from "next/server";

// Simple in-memory cache for TTS audio to avoid repeated API calls
const audioCache = new Map();

export async function POST(request) {
    try {
        const { text, type = "dialog", dialogHistory = [] } = await request.json();

        if (!text && !dialogHistory.length) {
            return NextResponse.json(
                { error: "No text or dialog history provided" },
                { status: 400 }
            );
        }

        // Create cache key
        const cacheKey = `${type}-${JSON.stringify(dialogHistory)}-${text}`;

        // Check cache first
        if (audioCache.has(cacheKey)) {
            const cachedAudio = audioCache.get(cacheKey);
            return new NextResponse(cachedAudio, {
                headers: {
                    "Content-Type": "audio/mpeg",
                    "Cache-Control": "public, max-age=3600",
                },
            });
        }

        let textToSpeak = text;

        // Process dialog history if provided
        if (dialogHistory.length > 0) {
            textToSpeak = dialogHistory
                .map((entry) => `${entry.speaker === "doctor" ? "Doctor" : "Patient"}: ${entry.text}`)
                .join(". ");
        }

        // For now, we'll use a simple approach with Web Speech API simulation
        // In production, you would integrate with OpenAI TTS, Google Cloud TTS, or ElevenLabs

        // Since we can't actually generate audio server-side with Web Speech API,
        // we'll return a placeholder response that the client can handle

        return NextResponse.json({
            message: "TTS request received",
            text: textToSpeak,
            type,
            note: "Audio generation should be handled on the client side for Web Speech API"
        });

    } catch (error) {
        console.error("TTS API error:", error);
        return NextResponse.json(
            { error: `TTS generation failed: ${error.message}` },
            { status: 500 }
        );
    }
}

// Optional: Add GET method for health check
export async function GET() {
    return NextResponse.json({ status: "TTS API is running" });
}
