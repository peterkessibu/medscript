import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-2.0-pro-exp-02-05",
});

const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
};

export async function POST(request) {
    try {
        // Parse the incoming request body
        const body = await request.json();
        const { text, targetLanguage } = body;

        if (!text || !targetLanguage) {
            return NextResponse.json(
                { error: "Text and target language are required" },
                { status: 400 }
            );
        }

        const chatSession = model.startChat({
            generationConfig,
            history: [
                {
                    role: "user",
                    parts: [
                        { text: "You are a live translator app that translates between languages accurately. Respond only with the translation, no additional text." },
                    ],
                },
                {
                    role: "model",
                    parts: [
                        { text: "I'll translate text accurately and provide only the translation without additional commentary." },
                    ],
                },
            ],
        });

        // Send message to get translation
        const prompt = `Translate the following text to ${targetLanguage}: "${text}"`;
        const result = await chatSession.sendMessage(prompt);
        const translatedText = await result.response.text();

        // Return the translated text
        return NextResponse.json({ translatedText });
    } catch (error) {
        console.error("Translation error:", error);
        return NextResponse.json(
            { error: "Failed to translate text" },
            { status: 500 }
        );
    }
}