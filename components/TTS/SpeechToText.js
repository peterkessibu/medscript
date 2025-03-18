"use client";
import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    SidebarTrigger,
    SidebarProvider,
    SidebarInset
} from "@/components/ui/sidebar";
import LanguageSelector from "./LanguageSelector";
import TranscriptionDisplay from "./TranscriptionDisplay";
import { TTSSidebar } from "./TTSSidebar";

export default function SpeechToTextPage() {
    const [isRecognizing, setIsRecognizing] = useState(false);
    const [transcription, setTranscription] = useState("");
    const [translation, setTranslation] = useState("");
    const [sourceLanguage, setSourceLanguage] = useState("en-US");
    const [targetLanguage, setTargetLanguage] = useState("Spanish");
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
            <div className="flex min-h-screen w-full bg-background">
                <TTSSidebar />
                <SidebarInset className="w-full">
                    <div className="flex flex-col">
                        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-6">
                            <SidebarTrigger />
                            <div className="flex flex-1 items-center">
                                <h1 className="text-2xl font-bold">Medical Transcription</h1>
                            </div>
                        </header>

                        <main className="flex-1 p-6">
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
                                    <Button
                                        onClick={toggleRecognition}
                                        className={isRecognizing ? "bg-red-500 hover:bg-red-600" : ""}
                                    >
                                        {isRecognizing ? "Stop Recognition" : "Start Recognition"}
                                    </Button>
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