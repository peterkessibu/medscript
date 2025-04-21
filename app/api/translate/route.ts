// File: app/api/translate/route.ts

import { NextResponse } from "next/server";

// --- Interfaces for Type Safety ---

interface TranslateRequestBody {
  text?: string;
  targetLanguage?: string;
}

// Simplified interface for the expected Groq response structure
interface GroqChoice {
  message?: {
    content?: string;
  };
}

interface GroqChatCompletionResponse {
  choices?: GroqChoice[];
  // Add other potential fields if needed
}

interface ParsedGroqResponse {
    translatedText?: string;
}


// --- CORS Headers ---
// IMPORTANT: For production, replace "*" with your specific frontend domain
// e.g., "https://your-medscript-app.com"
const allowedOrigin = process.env.NODE_ENV === 'production'
  ? 'https://medi-script-one.vercel.app/' // Replace with your actual domain in production
  : '*'; // Allow all for development

const corsHeaders = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Methods": "POST, OPTIONS", // Only allow POST and OPTIONS
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Requested-With",
};

// --- Route Handlers ---

/**
 * Handles POST requests for text translation using Groq API.
 */
export async function POST(request: Request): Promise<NextResponse> {
  try {
    // Note: OPTIONS check is handled by the dedicated OPTIONS function in App Router

    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      console.error("Missing GROQ_API_KEY environment variable");
      return NextResponse.json(
        { error: "API key configuration error" },
        { status: 500, headers: corsHeaders }
      );
    }

    // Parse the request body with type assertion and error handling
    let requestBody: TranslateRequestBody;
    try {
      requestBody = await request.json();
    } catch (parseError) {
      console.error("Error parsing request body:", parseError);
      return NextResponse.json(
        { error: "Invalid JSON format in request body" },
        { status: 400, headers: corsHeaders }
      );
    }

    const { text, targetLanguage } = requestBody;

    if (!text || !targetLanguage) {
      return NextResponse.json(
        { error: "Missing required fields: text and targetLanguage" },
        { status: 400, headers: corsHeaders }
      );
    }

    // Construct the prompt for the Groq API
    const prompt = `
You are an expert medical translator. You receive text, potentially from a speech-to-text transcription
which might contain errors, filler words (like 'um', 'uh'), or lack proper sentence structure.
Your tasks are:
1.  Carefully review the original transcription for clarity and grammatical correctness.
2.  Remove any filler words or unnecessary repetitions.
3.  Ensure proper punctuation and sentence/paragraph structure.
4.  Translate the corrected and cleaned text accurately into ${targetLanguage}.
5.  Preserve all medical terminology precisely during translation. Do not simplify or replace medical terms.

Original transcription:
"${text}"

Respond ONLY with the final translated text within a valid JSON object, like this:
{
  "translatedText": "..."
}
Do not include any explanations, apologies, or introductory/concluding remarks outside the JSON structure.
`;

    console.log(`Sending translation request to Groq API for language: ${targetLanguage}`);

    // Send the request to the Groq API
    let groqResponse: Response;
    try {
      groqResponse = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqApiKey}`,
          },
          body: JSON.stringify({
            model: "llama3-70b-8192",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.2, 
            max_tokens: 4096, 
            top_p: 0.8,
          }),
        }
      );
    } catch (fetchError) {
      console.error("Network error sending request to Groq API:", fetchError);
      return NextResponse.json(
        { error: "Failed to connect to translation service", details: fetchError.message },
        { status: 503, headers: corsHeaders } // Service Unavailable
      );
    }

    // Handle non-successful responses from Groq
    if (!groqResponse.ok) {
      const errorText = await groqResponse.text().catch(() => "Could not read error response body");
      console.error(`Groq API error (${groqResponse.status}): ${errorText}`);
      return NextResponse.json(
        {
          error: `Translation service error: ${groqResponse.status} ${groqResponse.statusText}`,
          details: errorText, // Provide details if possible
        },
        { status: 502, headers: corsHeaders } // Bad Gateway
      );
    }

    // Parse the successful Groq response
    let groqData: GroqChatCompletionResponse;
    try {
        groqData = await groqResponse.json();
    } catch (jsonError) {
        console.error("Error parsing JSON response from Groq API:", jsonError);
        return NextResponse.json(
            { error: "Invalid response format from translation service" },
            { status: 502, headers: corsHeaders } // Bad Gateway
        );
    }


    // Extract and parse the translated text from the response content
    let translatedText: string | undefined;
    try {
      const responseContent = groqData.choices?.[0]?.message?.content?.trim();
      if (!responseContent) {
        throw new Error("No content found in Groq response choices.");
      }

      // Attempt to find and parse JSON within the content (robust approach)
      const jsonMatch = responseContent.match(/\{[\s\S]*\}/);
      if (!jsonMatch || !jsonMatch[0]) {
         // Fallback: Maybe the LLM *did* return only the text? Less ideal.
         // Or maybe it failed the instruction entirely.
         console.warn("No JSON object found in Groq response content. Content:", responseContent);
         // If you expect *only* the text sometimes, you might use responseContent directly here.
         // For now, we'll treat it as an error if JSON isn't found as per the prompt.
         throw new Error("Expected JSON object not found in response content.");
      }

      const parsedResponse: ParsedGroqResponse = JSON.parse(jsonMatch[0]);
      translatedText = parsedResponse.translatedText;

      if (typeof translatedText !== 'string') {
          throw new Error("Parsed JSON does not contain a valid 'translatedText' string.");
      }

    } catch (parseError) {
      console.error("Error processing Groq response content:", parseError);
      return NextResponse.json(
        {
          error: "Could not extract translation from service response",
          details: parseError.message,
        },
        { status: 500, headers: corsHeaders }
      );
    }

    // Return the successful translation
    return NextResponse.json({ translatedText }, { headers: corsHeaders });

  } catch (error) {
    // Catch-all for unexpected errors
    console.error("Unexpected error in /api/translate:", error);
    return NextResponse.json(
      { error: "An internal server error occurred", details: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}

/**
 * Handles OPTIONS preflight requests for CORS.
 */
export async function OPTIONS(): Promise<NextResponse> {
  return new NextResponse(null, {
    status: 204, // No Content
    headers: {
      ...corsHeaders,
      "Allow": "POST, OPTIONS", // Explicitly state allowed methods
    },
  });
}

/**
 * Handles GET requests, explicitly disallowing them.
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    { error: "Method Not Allowed" },
    {
      status: 405,
      headers: {
        ...corsHeaders, // Include CORS headers even for errors
        "Allow": "POST, OPTIONS", // Indicate allowed methods
      },
    }
  );
}
