import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    // Parse request body
    const { transcriptionText } = await req.json();

    if (!transcriptionText || transcriptionText.trim() === "") {
      return NextResponse.json(
        { error: "Transcription text is required" },
        { status: 400 },
      );
    }

    // Configure model for optimal JSON generation
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash-lite",
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        maxOutputTokens: 2048,
      },
    });

    // Clear prompt focused on raw transcription analysis
    const prompt = `
You are an expert medical assistant analyzing a clinical conversation transcript.

TRANSCRIPT:
${transcriptionText}

Extract the key clinical information and generate a concise clinical summary with EXACTLY these three components:
1. Key Findings: Identify and summarize the main symptoms, complaints, and examination findings (1-2 sentences)
2. Main Assessment: Extract the primary diagnosis or clinical impression (1 sentence)
3. Primary Plan: Identify the main treatment approach or next steps (1 sentence)

YOUR OUTPUT MUST BE IN THIS EXACT JSON FORMAT:
{
  "keyFindings": "Patient's key symptoms and examination findings",
  "mainAssessment": "Primary diagnosis",
  "primaryPlan": "Main treatment approach"
}

Do not include ANY text outside this JSON structure.
`;

    console.log("Sending transcription for summary generation...");

    // Generate content with Gemini
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summaryText = response.text();

    console.log("Raw summary response:", summaryText);

    // Attempt to parse the AI response as JSON
    try {
      // First try direct parsing
      try {
        const parsedSummary = JSON.parse(summaryText);
        return NextResponse.json({
          keyFindings:
            parsedSummary.keyFindings || "Key findings not identified.",
          mainAssessment:
            parsedSummary.mainAssessment || "Assessment not identified.",
          primaryPlan: parsedSummary.primaryPlan || "Plan not identified.",
        });
      } catch (parseError) {
        console.error("Direct JSON parsing failed:", parseError);

        // If direct parsing fails, try extracting JSON from the text
        const jsonMatch = summaryText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            const extractedJson = jsonMatch[0];
            const parsedSummary = JSON.parse(extractedJson);
            return NextResponse.json({
              keyFindings:
                parsedSummary.keyFindings || "Key findings not identified.",
              mainAssessment:
                parsedSummary.mainAssessment || "Assessment not identified.",
              primaryPlan: parsedSummary.primaryPlan || "Plan not identified.",
            });
          } catch {
            throw new Error("Failed to extract valid JSON");
          }
        } else {
          throw new Error("No JSON structure found in response");
        }
      }
    } catch (error) {
      console.error(
        "Failed to parse AI response:",
        error,
        "Raw response:",
        summaryText,
      );

      // Return a structured error response that the frontend can handle
      return NextResponse.json({
        keyFindings:
          "Summary generation encountered an issue. Please try again.",
        mainAssessment: "Assessment summary not available.",
        primaryPlan: "Treatment plan summary not available.",
      });
    }
  } catch (error) {
    console.error("Error generating summary:", error);

    // Always return a valid response object to avoid frontend errors
    return NextResponse.json({
      keyFindings: "Summary generation failed. Please try again later.",
      mainAssessment: "Assessment summary unavailable due to processing error.",
      primaryPlan:
        "Treatment plan summary unavailable due to processing error.",
    });
  }
}
