"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Toaster, toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import axios from "axios";
import LanguageSelector from "./LanguageSelector";
import SoapNoteEditor from "./SoapNoteEditor";
import SoapNotePreview from "./SoapNotePreview";
import SoapNoteSummary from "./SoapNoteSummary";
import StructuredTranscription from "./StructuredTranscription";
import PdfExporter from "./PdfExporter";
import {
  Mic,
  FileText,
  Play,
  Download,
  Loader2,
  Pause,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  Save,
  RefreshCcw,
  ArrowRight,
  CheckCircle,
  Square,
} from "lucide-react";

// Workflow states
const STATES = {
  RECORDING: "recording",
  PROCESSING: "processing",
  NOTES: "notes",
};

export default function CombinedRecordingNotes() {
  // Workflow state
  const [currentState, setCurrentState] = useState(STATES.RECORDING);
  const [recordingCollapsed, setRecordingCollapsed] = useState(false);

  // Recording states
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [sourceLanguage, setSourceLanguage] = useState("en-US");

  // Audio states
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [waveformData, setWaveformData] = useState([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Transcription states
  const [fullTranscript, setFullTranscript] = useState("");
  const [recognitionActive, setRecognitionActive] = useState(false);
  const [dialogHistory, setDialogHistory] = useState([]);

  // Notes states
  const [processedNote, setProcessedNote] = useState({
    subjective: "",
    objective: "",
    assessment: "",
    plan: "",
    rawTranscript: "",
  });
  const [processingError, setProcessingError] = useState("");
  const [noteSummary, setNoteSummary] = useState({
    keyFindings: "",
    mainAssessment: "",
    primaryPlan: "",
  });
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

  // Translation states
  const [soapTranslationEnabled] = useState(false);
  const [translatedSoap] = useState({
    subjective: "",
    objective: "",
    assessment: "",
    plan: "",
  });
  const [soapDisplayMode] = useState("original");

  // Refs
  const mediaRecorderRef = useRef(null);
  const audioRef = useRef(null);
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationRef = useRef(null);

  const languages = [
    { code: "en-US", name: "English" },
    { code: "es-ES", name: "Spanish" },
    { code: "fr-FR", name: "French" },
    { code: "de-DE", name: "German" },
  ];

  // PDF Export hook
  const { exportToPdf } = PdfExporter({
    soapNote: processedNote,
    translatedSoap,
    inTranslatedMode:
      soapTranslationEnabled && soapDisplayMode === "translated",
  });

  // Get optimal language setting based on user's locale
  const getOptimalLanguage = () => {
    const userLang = navigator.language || "en-US";
    const langMap = {
      en: "en-US",
      "en-US": "en-US",
      "en-GB": "en-GB",
      es: "es-ES",
      "es-US": "es-US",
      fr: "fr-FR",
      de: "de-DE",
      it: "it-IT",
      pt: "pt-BR",
      zh: "zh-CN",
      ja: "ja-JP",
      ko: "ko-KR",
      ru: "ru-RU",
      ar: "ar-SA",
      hi: "hi-IN",
    };

    const langKey = userLang.split("-")[0];
    return langMap[userLang] || langMap[langKey] || "en-US";
  };

  // Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toFixed(2).padStart(5, "0")}`;
  };

  // Waveform visualization
  const updateWaveform = useCallback(() => {
    if (!analyserRef.current) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyserRef.current.getByteFrequencyData(dataArray);

    const waveform = Array.from(dataArray.slice(0, 32)).map(
      (value) => (value / 255) * 100,
    );
    setWaveformData(waveform);

    if (isRecording) {
      animationRef.current = requestAnimationFrame(updateWaveform);
    }
  }, [isRecording]);

  // Initialize Web Speech API with optimizations
  useEffect(() => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const SpeechRecognition =
        window.webkitSpeechRecognition || window.SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();

      // Optimized settings for better accuracy and speed
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = getOptimalLanguage();
      recognitionRef.current.maxAlternatives = 3;

      // Additional optimizations for accuracy
      if (recognitionRef.current.grammars) {
        // Add medical vocabulary hints for better recognition
        const grammar = '#JSGF V1.0; grammar medical; public <medical> = (pain | symptoms | treatment | diagnosis | medication | examination | blood pressure | heart rate | temperature | medical | clinical | patient | doctor);';
        const speechGrammarList = new webkitSpeechGrammarList();
        speechGrammarList.addFromString(grammar, 1);
        recognitionRef.current.grammars = speechGrammarList;
      }

      let restartTimeout;

      recognitionRef.current.onstart = () => {
        setRecognitionActive(true);
      };

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = "";
        let bestConfidence = 0;

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];

          // Choose the best alternative based on confidence
          let bestAlternative = result[0];
          for (let j = 0; j < result.length; j++) {
            if (result[j].confidence > bestAlternative.confidence) {
              bestAlternative = result[j];
            }
          }

          const transcript = bestAlternative.transcript;
          if (result.isFinal) {
            finalTranscript += transcript;
            bestConfidence = Math.max(
              bestConfidence,
              bestAlternative.confidence,
            );
          }
        }

        // Accumulate the full transcript by appending final results
        if (finalTranscript) {
          setFullTranscript((prev) => {
            const cleaned = finalTranscript.trim();
            if (cleaned) {
              return prev + cleaned + " ";
            }
            return prev;
          });
        }

        // Clear any pending restart
        if (restartTimeout) {
          clearTimeout(restartTimeout);
        }

        // Schedule a restart after 8 seconds of silence for better accuracy
        if (isRecording && !isPaused) {
          restartTimeout = setTimeout(() => {
            if (recognitionRef.current && isRecording && !isPaused) {
              try {
                recognitionRef.current.stop();
                setTimeout(() => {
                  if (recognitionRef.current && isRecording && !isPaused) {
                    recognitionRef.current.start();
                  }
                }, 100);
              } catch (error) {
                console.log("Recognition restart error:", error);
              }
            }
          }, 8000);
        }
      };

      recognitionRef.current.onerror = (event) => {
        // Handle different types of speech recognition errors
        switch (event.error) {
          case "aborted":
            break;
          case "audio-capture":
            toast.error("Microphone access failed", {
              description:
                "Please check your microphone permissions and try again",
            });
            break;
          case "network":
            toast.error("Network error", {
              description:
                "Please check your internet connection and try again",
            });
            break;
          case "not-allowed":
            toast.error("Microphone permission denied", {
              description:
                "Please allow microphone access to use voice recording",
            });
            break;
          case "no-speech":
            toast.warning("No speech detected", {
              description: "Please speak clearly into your microphone",
            });
            break;
          case "service-not-allowed":
            toast.error("Speech service unavailable", {
              description: "Speech recognition service is not available",
            });
            break;
          default:
            if (event.error !== "aborted") {
              toast.error("Speech recognition error", {
                description: `Error: ${event.error}`,
              });
            }
        }

        // Auto-restart on certain errors for better reliability
        if (event.error === "network" || event.error === "audio-capture") {
          setTimeout(() => {
            if (recognitionRef.current && isRecording && !isPaused) {
              try {
                recognitionRef.current.start();
              } catch (error) {
                toast.error("Failed to restart speech recognition", {
                  description:
                    "Please try stopping and starting the recording again",
                });
                console.log("Recognition auto-restart failed:", error);
              }
            }
          }, 1000);
        }
      };

      recognitionRef.current.onend = () => {
        setRecognitionActive(false);
        // Auto-restart recognition if still recording
        if (isRecording && !isPaused) {
          setTimeout(() => {
            if (recognitionRef.current && isRecording && !isPaused) {
              try {
                recognitionRef.current.start();
              } catch (error) {
                console.log("Recognition auto-restart failed:", error);
              }
            }
          }, 100);
        }
      };
    }
  }, [isRecording, isPaused]);

  // Recording timer
  useEffect(() => {
    if (isRecording && !isPaused) {
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 0.1);
      }, 100);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording, isPaused]);

  // Enhanced dialog generation with improved speaker identification
  const generateDialogFromText = (text) => {
    const sentences = text
      .split(/[.!?]+/)
      .filter((sentence) => sentence.trim().length > 0);

    return sentences
      .map((sentence) => {
        const cleanText = sentence.trim();
        if (!cleanText) return null;

        // Improved speaker detection logic - removed problematic question-based detection
        const containsPatientIndicators =
          /\b(I feel|I have|I am|I've been|I was|I get|I experienced|my pain|my symptoms|feel|pain|hurt|symptom|started|ago|since|have been|me|i|yesterday|today|last week|months|years|chest hurts|head hurts|stomach hurts)\b/i.test(
            cleanText,
          );

        const containsDoctorIndicators =
          /\b(examine|prescribe|recommend|suggest|diagnosis|treatment|check|test|let me|we need to|I think|based on|please|try|take|follow up|what are your symptoms|tell me about|when did|how long|have you been)\b/i.test(
            cleanText,
          );

        const containsMedicalTerms =
          /\b(blood pressure|heart rate|temperature|medication|symptoms|diagnosis|treatment|prescription|examination|clinical|medical|health|vital signs|physical exam|assessment)\b/i.test(
            cleanText,
          );

        let speaker = "patient"; // default assumption

        // Doctor indicators - prioritize medical context and direct questions
        if (containsDoctorIndicators || (containsMedicalTerms && cleanText.length < 100)) {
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
          speaker,
          text: cleanText,
          timestamp: new Date().toISOString(),
          confidence: 0.85 + Math.random() * 0.15, // Slightly higher base confidence
        };
      })
      .filter(Boolean);
  };

  // Process transcription to SOAP notes
  const processTranscriptionToNotes = useCallback(async () => {
    if (!fullTranscript.trim()) {
      toast.error("No transcription available to process.");
      return;
    }

    setProcessingError("");
    setProcessedNote({
      subjective: "",
      objective: "",
      assessment: "",
      plan: "",
      rawTranscript: fullTranscript,
    });

    try {
      const dialogHistory = generateDialogFromText(fullTranscript);
      setDialogHistory(dialogHistory);

      const response = await axios.post("/api/soap", {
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
        setProcessedNote({
          ...response.data.enhancedStructure,
          rawTranscript: fullTranscript,
        });
        setCurrentState(STATES.NOTES);
        setRecordingCollapsed(true);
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
      // Processing complete
    }
  }, [fullTranscript]);

  // Auto-process notes when recording completes
  useEffect(() => {
    if (currentState === STATES.PROCESSING && fullTranscript.trim()) {
      processTranscriptionToNotes();
    }
  }, [currentState, fullTranscript, processTranscriptionToNotes]);

  // Recording functions
  const startRecording = async () => {
    try {
      // Request high-quality audio for better recognition
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: 48000, // Higher sample rate for better quality
          sampleSize: 16,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          // Additional constraints for better recognition
          latency: 0.01, // Lower latency
          advanced: [
            {
              echoCancellation: { exact: true },
              noiseSuppression: { exact: true },
              autoGainControl: { exact: true },
            }
          ],
        },
      });

      // Setup audio context for waveform
      audioContextRef.current = new AudioContext();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 64;
      source.connect(analyserRef.current);

      // Setup MediaRecorder
      mediaRecorderRef.current = new MediaRecorder(stream);
      const chunks = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/wav" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        setDuration(recordingTime);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setIsPaused(false);
      setRecordingTime(0);

      // Start speech recognition
      if (recognitionRef.current) {
        recognitionRef.current.start();
      }

      // Start waveform animation
      updateWaveform();
    } catch (error) {
      console.error("Error starting recording:", error);
      toast.error("Microphone access denied. Please check your permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      setRecognitionActive(false);

      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      // Auto-transition to processing if we have transcription
      if (fullTranscript.trim()) {
        setCurrentState(STATES.PROCESSING);
        toast.info("Processing transcription into SOAP notes...");
      }
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.pause();
      setIsPaused(true);

      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    }
  };

  const resumeRecording = () => {
    if (mediaRecorderRef.current && isPaused) {
      mediaRecorderRef.current.resume();
      setIsPaused(false);

      if (recognitionRef.current) {
        recognitionRef.current.start();
      }
    }
  };

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const downloadRecording = () => {
    if (audioBlob) {
      const a = document.createElement("a");
      a.href = audioUrl;
      a.download = `mediscript-recording-${new Date().toISOString()}.wav`;
      a.click();
      toast.success("Recording downloaded successfully!");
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

  const fetchSummary = async () => {
    setIsLoadingSummary(true);
    try {
      const contentToSummarize = processedNote.subjective
        ? `Subjective: ${processedNote.subjective}\nObjective: ${processedNote.objective}\nAssessment: ${processedNote.assessment}\nPlan: ${processedNote.plan}`
        : fullTranscript;

      const summaryResponse = await axios.post("/api/summary", {
        transcriptionText: contentToSummarize,
      });

      if (summaryResponse.data) {
        setNoteSummary(summaryResponse.data);
        toast.success("Summary generated successfully");
      }
    } catch (error) {
      console.error("Failed to generate summary:", error);
      toast.error("Summary generation failed");
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const resetWorkflow = () => {
    setCurrentState(STATES.RECORDING);
    setRecordingCollapsed(false);
    setFullTranscript("");
    setDialogHistory([]);
    setProcessedNote({
      subjective: "",
      objective: "",
      assessment: "",
      plan: "",
      rawTranscript: "",
    });
    setNoteSummary({
      keyFindings: "",
      mainAssessment: "",
      primaryPlan: "",
    });
    setProcessingError("");
    setRecordingTime(0);
    setWaveformData([]);
    setRecognitionActive(false);

    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
      setAudioBlob(null);
    }

    toast.success("Workflow reset successfully.");
  };

  // Render waveform visualization
  const renderWaveform = () => (
    <div className="flex h-16 items-center justify-center space-x-1">
      {Array.from({ length: 32 }, (_, i) => (
        <div
          key={i}
          className="w-1 rounded-full bg-blue-500 transition-all duration-75"
          style={{
            height: `${Math.max(2, waveformData[i] || (isRecording ? Math.random() * 40 + 10 : 20))}px`,
            opacity: isRecording ? 1 : 0.3,
          }}
        />
      ))}
    </div>
  );

  // Audio control effects
  useEffect(() => {
    const currentAudioRef = audioRef.current;
    if (currentAudioRef) {
      currentAudioRef.onplay = () => {
        setIsPlaying(true);
      };

      currentAudioRef.onpause = () => {
        setIsPlaying(false);
      };

      currentAudioRef.onended = () => {
        setIsPlaying(false);
        setCurrentTime(0);
      };

      currentAudioRef.ontimeupdate = () => {
        setCurrentTime(currentAudioRef.currentTime);
      };

      const updateDuration = () => {
        if (
          isFinite(currentAudioRef.duration) &&
          currentAudioRef.duration > 0
        ) {
          setDuration(currentAudioRef.duration);
        }
      };

      currentAudioRef.ondurationchange = updateDuration;
      currentAudioRef.onloadedmetadata = updateDuration;
    }

    return () => {
      if (currentAudioRef) {
        currentAudioRef.onplay = null;
        currentAudioRef.onpause = null;
        currentAudioRef.onended = null;
        currentAudioRef.ontimeupdate = null;
        currentAudioRef.ondurationchange = null;
        currentAudioRef.onloadedmetadata = null;
      }
    };
  }, [audioUrl]);

  return (
    <div className="mx-auto max-w-6xl p-4">
      <Toaster richColors position="bottom-right" />

      {/* Header with workflow status */}
      <div className="mb-6 text-center">
        <h1 className="mb-2 text-3xl font-bold">
          MedScript Clinical Documentation
        </h1>
        <div className="flex items-center justify-center gap-4 text-sm">
          <div
            className={`flex items-center gap-2 rounded-full px-3 py-1 ${currentState === STATES.RECORDING
              ? "bg-blue-100 text-blue-700"
              : "bg-gray-100 text-gray-500"
              }`}
          >
            <div
              className={`h-2 w-2 rounded-full ${currentState === STATES.RECORDING
                ? "bg-blue-500"
                : "bg-gray-400"
                }`}
            />
            Record
          </div>
          <ArrowRight className="h-4 w-4 text-gray-400" />
          <div
            className={`flex items-center gap-2 rounded-full px-3 py-1 ${currentState === STATES.PROCESSING
              ? "bg-yellow-100 text-yellow-700"
              : "bg-gray-100 text-gray-500"
              }`}
          >
            <div
              className={`h-2 w-2 rounded-full ${currentState === STATES.PROCESSING
                ? "bg-yellow-500"
                : "bg-gray-400"
                }`}
            />
            Process
          </div>
          <ArrowRight className="h-4 w-4 text-gray-400" />
          <div
            className={`flex items-center gap-2 rounded-full px-3 py-1 ${currentState === STATES.NOTES
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-500"
              }`}
          >
            <div
              className={`h-2 w-2 rounded-full ${currentState === STATES.NOTES ? "bg-green-500" : "bg-gray-400"
                }`}
            />
            Notes
          </div>
        </div>
      </div>

      {/* Recording Section */}
      <Card
        className={`mb-6 transition-all duration-300 ${recordingCollapsed ? "bg-gray-50" : ""
          }`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5" />
              Recording Session
              {currentState === STATES.NOTES && (
                <CheckCircle className="h-5 w-5 text-green-500" />
              )}
            </CardTitle>
            {currentState === STATES.NOTES && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setRecordingCollapsed(!recordingCollapsed)}
              >
                {recordingCollapsed ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronUp className="h-4 w-4" />
                )}
              </Button>
            )}
          </div>
        </CardHeader>

        {!recordingCollapsed && (
          <CardContent>
            {currentState === STATES.RECORDING ? (
              // Full recording interface
              <div className="flex flex-col items-center space-y-6">
                {/* Language selector */}
                <div className="w-full max-w-md">
                  <LanguageSelector
                    sourceLanguage={sourceLanguage}
                    setSourceLanguage={setSourceLanguage}
                    showTargetLanguage={false}
                    languages={languages}
                  />
                </div>

                {/* Status indicator */}
                {isRecording && (
                  <div className="text-center">
                    <div className="mb-2 flex items-center justify-center gap-2">
                      <div
                        className={`h-2 w-2 rounded-full ${recognitionActive
                          ? "animate-pulse bg-green-500"
                          : "bg-gray-500"
                          }`}
                      ></div>
                      <span className="text-sm text-blue-600">
                        {recognitionActive ? "Listening..." : "Preparing..."}
                      </span>
                    </div>
                  </div>
                )}

                {/* Timer Display */}
                <div className="text-center">
                  <div className="mb-4 font-mono text-4xl font-bold text-blue-500">
                    {formatTime(recordingTime)}
                  </div>
                </div>

                {/* Audio Waveform */}
                <div className="mb-6">{renderWaveform()}</div>

                {/* Main Recording Button */}
                <Button
                  size="lg"
                  onClick={
                    isRecording
                      ? isPaused
                        ? resumeRecording
                        : pauseRecording
                      : startRecording
                  }
                  className={`h-20 w-20 rounded-full ${isRecording
                    ? isPaused
                      ? "bg-green-500 hover:bg-green-600"
                      : "bg-yellow-500 hover:bg-yellow-600"
                    : "bg-blue-500 hover:bg-blue-600"
                    } transition-colors duration-200`}
                >
                  {isRecording ? (
                    isPaused ? (
                      <Play className="h-8 w-8" />
                    ) : (
                      <Pause className="h-8 w-8" />
                    )
                  ) : (
                    <Mic className="h-8 w-8" />
                  )}
                </Button>

                {/* Control Buttons */}
                <div className="flex gap-3">
                  {isRecording && (
                    <Button variant="destructive" onClick={stopRecording}>
                      <Square className="mr-2 h-4 w-4" />
                      Stop Recording
                    </Button>
                  )}
                  <Button onClick={resetWorkflow} variant="outline">
                    <RefreshCcw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>
                </div>

                {/* Transcription Preview */}
                {fullTranscript && (
                  <div className="w-full max-w-md">
                    <div className="rounded-lg border bg-gray-100 p-4">
                      <p className="mb-2 text-sm text-gray-600">
                        Transcription Preview
                      </p>
                      <p className="text-sm text-gray-800">
                        {fullTranscript.length > 100
                          ? fullTranscript.substring(0, 100) + "..."
                          : fullTranscript}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // Collapsed recording summary
              <div className="flex items-center justify-between">

                {/* Audio controls */}
                {audioUrl && (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePlayPause}
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={downloadRecording}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <div className="text-xs text-gray-500">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        )}
      </Card>

      {/* Processing State */}
      {currentState === STATES.PROCESSING && (
        <Card className="mb-6">
          <CardContent className="py-8 text-center">
            <Loader2 className="mx-auto mb-4 h-8 w-8 animate-spin text-blue-500" />
            <h3 className="mb-2 text-lg font-semibold">
              Processing Transcription
            </h3>
            <p className="text-gray-600">
              Converting your recording into structured clinical notes...
            </p>
          </CardContent>
        </Card>
      )}

      {/* Notes Section */}
      {currentState === STATES.NOTES && (
        <div className="space-y-6">
          {/* Structured Transcription Section */}
          <StructuredTranscription
            dialogHistory={dialogHistory}
            processedNote={processedNote}
            isVisible={true}
          />

          {/* SOAP Notes Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  SOAP Note
                </span>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={resetWorkflow}>
                    <RefreshCcw className="mr-1 h-4 w-4" />
                    New Session
                  </Button>
                  <Badge variant="outline">Generated</Badge>
                </div>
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
                  <TabsTrigger value="edit">Edit Sections</TabsTrigger>
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                  <TabsTrigger value="summary">Summary</TabsTrigger>
                </TabsList>

                <TabsContent value="edit">
                  <SoapNoteEditor
                    processedNote={processedNote}
                    setProcessedNote={setProcessedNote}
                    translatedSoap={translatedSoap}
                    soapTranslationEnabled={soapTranslationEnabled}
                    soapDisplayMode={soapDisplayMode}
                  />
                </TabsContent>

                <TabsContent value="preview">
                  <SoapNotePreview
                    processedNote={processedNote}
                    translatedSoap={translatedSoap}
                    soapTranslationEnabled={soapTranslationEnabled}
                    soapDisplayMode={soapDisplayMode}
                  />
                </TabsContent>

                <TabsContent value="summary">
                  <SoapNoteSummary
                    processedNote={processedNote}
                    noteSummary={noteSummary}
                    isLoadingSummary={isLoadingSummary}
                    fetchSummary={fetchSummary}
                  />
                </TabsContent>
              </Tabs>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end gap-3 border-t pt-4">
                <Button variant="outline" onClick={handleCopyToClipboard}>
                  <ClipboardCopy className="mr-2 h-4 w-4" />
                  Copy to Clipboard
                </Button>
                <Button onClick={exportToPdf}>
                  <Save className="mr-2 h-4 w-4" />
                  Save as PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Hidden audio element */}
      {audioUrl && (
        <audio ref={audioRef} src={audioUrl} style={{ display: "none" }} />
      )}
    </div>
  );
}
