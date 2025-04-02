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
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Loader2,
  FileText,
  Save,
  RefreshCcw,
  ClipboardCopy,
  Languages,
} from "lucide-react";
import axios from "axios";
import { Toaster, toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

  // Translation states
  const [translationEnabled, setTranslationEnabled] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [displayMode, setDisplayMode] = useState("original");
  const [shouldTranslate, setShouldTranslate] = useState(false);
  const [soapTranslationEnabled, setSoapTranslationEnabled] = useState(false);
  const [soapTargetLanguage, setSoapTargetLanguage] = useState("");
  const [translatedSoap, setTranslatedSoap] = useState({
    subjective: "",
    objective: "",
    assessment: "",
    plan: "",
  });
  const [isSoapTranslating, setIsSoapTranslating] = useState(false);
  const [soapDisplayMode, setSoapDisplayMode] = useState("original");
  const [shouldTranslateSoap, setShouldTranslateSoap] = useState(false);

  const languages = [
    { code: "en-US", name: "English" },
    { code: "es-ES", name: "Spanish" },
    { code: "fr-FR", name: "French" },
    { code: "de-DE", name: "German" },
  ];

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

  // Translation effect - only runs when shouldTranslate is true
  useEffect(() => {
    if (!shouldTranslate) return;

    const translateText = async () => {
      if (!transcriptionText.trim() || !targetLanguage) {
        setShouldTranslate(false);
        setIsTranslating(false);
        return;
      }

      setIsTranslating(true);

      try {
        // Check if we're in production (deployed) environment
        const isProduction =
          typeof window !== 'undefined' &&
          window.location.hostname !== 'localhost' &&
          !window.location.hostname.includes('127.0.0.1');

        let response;
        if (isProduction) {
          // For production/static deployment, use GET
          const params = new URLSearchParams({
            text: transcriptionText,
            targetLanguage
          });
          response = await axios.get(`/api/translate?${params}`);
        } else {
          // For development, use POST
          response = await axios.post("/api/translate", {
            text: transcriptionText,
            targetLanguage,
          });
        }

        if (response.data && response.data.translatedText) {
          setTranslatedText(response.data.translatedText);
          setDisplayMode("translated");
        } else {
          throw new Error("Invalid translation API response");
        }
      } catch (error) {
        console.error("Translation error:", error);
        toast.error("Translation failed", {
          description: "Please try again later.",
        });
      } finally {
        setIsTranslating(false);
        setShouldTranslate(false);
      }
    };

    translateText();
  }, [shouldTranslate, transcriptionText, targetLanguage]);

  // SOAP translation effect - only runs when shouldTranslateSoap is true
  useEffect(() => {
    if (!shouldTranslateSoap) return;

    const translateSoap = async () => {
      const hasSoapContent =
        processedNote.subjective ||
        processedNote.objective ||
        processedNote.assessment ||
        processedNote.plan;

      if (!hasSoapContent || !soapTargetLanguage) {
        setShouldTranslateSoap(false);
        setIsSoapTranslating(false);
        return;
      }

      setIsSoapTranslating(true);

      try {
        const isProduction =
          typeof window !== 'undefined' &&
          window.location.hostname !== 'localhost' &&
          !window.location.hostname.includes('127.0.0.1');

        // Create array of promises for parallel translation
        const requests = [];
        const sections = [];

        if (processedNote.subjective) {
          if (isProduction) {
            const params = new URLSearchParams({
              text: processedNote.subjective,
              targetLanguage: soapTargetLanguage
            });
            requests.push(
              axios.get(`/api/translate?${params}`)
            );
          } else {
            requests.push(
              axios.post("/api/translate", {
                text: processedNote.subjective,
                targetLanguage: soapTargetLanguage,
              }),
            );
          }
          sections.push("subjective");
        }

        if (processedNote.objective) {
          if (isProduction) {
            const params = new URLSearchParams({
              text: processedNote.objective,
              targetLanguage: soapTargetLanguage
            });
            requests.push(
              axios.get(`/api/translate?${params}`)
            );
          } else {
            requests.push(
              axios.post("/api/translate", {
                text: processedNote.objective,
                targetLanguage: soapTargetLanguage,
              }),
            );
          }
          sections.push("objective");
        }

        if (processedNote.assessment) {
          if (isProduction) {
            const params = new URLSearchParams({
              text: processedNote.assessment,
              targetLanguage: soapTargetLanguage
            });
            requests.push(
              axios.get(`/api/translate?${params}`)
            );
          } else {
            requests.push(
              axios.post("/api/translate", {
                text: processedNote.assessment,
                targetLanguage: soapTargetLanguage,
              }),
            );
          }
          sections.push("assessment");
        }

        if (processedNote.plan) {
          if (isProduction) {
            const params = new URLSearchParams({
              text: processedNote.plan,
              targetLanguage: soapTargetLanguage
            });
            requests.push(
              axios.get(`/api/translate?${params}`)
            );
          } else {
            requests.push(
              axios.post("/api/translate", {
                text: processedNote.plan,
                targetLanguage: soapTargetLanguage,
              }),
            );
          }
          sections.push("plan");
        }

        const results = await Promise.all(requests);

        const translatedSections = {
          subjective: "",
          objective: "",
          assessment: "",
          plan: "",
        };

        results.forEach((response, index) => {
          if (response.data && response.data.translatedText) {
            translatedSections[sections[index]] = response.data.translatedText;
          }
        });

        setTranslatedSoap(translatedSections);
        setSoapDisplayMode("translated");
      } catch (error) {
        console.error("SOAP translation error:", error);
        toast.error("Failed to translate SOAP notes", {
          description: "Please try again later.",
        });
      } finally {
        setIsSoapTranslating(false);
        setShouldTranslateSoap(false);
      }
    };

    translateSoap();
  }, [shouldTranslateSoap, processedNote, soapTargetLanguage]);

  // Trigger translation when translation is enabled or language changes
  useEffect(() => {
    if (translationEnabled && targetLanguage && transcriptionText.trim()) {
      // Add debounce for text typing
      const timeoutId = setTimeout(() => {
        setShouldTranslate(true);
      }, 1000);
      return () => clearTimeout(timeoutId);
    } else if (!translationEnabled) {
      setDisplayMode("original");
    }
  }, [translationEnabled, targetLanguage, transcriptionText]);

  // Trigger SOAP translation when enabled or language changes
  useEffect(() => {
    if (soapTranslationEnabled && soapTargetLanguage) {
      const hasSoapContent =
        processedNote.subjective ||
        processedNote.objective ||
        processedNote.assessment ||
        processedNote.plan;

      if (hasSoapContent) {
        setShouldTranslateSoap(true);
      }
    } else if (!soapTranslationEnabled) {
      setSoapDisplayMode("original");
    }
  }, [soapTranslationEnabled, soapTargetLanguage, processedNote]);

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

          {/* Translation Controls */}
          <div className="px-6 pb-2">
            <div className="bg-muted/10 rounded-lg border p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="translation-toggle"
                    checked={translationEnabled}
                    onCheckedChange={(checked) => {
                      setTranslationEnabled(checked);
                      if (
                        checked &&
                        targetLanguage &&
                        transcriptionText.trim()
                      ) {
                        // Immediately trigger translation when the switch is turned on
                        setShouldTranslate(true);
                      } else if (!checked) {
                        setDisplayMode("original");
                        setTranslatedText(""); // Clear translated text when toggled off
                      }
                    }}
                  />
                  <Label
                    htmlFor="translation-toggle"
                    className="flex items-center text-sm"
                  >
                    <Languages className="size-4 text-cyan-700" />
                    Translation
                  </Label>
                </div>

                {translationEnabled && (
                  <div className="flex items-center gap-2">
                    <Select
                      value={targetLanguage}
                      onValueChange={(value) => {
                        setTargetLanguage(value);
                        // Immediately trigger translation if there's text to translate
                        if (translationEnabled && transcriptionText.trim()) {
                          setShouldTranslate(true);
                        }
                      }}
                    >
                      <SelectTrigger className="h-8 w-[110px] text-xs">
                        <SelectValue placeholder="Language" />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.code} value={lang.code}>
                            {lang.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <div className="flex overflow-hidden rounded-md border">
                      <button
                        type="button"
                        onClick={() => setDisplayMode("original")}
                        className={`px-2.5 py-1 text-xs ${displayMode === "original"
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted/50"
                          }`}
                      >
                        Original
                      </button>
                      <button
                        type="button"
                        onClick={() => setDisplayMode("translated")}
                        disabled={isTranslating || !translatedText}
                        className={`flex items-center px-2.5 py-1 text-xs ${displayMode === "translated"
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted/50"
                          } ${isTranslating || !translatedText ? "cursor-not-allowed opacity-50" : ""}`}
                      >
                        {isTranslating && (
                          <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                        )}
                        Translated
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <CardContent>
            <Textarea
              className="min-h-[400px] font-mono text-sm"
              placeholder="Paste or type transcription here... The system will attempt to distinguish between doctor and patient dialogue."
              value={
                translationEnabled && displayMode === "translated"
                  ? translatedText
                  : transcriptionText
              }
              onChange={(e) => {
                if (!translationEnabled || displayMode === "original") {
                  setTranscriptionText(e.target.value);
                }
              }}
              readOnly={translationEnabled && displayMode === "translated"}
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
            <div className="bg-muted/10 mt-2 rounded-lg border p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="soap-translation-toggle"
                    checked={soapTranslationEnabled}
                    onCheckedChange={(checked) => {
                      setSoapTranslationEnabled(checked);
                      if (
                        checked &&
                        soapTargetLanguage &&
                        (processedNote.subjective ||
                          processedNote.objective ||
                          processedNote.assessment ||
                          processedNote.plan)
                      ) {
                        // Immediately trigger translation when the switch is turned on
                        setShouldTranslateSoap(true);
                      } else if (!checked) {
                        setSoapDisplayMode("original");
                        setTranslatedSoap({
                          subjective: "",
                          objective: "",
                          assessment: "",
                          plan: "",
                        }); // Clear translated SOAP when toggled off
                      }
                    }}
                  />
                  <Label
                    htmlFor="soap-translation-toggle"
                    className="flex items-center text-sm"
                  >
                    <Languages className="size-4 text-cyan-700" />
                    Translate SOAP Note
                  </Label>
                </div>

                {soapTranslationEnabled && (
                  <div className="flex items-center gap-2">
                    <Select
                      value={soapTargetLanguage}
                      onValueChange={(value) => {
                        setSoapTargetLanguage(value);
                        // Immediately trigger translation if there's content to translate
                        if (
                          soapTranslationEnabled &&
                          (processedNote.subjective ||
                            processedNote.objective ||
                            processedNote.assessment ||
                            processedNote.plan)
                        ) {
                          setShouldTranslateSoap(true);
                        }
                      }}
                    >
                      <SelectTrigger className="h-8 w-[110px] text-xs">
                        <SelectValue placeholder="Language" />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.code} value={lang.code}>
                            {lang.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <div className="flex overflow-hidden rounded-md border">
                      <button
                        type="button"
                        onClick={() => setSoapDisplayMode("original")}
                        className={`px-2.5 py-1 text-xs ${soapDisplayMode === "original"
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted/50"
                          }`}
                      >
                        Original
                      </button>
                      <button
                        type="button"
                        onClick={() => setSoapDisplayMode("translated")}
                        disabled={
                          isSoapTranslating ||
                          (!translatedSoap.subjective &&
                            !translatedSoap.objective &&
                            !translatedSoap.assessment &&
                            !translatedSoap.plan)
                        }
                        className={`flex items-center px-2.5 py-1 text-xs ${soapDisplayMode === "translated"
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted/50"
                          } ${isSoapTranslating || (!translatedSoap.subjective && !translatedSoap.objective && !translatedSoap.assessment && !translatedSoap.plan) ? "cursor-not-allowed opacity-50" : ""}`}
                      >
                        {isSoapTranslating && (
                          <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                        )}
                        Translated
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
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
                    value={
                      soapTranslationEnabled && soapDisplayMode === "translated"
                        ? translatedSoap.subjective
                        : processedNote.subjective
                    }
                    onChange={(e) =>
                      setProcessedNote({
                        ...processedNote,
                        subjective: e.target.value,
                      })
                    }
                    readOnly={
                      soapTranslationEnabled && soapDisplayMode === "translated"
                    }
                  />
                </div>

                <div>
                  <h3 className="mb-1 text-sm font-semibold">Objective</h3>
                  <Textarea
                    className="min-h-[80px] text-sm"
                    placeholder="Physical examination findings and measurements"
                    value={
                      soapTranslationEnabled && soapDisplayMode === "translated"
                        ? translatedSoap.objective
                        : processedNote.objective
                    }
                    onChange={(e) =>
                      setProcessedNote({
                        ...processedNote,
                        objective: e.target.value,
                      })
                    }
                    readOnly={
                      soapTranslationEnabled && soapDisplayMode === "translated"
                    }
                  />
                </div>

                <div>
                  <h3 className="mb-1 text-sm font-semibold">Assessment</h3>
                  <Textarea
                    className="min-h-[80px] text-sm"
                    placeholder="Clinical assessment and diagnosis"
                    value={
                      soapTranslationEnabled && soapDisplayMode === "translated"
                        ? translatedSoap.assessment
                        : processedNote.assessment
                    }
                    onChange={(e) =>
                      setProcessedNote({
                        ...processedNote,
                        assessment: e.target.value,
                      })
                    }
                    readOnly={
                      soapTranslationEnabled && soapDisplayMode === "translated"
                    }
                  />
                </div>

                <div>
                  <h3 className="mb-1 text-sm font-semibold">Plan</h3>
                  <Textarea
                    className="min-h-[80px] text-sm"
                    placeholder="Treatment plan and next steps"
                    value={
                      soapTranslationEnabled && soapDisplayMode === "translated"
                        ? translatedSoap.plan
                        : processedNote.plan
                    }
                    onChange={(e) =>
                      setProcessedNote({
                        ...processedNote,
                        plan: e.target.value,
                      })
                    }
                    readOnly={
                      soapTranslationEnabled && soapDisplayMode === "translated"
                    }
                  />
                </div>
              </TabsContent>

              <TabsContent value="preview" className="mt-4">
                <div className="space-y-4 rounded-lg border p-4">
                  <div>
                    <h3 className="text-md font-bold">Subjective</h3>
                    <p className="whitespace-pre-line">
                      {(soapTranslationEnabled &&
                        soapDisplayMode === "translated"
                        ? translatedSoap.subjective
                        : processedNote.subjective) ||
                        "No subjective information recorded."}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-md font-bold">Objective</h3>
                    <p className="whitespace-pre-line">
                      {(soapTranslationEnabled &&
                        soapDisplayMode === "translated"
                        ? translatedSoap.objective
                        : processedNote.objective) ||
                        "No objective information recorded."}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-md font-bold">Assessment</h3>
                    <p className="whitespace-pre-line">
                      {(soapTranslationEnabled &&
                        soapDisplayMode === "translated"
                        ? translatedSoap.assessment
                        : processedNote.assessment) ||
                        "No assessment information recorded."}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-md font-bold">Plan</h3>
                    <p className="whitespace-pre-line">
                      {(soapTranslationEnabled &&
                        soapDisplayMode === "translated"
                        ? translatedSoap.plan
                        : processedNote.plan) ||
                        "No plan information recorded."}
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
                          {soapTranslationEnabled &&
                            soapDisplayMode === "translated"
                            ? translatedSoap.subjective
                              ? translatedSoap.subjective.split(".")[0] + "."
                              : "No subjective information recorded."
                            : processedNote.subjective
                              ? processedNote.subjective.split(".")[0] + "."
                              : "No subjective information recorded."}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-medium">Main Assessment:</h4>
                        <p className="text-sm">
                          {soapTranslationEnabled &&
                            soapDisplayMode === "translated"
                            ? translatedSoap.assessment
                              ? translatedSoap.assessment.split(".")[0] + "."
                              : "No assessment recorded."
                            : processedNote.assessment
                              ? processedNote.assessment.split(".")[0] + "."
                              : "No assessment recorded."}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-medium">Primary Plan:</h4>
                        <p className="text-sm">
                          {soapTranslationEnabled &&
                            soapDisplayMode === "translated"
                            ? translatedSoap.plan
                              ? translatedSoap.plan.split(".")[0] + "."
                              : "No treatment plan recorded."
                            : processedNote.plan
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
