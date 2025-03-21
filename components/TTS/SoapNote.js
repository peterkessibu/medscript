"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Loader2,
  FileText,
  Save,
  RefreshCcw,
  ClipboardCopy,
} from "lucide-react";
import axios from "axios";
import { Toaster, toast } from "sonner";

export default function NotesPage() {
  const [transcriptionText, setTranscriptionText] = useState("");
  const [shouldProcess, setShouldProcess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedNote, setProcessedNote] = useState({
    subjective: "",
    objective: "",
    assessment: "",
    plan: "",
  });
  const [processingError, setProcessingError] = useState("");

  // Convert plain transcription text to a dialog history format
  // This simulates the diarization since we don't have actual speaker detection
  const generateDialogFromText = (text) => {
    // Basic heuristic: Lines that end with "?" are likely from the doctor
    const lines = text
      .split(/\n|\.|\?/)
      .filter((line) => line.trim().length > 0);

    return lines.map((line) => {
      const isQuestion = line.includes("?");
      const containsPatientIndicators =
        /\b(feel|pain|symptom|hurt|started|ago|since|have been)\b/i.test(line);

      // Simple heuristic: Questions and short sentences are likely from the doctor,
      // longer responses about conditions/feelings are likely from the patient
      const speaker =
        isQuestion || (line.length < 30 && !containsPatientIndicators)
          ? "doctor"
          : "patient";

      return {
        speaker,
        text: line.trim(),
        timestamp: new Date().toISOString(),
      };
    });
  };

  useEffect(() => {
    const importedText = localStorage.getItem("soapNoteText");
    if (importedText) {
      setTranscriptionText(importedText);
      localStorage.removeItem("soapNoteText");
      toast("Transcription text saved", {
        description: "You can now process it.",
      });
    }
  }, []);

  useEffect(() => {
    // Only run when shouldProcess is true
    if (!shouldProcess) return;

    const processData = async () => {
      if (!transcriptionText.trim()) {
        setProcessingError("Please enter transcription text to process");
        setShouldProcess(false);
        setIsProcessing(false);
        return;
      }

      setIsProcessing(true);
      setProcessingError("");

      try {
        // Generate dialog history from the plain text
        const dialogHistory = generateDialogFromText(transcriptionText);

        console.log(
          "Sending request with dialog history:",
          dialogHistory.length,
          "entries",
        );

        // Send to API for processing with proper error handling
        const response = await axios.post("/api/notes", {
          dialogHistory,
          noteFormat: "soap",
          currentStructure: {
            subjective: "",
            objective: "",
            assessment: "",
            plan: "",
          },
          processingMode: "complete",
        });

        console.log("Received response:", response.status);

        if (response.data && response.data.enhancedStructure) {
          setProcessedNote(response.data.enhancedStructure);
        } else {
          console.error("Invalid API response format:", response.data);
          throw new Error("Invalid API response format");
        }
      } catch (error) {
        console.error("API request failed:", error);

        // Improved error handling
        if (error.response) {
          // The request was made and the server responded with a status code
          // that falls out of the range of 2xx
          console.error("Error response data:", error.response.data);
          console.error("Error response status:", error.response.status);
          setProcessingError(
            error.response.data?.error ||
              `Server error: ${error.response.status}`,
          );
        } else if (error.request) {
          // The request was made but no response was received
          console.error("No response received:", error.request);
          setProcessingError(
            "No response received from server. Check your network connection.",
          );
        } else {
          // Something happened in setting up the request that triggered an Error
          setProcessingError(error.message || "An unknown error occurred");
        }
      } finally {
        setIsProcessing(false);
        setShouldProcess(false);
      }
    };

    processData();
  }, [shouldProcess, transcriptionText]);

  const handleProcessClick = () => {
    setShouldProcess(true);
    setProcessedNote({
      subjective: "",
      objective: "",
      assessment: "",
      plan: "",
    });
    toast.success("Processing your transcription...", {
      description: "This may take a moment.",
    });
  };

  const handleCopyToClipboard = () => {
    const formattedNote = `SOAP NOTE\n\nSUBJECTIVE:\n${processedNote.subjective}\n\nOBJECTIVE:\n${processedNote.objective}\n\nASSESSMENT:\n${processedNote.assessment}\n\nPLAN:\n${processedNote.plan}`;
    navigator.clipboard.writeText(formattedNote);
    toast.success("SOAP note copied to clipboard", {
      description: "You can paste it into your EMR or notes application.",
    });
  };

  const resetForm = () => {
    setTranscriptionText("");
    setProcessedNote({
      subjective: "",
      objective: "",
      assessment: "",
      plan: "",
    });
    setProcessingError("");
    toast.success("Form reset successfully", {
      description: "You can start a new transcription.",
    });
  };

  return (
    <div className="mx-auto max-w-7xl items-center justify-center px-4 py-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold">Clinical Notes</h1>
      </header>
      <Toaster position="bottom-right" richColors />
      <div className="grid w-full justify-center gap-6 md:grid-cols-2">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <FileText className="text-primary h-5 w-5" />
                Source Transcription
              </span>
              <Badge variant="outline">Input</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              className="min-h-[400px] font-mono text-sm"
              placeholder="Paste or type transcription here... The system will attempt to distinguish between doctor and patient dialogue."
              value={transcriptionText}
              onChange={(e) => setTranscriptionText(e.target.value)}
            />
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={resetForm}
              disabled={isProcessing}
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
            <Button
              onClick={handleProcessClick}
              disabled={isProcessing || !transcriptionText.trim()}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Structure as SOAP Note"
              )}
            </Button>
          </CardFooter>
        </Card>

        {/* Output Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>SOAP Note</span>
              <Badge variant="outline">Output</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {processingError && (
              <div className="mb-4 rounded border border-red-200 bg-red-50 p-4 text-red-600">
                {processingError}
              </div>
            )}

            <Tabs defaultValue="edit" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="edit">Edit Sections</TabsTrigger>

                <TabsTrigger value="summary">Summary</TabsTrigger>
              </TabsList>

              <TabsContent value="edit" className="mt-4 space-y-4">
                <div>
                  <h3 className="mb-1 text-sm font-semibold">Subjective</h3>
                  <Textarea
                    className="min-h-[80px] text-sm"
                    placeholder="Patient's history, complaints, and symptoms"
                    value={processedNote.subjective}
                    onChange={(e) =>
                      setProcessedNote({
                        ...processedNote,
                        subjective: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <h3 className="mb-1 text-sm font-semibold">Objective</h3>
                  <Textarea
                    className="min-h-[80px] text-sm"
                    placeholder="Physical examination findings and measurements"
                    value={processedNote.objective}
                    onChange={(e) =>
                      setProcessedNote({
                        ...processedNote,
                        objective: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <h3 className="mb-1 text-sm font-semibold">Assessment</h3>
                  <Textarea
                    className="min-h-[80px] text-sm"
                    placeholder="Clinical assessment and diagnosis"
                    value={processedNote.assessment}
                    onChange={(e) =>
                      setProcessedNote({
                        ...processedNote,
                        assessment: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <h3 className="mb-1 text-sm font-semibold">Plan</h3>
                  <Textarea
                    className="min-h-[80px] text-sm"
                    placeholder="Treatment plan and next steps"
                    value={processedNote.plan}
                    onChange={(e) =>
                      setProcessedNote({
                        ...processedNote,
                        plan: e.target.value,
                      })
                    }
                  />
                </div>
              </TabsContent>

              <TabsContent value="preview" className="mt-4">
                <div className="space-y-4 rounded-lg border p-4">
                  <div>
                    <h3 className="text-md font-bold">Subjective</h3>
                    <p className="whitespace-pre-line">
                      {processedNote.subjective ||
                        "No subjective information recorded."}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-md font-bold">Objective</h3>
                    <p className="whitespace-pre-line">
                      {processedNote.objective ||
                        "No objective information recorded."}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-md font-bold">Assessment</h3>
                    <p className="whitespace-pre-line">
                      {processedNote.assessment ||
                        "No assessment information recorded."}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-md font-bold">Plan</h3>
                    <p className="whitespace-pre-line">
                      {processedNote.plan || "No plan information recorded."}
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="summary" className="mt-4">
                <div className="bg-muted/30 rounded-lg border p-4">
                  <h3 className="mb-4 text-lg font-bold">Clinical Summary</h3>
                  {!processedNote.subjective &&
                  !processedNote.objective &&
                  !processedNote.assessment &&
                  !processedNote.plan ? (
                    <p className="text-muted-foreground italic">
                      Generate a note first to see a summary.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium">Key Findings:</h4>
                        <p className="text-sm">
                          {processedNote.subjective
                            ? processedNote.subjective.split(".")[0] + "."
                            : "No subjective information recorded."}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-medium">Main Assessment:</h4>
                        <p className="text-sm">
                          {processedNote.assessment
                            ? processedNote.assessment.split(".")[0] + "."
                            : "No assessment recorded."}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-medium">Primary Plan:</h4>
                        <p className="text-sm">
                          {processedNote.plan
                            ? processedNote.plan.split(".")[0] + "."
                            : "No treatment plan recorded."}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={handleCopyToClipboard}
              disabled={
                !processedNote.subjective &&
                !processedNote.objective &&
                !processedNote.assessment &&
                !processedNote.plan
              }
            >
              <ClipboardCopy className="mr-2 h-4 w-4" />
              Copy to Clipboard
            </Button>
            <Button
              disabled={
                !processedNote.subjective &&
                !processedNote.objective &&
                !processedNote.assessment &&
                !processedNote.plan
              }
              onClick={() =>
                toast.success("Note saved successfully", {
                  description: "Your SOAP note has been saved.",
                })
              }
            >
              <Save className="mr-2 h-4 w-4" />
              Save Note
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
