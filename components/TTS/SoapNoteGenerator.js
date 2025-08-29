// components/TTS/SoapNoteGenerator.js
"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Toaster, toast } from "sonner";
import PdfExporter from "./PdfExporter";
import TranscriptionInputCard from "./TranscriptionInputCard";
import SoapNoteOutputCard from "./SoapNoteOutputCard";

// Helper function (can be moved to a utils file if preferred)
const generateDialogFromText = (text) => {
  const lines = text.split(/\n|\.|\?/).filter((line) => line.trim().length > 0);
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

export default function SoapNoteGenerator() {
  // --- State Declarations ---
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

  // Transcription Translation states
  const [translationEnabled, setTranslationEnabled] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState(""); // Default or empty
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [displayMode, setDisplayMode] = useState("original"); // 'original' or 'translated'

  // SOAP Note Translation states
  const [soapTranslationEnabled, setSoapTranslationEnabled] = useState(false);
  const [soapTargetLanguage, setSoapTargetLanguage] = useState(""); // Default or empty
  const [translatedSoap, setTranslatedSoap] = useState({
    subjective: "",
    objective: "",
    assessment: "",
    plan: "",
  });
  const [isSoapTranslating, setIsSoapTranslating] = useState(false);
  const [soapDisplayMode, setSoapDisplayMode] = useState("original"); // 'original' or 'translated'

  // Summary states
  const [noteSummary, setNoteSummary] = useState({
    keyFindings: "",
    mainAssessment: "",
    primaryPlan: "",
  });
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

  // --- Constants ---
  const languages = [
    { code: "en-US", name: "English" },
    { code: "es-ES", name: "Spanish" },
    { code: "fr-FR", name: "French" },
    { code: "de-DE", name: "German" },
    // Add more languages as needed
  ];

  // --- PDF Exporter Hook ---
  const { exportToPdf } = PdfExporter({
    soapNote: processedNote,
    translatedSoap,
    inTranslatedMode:
      soapTranslationEnabled && soapDisplayMode === "translated",
    isDisabled:
      !processedNote.subjective &&
      !processedNote.objective &&
      !processedNote.assessment &&
      !processedNote.plan,
  });

  // --- Effects ---

  // Load from localStorage on mount
  useEffect(() => {
    const importedText = localStorage.getItem("soapNoteText");
    if (importedText) {
      setTranscriptionText(importedText);
      localStorage.removeItem("soapNoteText"); // Clear after loading
      toast("Transcription text loaded", {
        description: "Loaded previous transcription from storage.",
      });
    }
  }, []);

  // Process Transcription -> SOAP
  useEffect(() => {
    if (!shouldProcess) return;

    const processData = async () => {
      if (!transcriptionText.trim()) {
        setProcessingError("Please enter transcription text to process.");
        setShouldProcess(false);
        setIsProcessing(false);
        return;
      }

      setIsProcessing(true);
      setProcessingError("");
      setProcessedNote({
        subjective: "",
        objective: "",
        assessment: "",
        plan: "",
      }); // Clear previous note
      setNoteSummary({ keyFindings: "", mainAssessment: "", primaryPlan: "" }); // Clear previous summary
      setTranslatedSoap({
        subjective: "",
        objective: "",
        assessment: "",
        plan: "",
      }); // Clear previous SOAP translation
      setSoapTranslationEnabled(false); // Disable SOAP translation on new process
      setSoapDisplayMode("original");

      try {
        const dialogHistory = generateDialogFromText(transcriptionText);
        console.log(
          "Sending request with dialog history:",
          dialogHistory.length,
          "entries",
        );

        const response = await axios.post("/api/soap", {
          dialogHistory,
          noteFormat: "soap",
          currentStructure: {
            subjective: "",
            objective: "",
            assessment: "",
            plan: "",
          }, // Start fresh
          processingMode: "complete",
        });

        console.log("Received response:", response.status);
        if (response.data && response.data.enhancedStructure) {
          setProcessedNote(response.data.enhancedStructure);
          toast.success("SOAP Note generated successfully!");
        } else {
          throw new Error("Invalid API response format");
        }
      } catch (error) {
        console.error("API request failed:", error);
        const message =
          error.response?.data?.error ||
          error.message ||
          "Failed to process the transcription";
        setProcessingError(message);
        toast.error("Processing Failed", { description: message });
      } finally {
        setIsProcessing(false);
        setShouldProcess(false); // Reset the trigger
      }
    };

    processData();
  }, [shouldProcess, transcriptionText]); // Dependency array includes transcriptionText

  // --- Translation Logic ---
  const translateText = useCallback(async (text, targetLang, setLoading) => {
    if (!text || !text.trim() || !targetLang) return null; // Return null on failure/empty input
    setLoading(true);
    try {
      const response = await axios.post("/api/translate", {
        text,
        targetLanguage: targetLang,
      });
      if (response.data.translatedText) {
        toast.success("Translation successful!");
        return response.data.translatedText;
      } else {
        throw new Error("Invalid translation response"); // Handle unexpected response
      }
    } catch (error) {
      console.error("Translation error:", error);
      toast.error("Translation failed", {
        description:
          error.response?.data?.error ||
          error.message ||
          "Please try again later.",
      });
      return null; // Return null on error
    } finally {
      setLoading(false);
    }
  }, []); // Empty dependency array as it doesn't depend on component state directly

  // Effect for Transcription Translation
  useEffect(() => {
    if (!translationEnabled || !targetLanguage || !transcriptionText.trim()) {
      if (!transcriptionText.trim()) setTranslatedText(""); // Clear translation if input is empty
      return;
    }

    const debounceTranslate = setTimeout(() => {
      translateText(transcriptionText, targetLanguage, setIsTranslating).then(
        (translated) => {
          if (translated !== null) {
            // Check if translation didn't fail
            setTranslatedText(translated);
            // Optional: Auto-switch view after successful translation
            // if (displayMode === 'original') {
            //   setDisplayMode('translated');
            // }
          }
        },
      );
    }, 800); // Debounce translation requests

    return () => clearTimeout(debounceTranslate);
  }, [transcriptionText, translationEnabled, targetLanguage, translateText]);

  // Effect for SOAP Note Translation
  useEffect(() => {
    if (!soapTranslationEnabled || !soapTargetLanguage) return;

    const hasOriginalContent =
      processedNote.subjective ||
      processedNote.objective ||
      processedNote.assessment ||
      processedNote.plan;

    if (!hasOriginalContent) return; // Don't translate if there's nothing to translate

    const translateAllSoapSections = async () => {
      setIsSoapTranslating(true);
      try {
        const [subj, obj, assess, plan] = await Promise.all([
          translateText(processedNote.subjective, soapTargetLanguage, () => { }), // Pass dummy setLoading
          translateText(processedNote.objective, soapTargetLanguage, () => { }),
          translateText(processedNote.assessment, soapTargetLanguage, () => { }),
          translateText(processedNote.plan, soapTargetLanguage, () => { }),
        ]);
        setTranslatedSoap({
          subjective: subj || "", // Ensure empty string if translation failed
          objective: obj || "",
          assessment: assess || "",
          plan: plan || "",
        });
        // Automatically switch to translated view after successful translation
        setSoapDisplayMode("translated");
        toast.success("SOAP Note translated successfully!");
      } catch (error) {
        // Error handled within translateText, but maybe add a general one here
        console.error("Error translating SOAP sections:", error);
        toast.error("Failed to translate SOAP note sections.");
      } finally {
        setIsSoapTranslating(false);
      }
    };

    translateAllSoapSections();
  }, [
    processedNote,
    soapTranslationEnabled,
    soapTargetLanguage,
    translateText,
  ]);

  const handleProcessClick = () => {
    setShouldProcess(true);
    toast("Processing transcription...", {
      description: "Structuring into SOAP format.",
    });
  };

  const fetchSummary = async () => {
    if (
      !transcriptionText &&
      !processedNote.subjective &&
      !processedNote.objective &&
      !processedNote.assessment &&
      !processedNote.plan
    ) {
      toast.warning("No content available", {
        description: "Please process a transcription first.",
      });
      return;
    }

    setIsLoadingSummary(true);
    setNoteSummary({ keyFindings: "", mainAssessment: "", primaryPlan: "" });
    try {
      // Use processedNote if available, otherwise fallback to transcriptionText
      const contentToSummarize = processedNote.subjective
        ? `Subjective: ${processedNote.subjective}\nObjective: ${processedNote.objective}\nAssessment: ${processedNote.assessment}\nPlan: ${processedNote.plan}`
        : transcriptionText;

      if (!contentToSummarize.trim()) {
        toast.warning("No content to summarize.");
        setIsLoadingSummary(false);
        return;
      }

      const summaryResponse = await axios.post("/api/summary", {
        transcriptionText: contentToSummarize,
      });
      if (summaryResponse.data) {
        setNoteSummary(summaryResponse.data);
        toast.success("Summary generated successfully");
      } else {
        throw new Error("Invalid summary response");
      }
    } catch (error) {
      console.error("Failed to generate summary:", error);
      toast.error("Summary generation failed", {
        description: error.message || "Please try again later.",
      });
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const handleCopyToClipboard = () => {
    const noteToCopy =
      soapTranslationEnabled && soapDisplayMode === "translated"
        ? translatedSoap
        : processedNote;
    const formattedNote = `SOAP NOTE\n\nSUBJECTIVE:\n${noteToCopy.subjective}\n\nOBJECTIVE:\n${noteToCopy.objective}\n\nASSESSMENT:\n${noteToCopy.assessment}\n\nPLAN:\n${noteToCopy.plan}`;
    navigator.clipboard
      .writeText(formattedNote)
      .then(() => {
        toast.success("SOAP note copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy:", err);
        toast.error("Failed to copy to clipboard.");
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
    setTranslatedText("");
    setTranslatedSoap({
      subjective: "",
      objective: "",
      assessment: "",
      plan: "",
    });
    setNoteSummary({ keyFindings: "", mainAssessment: "", primaryPlan: "" });
    setTranslationEnabled(false);
    setSoapTranslationEnabled(false);
    setDisplayMode("original");
    setSoapDisplayMode("original");
    setTargetLanguage("");
    setSoapTargetLanguage("");
    toast.success("Form reset successfully.");
  };

  return (
    <div className="mx-auto max-w-7xl items-center justify-center px-4 py-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold">Clinical Notes Generator</h1>
      </header>
      <Toaster position="bottom-right" richColors />
      <div className="grid w-full justify-center gap-6 md:grid-cols-2">
        <TranscriptionInputCard
          transcriptionText={transcriptionText}
          setTranscriptionText={setTranscriptionText}
          translatedText={translatedText}
          translationEnabled={translationEnabled}
          setTranslationEnabled={setTranslationEnabled}
          targetLanguage={targetLanguage}
          setTargetLanguage={setTargetLanguage}
          displayMode={displayMode}
          setDisplayMode={setDisplayMode}
          isTranslating={isTranslating}
          isProcessing={isProcessing}
          resetForm={resetForm}
          handleProcessClick={handleProcessClick}
          languages={languages}
        />
        <SoapNoteOutputCard
          processedNote={processedNote}
          setProcessedNote={setProcessedNote}
          processingError={processingError}
          noteSummary={noteSummary}
          isLoadingSummary={isLoadingSummary}
          fetchSummary={fetchSummary}
          soapTranslationEnabled={soapTranslationEnabled}
          setSoapTranslationEnabled={setSoapTranslationEnabled}
          soapTargetLanguage={soapTargetLanguage}
          setSoapTargetLanguage={setSoapTargetLanguage}
          translatedSoap={translatedSoap}
          isSoapTranslating={isSoapTranslating}
          soapDisplayMode={soapDisplayMode}
          setSoapDisplayMode={setSoapDisplayMode}
          handleCopyToClipboard={handleCopyToClipboard}
          exportToPdf={exportToPdf}
          languages={languages}
        />
      </div>
    </div>
  );
}
