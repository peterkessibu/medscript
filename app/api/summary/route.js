import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Initialize the Google Generative AI with your API key
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

export async function POST(req) {
  try {
    // Parse the request body
    const { text } = await req.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "Valid text input is required" },
        { status: 400 },
      );
    }

    // Basic preprocessing to remove obvious repetition patterns
    let preprocessedText = text
      .replace(/(\b\w+\b)(\s+\1\b)+/g, "$1") // Remove immediately repeated words
      .replace(/(\.\s*){2,}/g, ".") // Remove repeated periods
      .trim();

    // Instantiate the model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-8b" });

    // Create prompt for text processing
    const prompt = `
      You are a medical transcription assistant. Clean up and format the following speech-to-text transcription:
      1. Remove any repeated phrases or sentences
      2. Fix grammar and punctuation
      3. Format into coherent paragraphs
      4. Preserve all medical terminology exactly
      5. Do NOT add any information that isn't in the original text
      6. Maintain the original meaning and content
      
      Here is the transcription to clean up:
      "${preprocessedText}"
    `;

    // Generate content with Gemini
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const processedText = response.text();

    // Return the processed text
    return NextResponse.json({ processedText });
  } catch (error) {
    console.error("Error processing text:", error);

    return NextResponse.json(
      {
        error: "Failed to process text",
        details: error.message || "Unknown error",
      },
      { status: 500 },
    );
  }
}
