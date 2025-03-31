import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      console.error("Missing GROQ_API_KEY environment variable");
      return NextResponse.json(
        { error: "API key configuration error" },
        { status: 500 },
      );
    }

    const body = await request.json().catch(() => ({}));
    const { text, targetLanguage } = body;

    if (!text || !targetLanguage) {
      return NextResponse.json(
        { error: "Text and target language are required" },
        { status: 400 },
      );
    }

    const prompt = `You're processing speech-to-text transcription that may contain errors, filler words, or lack proper structure.

    First, correct any grammatical errors, typos, or speech artifacts in this transcription.
    Then structure the text properly with appropriate punctuation and paragraphs.
    If there are any repeated phrases or sentences, include them only once in your output.
    Finally, translate the corrected text to ${targetLanguage} while preserving any medical terminology accurately.

    Original transcription: "${text}"

    Respond only with the translated, corrected text - no explanations or additional commentary.`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqApiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          temperature: 0.2,
          max_tokens: 4096,
          top_p: 0.8,
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.statusText}`);
    }
    const data = await response.json();
    const translatedText = data.choices[0]?.message?.content?.trim();
    return NextResponse.json({ translatedText });
  } catch (error) {
    console.error("Translation error:", error);
    return NextResponse.json(
      { error: "Failed to translate text", details: error.message },
      { status: 500 },
    );
  }
}
