"use client";
import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import LanguageSelector from "./LanguageSelector";
import TranscriptionDisplay from "./TranscriptionDisplay";
import AudioVisualizer from "./AudioVisualiser";
import { Mic, StopCircle } from "lucide-react";

export default function SpeechToTextPage() {
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [translation, setTranslation] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("en-US");
  const [targetLanguage, setTargetLanguage] = useState("es-ES");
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
          translateText(finalTranscript, targetLanguage).then((translated) => {
            setTranslation((prev) => prev + translated + " ");
          });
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
  }, [sourceLanguage, targetLanguage]);

  const toggleRecognition = () => {
    if (isRecognizing) {
      recognitionRef.current.stop();
    } else {
      setTranscription("");
      setTranslation("");
      recognitionRef.current.start();
      setIsRecognizing(true);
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

  return (
    <SidebarProvider>
      <div className="bg-background flex min-h-screen w-full">
        <SidebarInset className="w-full">
          <div className="flex flex-col">
            <main className="flex-1">
              <Card>
                <CardHeader>
                  <CardTitle>Speech-to-Text & Translation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <LanguageSelector
                    sourceLanguage={sourceLanguage}
                    setSourceLanguage={setSourceLanguage}
                    targetLanguage={targetLanguage}
                    setTargetLanguage={setTargetLanguage}
                    languages={languages}
                  />
                  <div className="my-6 flex justify-center">
                    <div className="relative flex h-44 w-44 items-center justify-center">
                      <AudioVisualizer isRecognizing={isRecognizing} />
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

                  <TranscriptionDisplay
                    transcription={transcription}
                    translation={translation}
                  />
                </CardContent>
              </Card>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
