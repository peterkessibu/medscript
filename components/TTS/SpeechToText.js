"use client";
import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import LanguageSelector from "./LanguageSelector";
import { Mic, StopCircle, FileText } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SpeechToTextPage() {
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [translation, setTranslation] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("en-US");
  const [targetLanguage, setTargetLanguage] = useState("es-ES");
  const [translationEnabled, setTranslationEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState("transcription");
  const recognitionRef = useRef(null);

  const languages = [
    { code: "en-US", name: "English" },
    { code: "es-ES", name: "Spanish" },
    { code: "fr-FR", name: "French" },
    { code: "de-DE", name: "German" },
  ];

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = sourceLanguage;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let interimTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          const finalTranscript = transcript;
          setTranscription((prev) => prev + finalTranscript + " ");
          if (translationEnabled) {
            translateText(finalTranscript, targetLanguage).then(
              (translated) => {
                setTranslation((prev) => prev + translated + " ");
              },
            );
          }
        } else {
          interimTranscript += transcript;
        }
      }
      setTranscription((prev) => prev + interimTranscript);
    };

    recognition.onerror = (event) => {
      console.error("Recognition error:", event.error);
    };

    recognition.onend = () => {
      setIsRecognizing(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [sourceLanguage, targetLanguage, translationEnabled]);

  const toggleRecognition = () => {
    if (isRecognizing) {
      recognitionRef.current.stop();
    } else {
      setTranscription("");
      setTranslation("");
      recognitionRef.current.start();
      setIsRecognizing(true);
      // Ensure we're on the transcription tab when recording starts
      setActiveTab("transcription");
    }
  };

  const translateText = async (text, targetLang) => {
    try {
      const response = await axios.post("/api/translate", {
        text,
        targetLanguage: targetLang,
      });
      return response.data.translatedText;
    } catch (error) {
      console.error("Translation error:", error);
      return "[Translation error]";
    }
  };

  useEffect(() => {
    if (translationEnabled && transcription && targetLanguage) {
      translateText(transcription, targetLanguage).then((translated) => {
        setTranslation(translated);
      });
    }
  }, [transcription, targetLanguage, translationEnabled]);

  const clearTranscription = () => {
    setTranscription("");
    setTranslation("");
  };

  return (
    <div className="container mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>Speech-to-Text & Translation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col gap-4">
            <LanguageSelector
              sourceLanguage={sourceLanguage}
              setSourceLanguage={setSourceLanguage}
              targetLanguage={targetLanguage}
              setTargetLanguage={setTargetLanguage}
              languages={languages}
            />

            <div className="flex items-center space-x-2">
              <Switch
                id="translation-toggle"
                checked={translationEnabled}
                onCheckedChange={setTranslationEnabled}
              />
              <Label htmlFor="translation-toggle">
                Translation {translationEnabled ? "Enabled" : "Disabled"}
              </Label>
            </div>
          </div>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="transcription">Transcription</TabsTrigger>
              <TabsTrigger value="translation" disabled={!translationEnabled}>
                Translation
              </TabsTrigger>
            </TabsList>

            <TabsContent value="transcription" className="space-y-4">
              <div className="my-6 flex justify-center">
                <div className="relative flex h-44 w-44 items-center justify-center">
                  <Button
                    onClick={toggleRecognition}
                    className={`absolute inset-0 m-auto flex h-25 w-25 items-center justify-center rounded-full shadow-lg ${
                      isRecognizing
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-blue-500 hover:bg-blue-600"
                    }`}
                  >
                    {isRecognizing ? (
                      <StopCircle className="size-8" />
                    ) : (
                      <Mic className="size-8" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="bg-muted/30 min-h-[200px] rounded-md border p-4">
                <h3 className="mb-2 text-lg font-medium">
                  Source Text (
                  {languages.find((l) => l.code === sourceLanguage)?.name})
                </h3>
                <div className="whitespace-pre-wrap">
                  {transcription || "Your transcription will appear here..."}
                </div>
              </div>

              <div className="mt-4 flex justify-between">
                {transcription && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={clearTranscription}
                  >
                    Clear chat
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={() => {
                    localStorage.setItem("soapNoteText", transcription);
                    if (
                      window.parent &&
                      typeof window.parent.setActiveTab === "function"
                    ) {
                      window.parent.setActiveTab("notes");
                    } else {
                      document.querySelector('[data-value="notes"]')?.click();
                    }
                  }}
                  disabled={!transcription}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Export Source Text to Notes
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="translation" className="space-y-4">
              <div className="bg-muted/30 min-h-[200px] rounded-md border p-4">
                <h3 className="mb-2 text-lg font-medium">
                  Translation (
                  {languages.find((l) => l.code === targetLanguage)?.name})
                </h3>
                <div className="whitespace-pre-wrap">
                  {translationEnabled
                    ? translation || "Translation will appear here..."
                    : "Translation is disabled. Enable it using the switch above."}
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <Button
                  variant="outline"
                  onClick={() => {
                    localStorage.setItem("soapNoteText", translation);
                    if (
                      window.parent &&
                      typeof window.parent.setActiveTab === "function"
                    ) {
                      window.parent.setActiveTab("notes");
                    } else {
                      document.querySelector('[data-value="notes"]')?.click();
                    }
                  }}
                  disabled={!translation || !translationEnabled}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Export Translation to Notes
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
