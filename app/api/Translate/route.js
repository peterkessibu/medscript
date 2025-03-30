import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY_TRANSLATE;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-lite",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
  responseMimeType: "text/plain",
};

// Add OPTIONS handler for CORS preflight requests
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function POST(request) {
  try {
    // Check if GEMINI_API_KEY_TRANSLATE is available
    if (!apiKey) {
      console.error("Missing GEMINI_API_KEY_TRANSLATE environment variable");
      return NextResponse.json(
        { error: "API key configuration error" },
        { status: 500 }
      );
    }

    // Parse the incoming request body
    const body = await request.json();
    const { text, targetLanguage } = body;

    if (!text || !targetLanguage) {
      return NextResponse.json(
        { error: "Text and target language are required" },
        { status: 400 },
      );
    }

    const chatSession = model.startChat({
      generationConfig,
      history: [
        {
          role: "user",
          parts: [
            {
              text: "You are a live translator app that translates between languages accurately. Respond only with the translation, no additional text.",
            },
          ],
        },
        {
          role: "model",
          parts: [
            {
              text: "I'll translate text accurately and provide only the translation without additional commentary.",
            },
          ],
        },
      ],
    });

    // Send message to get translation
    const prompt = `You're processing speech-to-text transcription that may contain errors, filler words, or lack proper structure.

    First, correct any grammatical errors, typos, or speech artifacts in this transcription.
    Then structure the text properly with appropriate punctuation and paragraphs.
    If there are any repeated phrases or sentences, include them only once in your output.
    Finally, translate the corrected text ${targetLanguage} while preserving any medical terminology accurately.

    Original transcription: "${text}"

    Respond only with the translated, corrected text - no explanations or additional commentary.`;
    const result = await chatSession.sendMessage(prompt);
    const translatedText = result.response.text();

    // Return the translated text
    return NextResponse.json({ translatedText });
  } catch (error) {
    console.error("Translation error:", error);
    return NextResponse.json(
      { error: "Failed to translate text" },
      { status: 500 },
    );
  }
}
