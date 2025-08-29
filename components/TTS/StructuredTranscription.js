"use client";

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
// import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  User,
  Stethoscope,
  Clock,
  Loader2,
  Eye,
  EyeOff,
  FileText,
} from "lucide-react";

export default function StructuredTranscription({
  dialogHistory,
  processedNote,
  isVisible = true,
}) {
  const [isPlayingDialog, setIsPlayingDialog] = useState(false);
  const [isPlayingSOAP, setIsPlayingSOAP] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [currentAudioType, setCurrentAudioType] = useState(null);
  const [showFullTranscript, setShowFullTranscript] = useState(false);

  const dialogAudioRef = useRef(null);
  const soapAudioRef = useRef(null);

  if (!isVisible) return null;

  // Generate structured dialog from transcription
  const generateStructuredDialog = (rawTranscript) => {
    if (!rawTranscript) return [];

    const sentences = rawTranscript
      .split(/[.!?]+/)
      .filter((s) => s.trim().length > 0);

    return sentences
      .map((sentence, index) => {
        const text = sentence.trim();
        if (!text) return null;

        // Improved speaker detection - removed problematic question-based logic
        const containsPatientIndicators =
          /\b(I feel|I have|I am|I've been|I was|I get|I experienced|my pain|my symptoms|feel|pain|hurt|symptom|started|ago|since|have been|me|i|yesterday|today|last week|months|years)\b/i.test(
            text,
          );

        const containsDoctorIndicators =
          /\b(examine|prescribe|recommend|suggest|diagnosis|treatment|check|test|let me|we need to|I think|based on|please|try|take|follow up|what are your symptoms|tell me about|when did|how long)\b/i.test(
            text,
          );

        const containsMedicalTerms =
          /\b(blood pressure|heart rate|temperature|medication|symptoms|diagnosis|treatment|prescription|examination|clinical|medical|health)\b/i.test(
            text,
          );

        let speaker = "patient"; // default

        // Doctor indicators - prioritize medical context
        if (containsDoctorIndicators || (containsMedicalTerms && text.length < 100)) {
          speaker = "doctor";
        }
        // Patient indicators - strong patient language patterns
        else if (containsPatientIndicators) {
          speaker = "patient";
        }
        // Medical context - if discussing medical topics without patient indicators, likely doctor
        else if (containsMedicalTerms) {
          speaker = "doctor";
        }

        return {
          id: index,
          speaker,
          text: text,
          timestamp: new Date(Date.now() + index * 1000).toLocaleTimeString(),
          confidence: 0.85 + Math.random() * 0.15, // Higher base confidence
        };
      })
      .filter(Boolean);
  };

  const structuredDialog = (
    dialogHistory ||
    generateStructuredDialog(processedNote?.rawTranscript || "")
  ).map((item, index) => ({
    ...item,
    id: item.id || index, // Ensure each item has a unique ID
  }));

  // Generate TTS audio using Web Speech API
  const generateTTS = async (content, type) => {
    try {
      setIsGeneratingAudio(true);
      setCurrentAudioType(type);

      // Check if Web Speech API is available
      if (!("speechSynthesis" in window)) {
        throw new Error("Web Speech API not supported in this browser");
      }

      const utterance = new SpeechSynthesisUtterance(content);

      // Configure voice settings for better quality
      utterance.rate = 0.9; // Slightly slower for clarity
      utterance.pitch = 1.0;
      utterance.volume = 0.8;

      // Try to find a good voice (prefer English voices)
      const voices = speechSynthesis.getVoices();
      const englishVoice = voices.find(voice =>
        voice.lang.startsWith("en") && voice.name.includes("Female")
      ) || voices.find(voice => voice.lang.startsWith("en"));

      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      // Set up event handlers
      utterance.onstart = () => {
        if (type === "dialog") {
          setIsPlayingDialog(true);
        } else {
          setIsPlayingSOAP(true);
        }
      };

      utterance.onend = () => {
        if (type === "dialog") {
          setIsPlayingDialog(false);
        } else {
          setIsPlayingSOAP(false);
        }
      };

      utterance.onerror = (event) => {
        console.error("Speech synthesis error:", event);
        if (type === "dialog") {
          setIsPlayingDialog(false);
        } else {
          setIsPlayingSOAP(false);
        }
      };

      // Speak the content
      speechSynthesis.speak(utterance);

      toast.success("Audio generated successfully!", {
        description: "Playing audio...",
      });
    } catch (error) {
      console.error("TTS generation error:", error);
      toast.error("Failed to generate audio", {
        description: error.message || "Please try again",
      });
    } finally {
      setIsGeneratingAudio(false);
      setCurrentAudioType(null);
    }
  };

  const playDialogAudio = () => {
    if (dialogAudioRef.current) {
      if (isPlayingDialog) {
        dialogAudioRef.current.pause();
      } else {
        dialogAudioRef.current.play();
      }
    } else {
      // Generate dialog audio
      const dialogText = structuredDialog
        .map(
          (item) =>
            `${item.speaker === "doctor" ? "Doctor" : "Patient"}: ${item.text}`,
        )
        .join("\n");
      generateTTS(dialogText, "dialog");
    }
  };

  const playSOAPAudio = () => {
    if (soapAudioRef.current) {
      if (isPlayingSOAP) {
        soapAudioRef.current.pause();
      } else {
        soapAudioRef.current.play();
      }
    } else {
      // Generate SOAP audio
      const soapText = `
        Subjective: ${processedNote.subjective || "No subjective information recorded"}
        
        Objective: ${processedNote.objective || "No objective information recorded"}
        
        Assessment: ${processedNote.assessment || "No assessment information recorded"}
        
        Plan: ${processedNote.plan || "No plan information recorded"}
      `;
      generateTTS(soapText, "soap");
    }
  };

  const getSpeakerIcon = (speaker) => {
    return speaker === "doctor" ? (
      <Stethoscope className="h-4 w-4 text-blue-600" />
    ) : (
      <User className="h-4 w-4 text-green-600" />
    );
  };

  const getSpeakerBadge = (speaker) => {
    return speaker === "doctor" ? (
      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
        Doctor
      </Badge>
    ) : (
      <Badge variant="secondary" className="bg-green-100 text-green-800">
        Patient
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Dialog Transcription Section */}
      {structuredDialog.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="h-5 w-5" />
                Conversation Transcript
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFullTranscript(!showFullTranscript)}
                >
                  {showFullTranscript ? (
                    <>
                      <EyeOff className="mr-2 h-4 w-4" />
                      Hide Full Text
                    </>
                  ) : (
                    <>
                      <Eye className="mr-2 h-4 w-4" />
                      Show Full Text
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={playDialogAudio}
                  disabled={isGeneratingAudio && currentAudioType === "dialog"}
                >
                  {isGeneratingAudio && currentAudioType === "dialog" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : isPlayingDialog ? (
                    <>
                      <Pause className="mr-2 h-4 w-4" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Listen
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="max-h-96 space-y-4 overflow-y-auto">
              {structuredDialog.map((item) => (
                <div
                  key={item.id}
                  className={`flex gap-3 rounded-lg p-3 ${item.speaker === "doctor"
                      ? "border border-blue-200 bg-blue-50"
                      : "border border-green-200 bg-green-50"
                    }`}
                >
                  <div className="mt-1 flex-shrink-0">
                    {getSpeakerIcon(item.speaker)}
                  </div>
                  <div className="flex-1">
                    <div className="mb-1">
                      {getSpeakerBadge(item.speaker)}
                    </div>
                    <p className="text-sm text-gray-800">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Full Transcript Display */}
            {showFullTranscript && processedNote?.rawTranscript && (
              <div className="mt-6 border-t pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="h-4 w-4 text-gray-600" />
                  <h4 className="text-sm font-medium text-gray-700">Complete Transcription</h4>
                </div>
                <div className="max-h-64 overflow-y-auto bg-gray-50 p-4 rounded-lg border">
                  <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
                    {processedNote.rawTranscript}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* SOAP Note Audio Section */}
      {processedNote &&
        (processedNote.subjective ||
          processedNote.objective ||
          processedNote.assessment ||
          processedNote.plan) && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <VolumeX className="h-5 w-5" />
                  SOAP Note Audio
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={playSOAPAudio}
                  disabled={isGeneratingAudio && currentAudioType === "soap"}
                >
                  {isGeneratingAudio && currentAudioType === "soap" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : isPlayingSOAP ? (
                    <>
                      <Pause className="mr-2 h-4 w-4" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Listen to SOAP Note
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-sm text-gray-600">
                  Click &quot;Listen to SOAP Note&quot; to hear the structured
                  clinical notes read aloud with a professional voice.
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="font-medium text-gray-700">Subjective</div>
                    <div className="text-xs text-gray-600">
                      {processedNote.subjective
                        ? `${processedNote.subjective.substring(0, 100)}...`
                        : "No subjective information"}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium text-gray-700">Objective</div>
                    <div className="text-xs text-gray-600">
                      {processedNote.objective
                        ? `${processedNote.objective.substring(0, 100)}...`
                        : "No objective information"}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium text-gray-700">Assessment</div>
                    <div className="text-xs text-gray-600">
                      {processedNote.assessment
                        ? `${processedNote.assessment.substring(0, 100)}...`
                        : "No assessment information"}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium text-gray-700">Plan</div>
                    <div className="text-xs text-gray-600">
                      {processedNote.plan
                        ? `${processedNote.plan.substring(0, 100)}...`
                        : "No plan information"}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

      {/* Hidden audio elements */}
      <audio
        ref={dialogAudioRef}
        onPlay={() => setIsPlayingDialog(true)}
        onPause={() => setIsPlayingDialog(false)}
        onEnded={() => setIsPlayingDialog(false)}
        style={{ display: "none" }}
      />
      <audio
        ref={soapAudioRef}
        onPlay={() => setIsPlayingSOAP(true)}
        onPause={() => setIsPlayingSOAP(false)}
        onEnded={() => setIsPlayingSOAP(false)}
        style={{ display: "none" }}
      />
    </div>
  );
}
