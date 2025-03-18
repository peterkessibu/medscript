import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey)

const model = genAI?.getGenerativeModel({
    model: "gemini-2.0-pro-exp-02-05",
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
        const { dialogHistory, noteFormat, currentStructure, processingMode } =
            await request.json();

        // Log what we received
        console.log(`Received request with ${dialogHistory?.length || 0} dialog entries`);

        if (!dialogHistory || dialogHistory.length === 0) {
            return NextResponse.json(
                { error: "No conversation data provided" },
                { status: 400 },
            );
        }

        // Format the conversation for AI processing
        const conversationText = dialogHistory
            .map((entry) => `${entry.speaker.toUpperCase()}: ${entry.text}`)
            .join("\n");

        // Create the dynamic prompt based on the request
        const prompt = createNotePrompt(
            conversationText,
            noteFormat || "soap",
            currentStructure || {},
            processingMode || "complete",
        );

        console.log("Sending request to Gemini API");

        // Send to AI model with proper error handling
        let result;
        try {
            result = await model.generateContent({
                contents: [{ role: "user", parts: [{ text: prompt }] }],
            });
        } catch (aiError) {
            console.error("Gemini API error:", aiError);
            return NextResponse.json({
                error: `Error from Gemini API: ${aiError.message}`
            }, { status: 500 });
        }

        console.log("Received response from Gemini API");
        const responseText = result.response.text();

        // Parse the AI response
        try {
            // Look for JSON in the response
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                console.log("No JSON found in response, parsing manually");
                // Fallback to manual parsing if structured JSON not detected
                const enhancedStructure = parseUnstructuredAIResponse(responseText);
                return NextResponse.json({ enhancedStructure });
            }

            console.log("Parsing JSON response");
            const enhancedStructure = JSON.parse(jsonMatch[0]);
            return NextResponse.json({ enhancedStructure });
        } catch (parseError) {
            console.error("Error parsing AI response:", parseError);
            console.log("Raw AI response:", responseText);

            // Fallback structure
            const fallbackStructure = {
                subjective: currentStructure?.subjective || "",
                objective: currentStructure?.objective || "",
                assessment: currentStructure?.assessment || "",
                plan: currentStructure?.plan || "",
            };

            return NextResponse.json({
                enhancedStructure: fallbackStructure,
                parseError: "Could not parse AI response",
            });
        }
    } catch (error) {
        console.error("Error processing medical note:", error);
        return NextResponse.json(
            { error: `Failed to process medical note: ${error.message}` },
            { status: 500 },
        );
    }
}

// Helper function for parsing unstructured AI responses
function parseUnstructuredAIResponse(text) {
    const sections = {
        subjective: "",
        objective: "",
        assessment: "",
        plan: "",
    };

    // Look for SOAP headers
    const subjectiveMatch = text.match(
        /SUBJECTIVE:?\s*([\s\S]*?)(?=OBJECTIVE:|ASSESSMENT:|PLAN:|$)/i,
    );
    const objectiveMatch = text.match(
        /OBJECTIVE:?\s*([\s\S]*?)(?=SUBJECTIVE:|ASSESSMENT:|PLAN:|$)/i,
    );
    const assessmentMatch = text.match(
        /ASSESSMENT:?\s*([\s\S]*?)(?=SUBJECTIVE:|OBJECTIVE:|PLAN:|$)/i,
    );
    const planMatch = text.match(
        /PLAN:?\s*([\s\S]*?)(?=SUBJECTIVE:|OBJECTIVE:|ASSESSMENT:|$)/i,
    );

    if (subjectiveMatch) sections.subjective = subjectiveMatch[1].trim();
    if (objectiveMatch) sections.objective = objectiveMatch[1].trim();
    if (assessmentMatch) sections.assessment = assessmentMatch[1].trim();
    if (planMatch) sections.plan = planMatch[1].trim();

    return sections;
}

// Create the dynamic AI prompt based on the request parameters
function createNotePrompt(
    conversationText,
    noteFormat,
    currentStructure,
    processingMode = "complete",
) {
    // Base prompt for medical note structuring
    const basePrompt = `
You are an expert medical scribe AI with extensive training in clinical documentation. 
Your task is to analyze the following doctor-patient conversation and generate a structured medical note.

CONVERSATION:
${conversationText}

Please organize this clinical encounter into a clear ${noteFormat.toUpperCase()} format medical note.

GUIDELINES:
1. Pay special attention to speaker roles - DOCTOR vs PATIENT
2. Properly categorize information into appropriate sections
3. Maintain medical terminology accuracy
4. Be comprehensive but concise
5. Format consistently for readability
6. Do not add fictional information
7. Parse numerical values like vital signs accurately

CURRENT STRUCTURE:
${JSON.stringify(currentStructure, null, 2)}

I need you to return a valid JSON object with the following structure:
{
  "subjective": "Patient history and complaints go here",
  "objective": "Examination findings go here",
  "assessment": "Clinical impressions and diagnosis go here",
  "plan": "Treatment recommendations and follow-up go here"
}

Return ONLY valid JSON without additional text or explanation.
`;

    // Enhanced prompts for different processing modes
    if (processingMode === "realtime") {
        return (
            basePrompt +
            `
Analyze the conversation incrementally as it happens. Focus on the most recent exchanges
while maintaining context from previous parts of the conversation.
`
        );
    } else if (processingMode === "complete") {
        return (
            basePrompt +
            `
This is a complete medical encounter. Provide a comprehensive analysis of the entire conversation,
organizing information into a cohesive medical note.
`
        );
    }

    return basePrompt;
}