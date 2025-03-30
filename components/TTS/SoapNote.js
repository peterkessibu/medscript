"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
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
import PdfExporter from "./PdfExporter";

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
  const [translationEnabled, setTranslationEnabled] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState("es-ES");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [displayMode, setDisplayMode] = useState("original");
  const [soapTranslationEnabled, setSoapTranslationEnabled] = useState(false);
  const [soapTargetLanguage, setSoapTargetLanguage] = useState("en-US");
  const [translatedSoap, setTranslatedSoap] = useState({
    subjective: "",
    objective: "",
    assessment: "",
    plan: "",
  });
  const [isSoapTranslating, setIsSoapTranslating] = useState(false);
  const [soapDisplayMode, setSoapDisplayMode] = useState("original");

  //Pdf export function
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

  const languages = [
    { code: "en-US", name: "English" },
    { code: "es-ES", name: "Spanish" },
    { code: "fr-FR", name: "French" },
    { code: "de-DE", name: "German" },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  const generateDialogFromText = (text) => {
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
        const dialogHistory = generateDialogFromText(transcriptionText);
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
          throw new Error("Invalid API response format");
        }
      } catch (error) {
        setProcessingError(error.message || "An error occurred while processing");
      } finally {
        setIsProcessing(false);
        setShouldProcess(false);
      }
    };

    processData();
  }, [shouldProcess, transcriptionText]);

  const translateText = useCallback(async (text, targetLang) => {
    if (!text || !text.trim()) return "";
    try {
      setIsTranslating(true);
      const response = await axios.post("/api/translate", {
        text,
        targetLanguage: targetLang,
      });
      setIsTranslating(false);
      return response.data.translatedText;
    } catch (error) {
      toast.error("Translation failed");
      setIsTranslating(false);
      return "";
    }
  }, []);

  const translateSoapSections = useCallback(async () => {
    if (!soapTranslationEnabled || !soapTargetLanguage) return;
    setIsSoapTranslating(true);
    try {
      const translations = await Promise.all([
        translateText(processedNote.subjective, soapTargetLanguage),
        translateText(processedNote.objective, soapTargetLanguage),
        translateText(processedNote.assessment, soapTargetLanguage),
        translateText(processedNote.plan, soapTargetLanguage),
      ]);
      setTranslatedSoap({
        subjective: translations[0],
        objective: translations[1],
        assessment: translations[2],
        plan: translations[3],
      });
      setSoapDisplayMode("translated");
    } finally {
      setIsSoapTranslating(false);
    }
  }, [processedNote, soapTranslationEnabled, soapTargetLanguage, translateText]);

  useEffect(() => {
    if (translationEnabled && transcriptionText && targetLanguage) {
      translateText(transcriptionText, targetLanguage).then((translated) => {
        if (translated) {
          setTranslatedText(translated);
          if (displayMode === "original") setDisplayMode("translated");
        }
      });
    } else {
      setDisplayMode("original");
    }
  }, [translationEnabled, targetLanguage, transcriptionText, translateText]);

  useEffect(() => {
    if (soapTranslationEnabled && soapTargetLanguage && processedNote.subjective) {
      translateSoapSections();
    }
  }, [processedNote, soapTranslationEnabled, soapTargetLanguage, translateSoapSections]);

  const handleProcessClick = () => {
    setShouldProcess(true);
    setProcessedNote({ subjective: "", objective: "", assessment: "", plan: "" });
    toast.success("Processing your transcription...");
  };

  const handleCopyToClipboard = () => {
    const formattedNote = `SOAP NOTE\n\nSUBJECTIVE:\n${processedNote.subjective}\n\nOBJECTIVE:\n${processedNote.objective}\n\nASSESSMENT:\n${processedNote.assessment}\n\nPLAN:\n${processedNote.plan}`;
    navigator.clipboard.writeText(formattedNote);
    toast.success("SOAP note copied to clipboard");
  };

  const resetForm = () => {
    setTranscriptionText("");
    setProcessedNote({ subjective: "", objective: "", assessment: "", plan: "" });
    setProcessingError("");
    toast.success("Form reset successfully");
  };

  return (
    <div className="relative bg-gray-50 dark:bg-gray-900 py-12">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 z-0" />

      {/* Animated circles */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 2 }}
          className="absolute top-20 right-32 w-64 h-64 bg-blue-400 dark:bg-blue-600 rounded-full filter blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-20 left-32 w-80 h-80 bg-purple-400 dark:bg-purple-600 rounded-full filter blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <Toaster position="bottom-right" richColors />
        
        <motion.header variants={itemVariants} className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Clinical Notes
          </h1>
        </motion.header>

        <motion.div variants={itemVariants} className="grid gap-6 md:grid-cols-2">
          {/* Input Section */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-gray-900 dark:text-white">
                <span className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  Source Transcription
                </span>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  Input
                </Badge>
              </CardTitle>
            </CardHeader>

            <div className="px-6 pb-2">
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="translation-toggle"
                      checked={translationEnabled}
                      onCheckedChange={(checked) => {
                        setTranslationEnabled(checked);
                        if (!checked) setDisplayMode("original");
                      }}
                    />
                    <Label
                      htmlFor="translation-toggle"
                      className="flex items-center text-sm text-gray-600 dark:text-gray-300"
                    >
                      <Languages className="size-4 mr-2 text-blue-600 dark:text-blue-400" />
                      Translation
                    </Label>
                  </div>

                  {translationEnabled && (
                    <div className="flex items-center gap-2">
                      <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                        <SelectTrigger className="h-8 w-[110px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white">
                          <SelectValue placeholder="Language" />
                        </SelectTrigger>
                        <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                          {languages.map((lang) => (
                            <SelectItem key={lang.code} value={lang.code} className="text-gray-900 dark:text-white">
                              {lang.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <div className="flex overflow-hidden rounded-md border border-gray-200 dark:border-gray-700">
                        <button
                          onClick={() => setDisplayMode("original")}
                          className={`px-2.5 py-1 text-xs ${
                            displayMode === "original"
                              ? "bg-blue-600 text-white"
                              : "text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900"
                          }`}
                        >
                          Original
                        </button>
                        <button
                          onClick={() => setDisplayMode("translated")}
                          disabled={isTranslating || !translatedText}
                          className={`px-2.5 py-1 text-xs ${
                            displayMode === "translated"
                              ? "bg-blue-600 text-white"
                              : "text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900"
                          } ${isTranslating || !translatedText ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          {isTranslating && <Loader2 className="mr-1 h-3 w-3 animate-spin" />}
                          Translated
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            <CardContent>
              <Textarea
                className="min-h-[400px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-mono text-sm"
                placeholder="Paste or type transcription here..."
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
                className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900"
              >
                <RefreshCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
              <Button
                onClick={handleProcessClick}
                disabled={isProcessing || !transcriptionText.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white"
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
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-gray-900 dark:text-white">
                <span>SOAP Note</span>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  Output
                </Badge>
              </CardTitle>
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 mt-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="soap-translation-toggle"
                      checked={soapTranslationEnabled}
                      onCheckedChange={(checked) => {
                        setSoapTranslationEnabled(checked);
                        if (!checked) setSoapDisplayMode("original");
                      }}
                    />
                    <Label
                      htmlFor="soap-translation-toggle"
                      className="flex items-center text-sm text-gray-600 dark:text-gray-300"
                    >
                      <Languages className="size-4 mr-2 text-blue-600 dark:text-blue-400" />
                      Translate SOAP Note
                    </Label>
                  </div>

                  {soapTranslationEnabled && (
                    <div className="flex items-center gap-2">
                      <Select value={soapTargetLanguage} onValueChange={setSoapTargetLanguage}>
                        <SelectTrigger className="h-8 w-[110px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white">
                          <SelectValue placeholder="Language" />
                        </SelectTrigger>
                        <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                          {languages.map((lang) => (
                            <SelectItem key={lang.code} value={lang.code} className="text-gray-900 dark:text-white">
                              {lang.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <div className="flex overflow-hidden rounded-md border border-gray-200 dark:border-gray-700">
                        <button
                          onClick={() => setSoapDisplayMode("original")}
                          className={`px-2.5 py-1 text-xs ${
                            soapDisplayMode === "original"
                              ? "bg-blue-600 text-white"
                              : "text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900"
                          }`}
                        >
                          Original
                        </button>
                        <button
                          onClick={() => setSoapDisplayMode("translated")}
                          disabled={isSoapTranslating || !translatedSoap.subjective}
                          className={`px-2.5 py-1 text-xs ${
                            soapDisplayMode === "translated"
                              ? "bg-blue-600 text-white"
                              : "text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900"
                          } ${isSoapTranslating || !translatedSoap.subjective ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          {isSoapTranslating && <Loader2 className="mr-1 h-3 w-3 animate-spin" />}
                          Translated
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </CardHeader>

            <CardContent>
              {processingError && (
                <motion.div
                  variants={itemVariants}
                  className="mb-4 rounded-xl border border-red-200 bg-red-50 dark:bg-red-900/20 p-4 text-red-600 dark:text-red-400"
                >
                  {processingError}
                </motion.div>
              )}

              <Tabs defaultValue="edit" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-1 mb-4">
                  <TabsTrigger
                    value="preview"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg"
                  >
                    Preview
                  </TabsTrigger>
                  <TabsTrigger
                    value="edit"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg"
                  >
                    Edit Sections
                  </TabsTrigger>
                  <TabsTrigger
                    value="summary"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg"
                  >
                    Summary
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="edit" className="mt-4 space-y-4">
                  {["subjective", "objective", "assessment", "plan"].map((section) => (
                    <motion.div key={section} variants={itemVariants}>
                      <h3 className="mb-1 text-sm font-semibold text-gray-900 dark:text-white capitalize">
                        {section}
                      </h3>
                      <Textarea
                        className="min-h-[80px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm"
                        placeholder={`Enter ${section} information...`}
                        value={
                          soapTranslationEnabled && soapDisplayMode === "translated"
                            ? translatedSoap[section]
                            : processedNote[section]
                        }
                        onChange={(e) =>
                          setProcessedNote({
                            ...processedNote,
                            [section]: e.target.value,
                          })
                        }
                        readOnly={soapTranslationEnabled && soapDisplayMode === "translated"}
                      />
                    </motion.div>
                  ))}
                </TabsContent>

                <TabsContent value="preview" className="mt-4">
                  <motion.div
                    variants={itemVariants}
                    className="space-y-4 rounded-xl border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800"
                  >
                    {["subjective", "objective", "assessment", "plan"].map((section) => (
                      <div key={section}>
                        <h3 className="text-md font-bold text-gray-900 dark:text-white capitalize">
                          {section}
                        </h3>
                        <p className="whitespace-pre-line text-gray-600 dark:text-gray-300">
                          {(soapTranslationEnabled && soapDisplayMode === "translated"
                            ? translatedSoap[section]
                            : processedNote[section]) || `No ${section} information recorded.`}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                </TabsContent>

                <TabsContent value="summary" className="mt-4">
                  <motion.div
                    variants={itemVariants}
                    className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800"
                  >
                    <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                      Clinical Summary
                    </h3>
                    {!processedNote.subjective && !processedNote.objective && !processedNote.assessment && !processedNote.plan ? (
                      <p className="text-gray-600 dark:text-gray-400 italic">
                        Generate a note first to see a summary.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {["Findings|subjective", "Assessment|assessment", "Plan|plan"].map(([label, key]) => (
                          <div key={key}>
                            <h4 className="font-medium text-gray-900 dark:text-white">
                              Key {label}:
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              {soapTranslationEnabled && soapDisplayMode === "translated"
                                ? translatedSoap[key]
                                  ? translatedSoap[key].split(".")[0] + "."
                                  : `No ${key} recorded.`
                                : processedNote[key]
                                  ? processedNote[key].split(".")[0] + "."
                                  : `No ${key} recorded.`}
                            </p>
                          </div>
                        ))}
                      </div>

                    )}
                  </motion.div>
                </TabsContent>
              </Tabs>
            </CardContent>

            <CardFooter className="flex justify-end space-x-2">
              <Button
                variant="outline"
                onClick={handleCopyToClipboard}
                disabled={!processedNote.subjective && !processedNote.objective && !processedNote.assessment && !processedNote.plan}
                className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900"
              >
                <ClipboardCopy className="mr-2 h-4 w-4" />
                Copy to Clipboard
              </Button>
              <Button
                disabled={!processedNote.subjective && !processedNote.objective && !processedNote.assessment && !processedNote.plan}
                onClick={() => toast.success("Note saved successfully")}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Save className="mr-2 h-4 w-4" />
                Save Note
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </motion.div>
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
              onClick={exportToPdf}
            >
              <Save className="mr-2 h-4 w-4" />
              Save Note as pdf
            </Button>
          </CardFooter>
        </Card>
      </div>
>>>>>>> master
    </div>
  );
}