import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    // Validate API key configuration
    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      console.error("Missing GROQ_API_KEY environment variable");
      return NextResponse.json(
        { error: "API key configuration error" },
        { status: 500 }
      );
    }

    // Parse the request body
    const { text, targetLanguage } = await request.json();
    if (!text || !targetLanguage) {
      return NextResponse.json(
        { error: "Text and target language are required" },
        { status: 400 }
      );
    }

    // Construct the dynamic prompt similar to the other routes
    const prompt = `
You're processing a speech-to-text transcription that may contain errors,
filler words, or lack proper structure. First, correct any grammatical errors,
remove filler words, and structure the text with proper punctuation and paragraphs.
Then, translate the corrected text to ${targetLanguage} while preserving medical terminology accurately.

Original transcription:
"${text}"

Respond only with the translated, corrected text in valid JSON format as:
{
  "translatedText": "..."
}
    `;

    console.log("Sending translation request to Groq API");

    // Send the request to the external API with proper error handling
    let response;
    try {
      response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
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
      });
    } catch (aiError) {
      console.error("Error sending request to Groq API:", aiError);
      return NextResponse.json(
        { error: `Error from Groq API: ${aiError.message}` },
        { status: 500 }
      );
    }

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.statusText}`);
    }

    const data = await response.json();

    // Process the AI response to extract a valid JSON response
    let translatedText;
    try {
      // Assume the API returns a message with a JSON string
      let responseText = data.choices[0]?.message?.content?.trim();
      const jsonMatch = responseText && responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("No valid JSON found in response");
      }
      const parsedResponse = JSON.parse(jsonMatch[0]);
      translatedText = parsedResponse.translatedText || "";
    } catch (parseError) {
      console.error("Error parsing AI response:", parseError);
      return NextResponse.json(
        {
          error: "Could not parse translation result",
          details: parseError.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ translatedText });
  } catch (error) {
    console.error("Translation error:", error);
    return NextResponse.json(
      { error: "Failed to translate text", details: error.message },
      { status: 500 }
    );
  }
}
