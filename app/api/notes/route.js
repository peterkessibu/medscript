import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI?.getGenerativeModel({
  model: "gemini-2.0-flash-lite",
  generationConfig: {
    temperature: 0.2,
    topP: 0.8,
    topK: 40,
    maxOutputTokens: 4096,
  },
});

export async function POST(request) {
  try {
    // Parse the request body
    const { text } = await request.json();

    if (!text || text.trim() === "") {
      return NextResponse.json(
        { error: "No transcription text provided" },
        { status: 400 },
      );
    }

    // Create the dynamic prompt
    const prompt = `
You are an expert text editor AI. Your task is to analyze the following transcription and restructure it for grammatical correctness, clarity, and readability.

TRANSCRIPTION:
"${text}"

GUIDELINES:
1. Correct any grammatical errors.
2. Remove filler words (e.g., "um", "uh") and unnecessary repetitions.
3. Ensure proper punctuation and sentence structure.
4. Maintain the original meaning of the transcription.
5. Pay special attention to speaker roles - DOCTOR vs PATIENT
6. Properly categorize information into appropriate sections
7. Maintain medical terminology accuracy
8. Be comprehensive but concise
9. Format consistently for readability
10. Do not add fictional information
11. Parse numerical values like vital signs accurately
12. Return the corrected and restructured text as a string value for the "restructuredText" field

Your response should be formatted as valid JSON:
{
  "restructuredText": "Your corrected and restructured text here..."
}
`;

    console.log("Sending request to Gemini API");

    // Send the prompt to the AI model
    let result;
    try {
      result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      });
    } catch (aiError) {
      console.error("Error from Gemini API:", aiError);
      return NextResponse.json(
        { error: `Error from Gemini API: ${aiError.message}` },
        { status: 500 },
      );
    }

    const responseText = await result.response.text();
    console.log("Raw response from Gemini:", responseText);

    // Parse the AI response
    try {
      // First try to parse the entire response as JSON
      let parsedResponse;
      try {
        parsedResponse = JSON.parse(responseText);
        if (parsedResponse.restructuredText) {
          return NextResponse.json({
            restructuredText: parsedResponse.restructuredText,
          });
        }
      } catch (directParseError) {
        // If direct parsing fails, try to extract JSON object from text
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          throw new Error("No JSON found in AI response");
        }

        try {
          parsedResponse = JSON.parse(jsonMatch[0]);
          if (parsedResponse.restructuredText) {
            return NextResponse.json({
              restructuredText: parsedResponse.restructuredText,
            });
          } else {
            throw new Error("No restructuredText field in parsed response");
          }
        } catch (extractedParseError) {
          throw new Error(
            `Failed to parse extracted JSON: ${extractedParseError.message}`,
          );
        }
      }

      // If we couldn't parse or find restructuredText, just use the raw text as fallback
      return NextResponse.json({
        restructuredText: responseText.replace(/```json|```/g, "").trim(),
      });
    } catch (parseError) {
      console.error("Error parsing AI response:", parseError);

      // Fallback: return the raw response text if we can't parse properly
      return NextResponse.json({
        restructuredText: responseText,
      });
    }
  } catch (error) {
    console.error("Error processing transcription:", error);
    return NextResponse.json(
      { error: `Failed to process transcription: ${error.message}` },
      { status: 500 },
    );
  }
}
