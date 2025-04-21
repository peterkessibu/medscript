"use client";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import LanguageSelector from "./LanguageSelector";
import {
  Mic,
  StopCircle,
  FileText,
  Play,
  Download,
  Share2,
  AudioWaveform,
  RefreshCcw,
  Loader2,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Toaster, toast } from "sonner";

export default function SpeechToTextPage() {
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("en-US");
  const recognitionRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);

  // Audio recording state
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const progressIntervalRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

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
      toast.error("Speech recognition is not supported in this browser.", {
        description: "Please try a different browser.",
      });
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = sourceLanguage;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let finalTranscript = "";
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }
      if (finalTranscript) {
        setTranscription((prev) => prev + finalTranscript);
      } else {
        // Otherwise replace the last interim part with the new interim
        setTranscription((prev) => {
          // Remove any previous interim results first
          const cleanPrev = prev.replace(/\s+$/, ""); // Remove trailing spaces
          return cleanPrev + " " + interimTranscript;
        });
      }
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
  }, [sourceLanguage]);

  const exportToNotes = async () => {
    if (!transcription.trim()) {
      toast.error("No transcription available to export.");
      return;
    }

    try {
      setIsExporting(true);
      toast.info("Processing transcription...");

      // Send transcription to the notes API for processing
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: transcription }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.restructuredText) {
        throw new Error("Invalid response from server");
      }

      // Store the restructured text in localStorage
      localStorage.setItem("soapNoteText", data.restructuredText);

      // Navigate to notes tab
      if (window.parent && typeof window.parent.setActiveTab === "function") {
        window.parent.setActiveTab("notes");
      } else {
        document.querySelector('[data-value="notes"]')?.click();
      }

      toast.success("Transcription processed and exported", {
        description: "Your restructured text is ready.",
      });
    } catch (error) {
      console.error("Error processing transcription:", error);

      // Fallback to original transcription
      localStorage.setItem("soapNoteText", transcription);

      toast.error("Could not process transcription", {
        description:
          "Using original text instead. Check your API key configuration.",
      });

      // Still navigate to notes
      if (window.parent && typeof window.parent.setActiveTab === "function") {
        window.parent.setActiveTab("notes");
      } else {
        document.querySelector('[data-value="notes"]')?.click();
      }
    } finally {
      setIsExporting(false);
    }
  };

  // Combined function to handle both recording and recognition
  const toggleRecordingAndRecognition = async () => {
    if (isRecording) {
      // Stop both recording and recognition
      stopRecording();
      toast.success("Recording stopped.", {
        description: "Your audio recording has been saved.",
      });
    } else {
      // Start both recording and recognition
      toast.success("Recording started.", {
        description: "Your audio recording is in progress.",
      });
      await startRecording();
    }
  };

  const clearTranscription = () => {
    setTranscription("");

    // Also clear audio recording if present
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
      setAudioBlob(null);
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
    toast.success("Transcription cleared.", {
      description: "Your transcription has been cleared.",
    });
  };

  // Audio recording functions
  const startRecording = async () => {
    try {
      // Clear previous recording if any
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
        setAudioBlob(null);
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/wav",
        });
        const audioUrl = URL.createObjectURL(audioBlob);
        setAudioBlob(audioBlob);
        setAudioUrl(audioUrl);
        const finalDuration = recordingDuration;
        clearInterval(timerRef.current);
        setDuration(finalDuration);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingDuration(0);

      // Start timer for recording duration
      timerRef.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);

      // Start speech recognition if it's not already running
      if (!isRecognizing) {
        setTranscription("");
        recognitionRef.current.start();
        setIsRecognizing(true);
      }
    } catch (error) {
      console.error("Error accessing microphone:", error);
      toast.error("Microphone access denied. Please check your permissions.", {
        description: "Unable to start recording.",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      const finalDuration = recordingDuration;

      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setDuration(finalDuration);
      // Get all tracks from the stream and stop them
      mediaRecorderRef.current.stream
        .getTracks()
        .forEach((track) => track.stop());

      // Stop speech recognition if it's running
      if (isRecognizing) {
        recognitionRef.current.stop();
      }
    }
  };

  const downloadRecording = () => {
    if (audioBlob) {
      const a = document.createElement("a");
      a.href = audioUrl;
      a.download = `mediscript-recording-${new Date().toISOString()}.wav`;
      a.click();
      toast("Recording downloaded successfully!", {
        description: "Your audio recording is ready.",
        duration: 3000,
        icon: "📥",
      });
    }
  };

  const shareRecording = async () => {
    if (!audioBlob) return;

    if (navigator.share) {
      try {
        const file = new File(
          [audioBlob],
          `mediscript-recording-${new Date().toISOString()}.wav`,
          {
            type: "audio/wav",
          },
        );

        await navigator.share({
          title: "Recorded Conversation",
          text: "Check out this audio recording",
          files: [file],
        });
      } catch (error) {
        console.error("Error sharing:", error);
        // Fall back to download if sharing fails
        downloadRecording();
      }
    } else {
      toast("Sharing not supported on this browser. Downloading instead.", {
        description: "Your audio recording is ready.",
        duration: 3000,
        icon: "📥",
      });
      downloadRecording();
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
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

  // Handle audio play/pause events and progress tracking
  useEffect(() => {
    const currentAudioRef = audioRef.current;

    if (currentAudioRef) {
      // Multiple events to catch duration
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
      currentAudioRef.oncanplay = updateDuration;

      currentAudioRef.onplay = () => {
        setIsPlaying(true);
        progressIntervalRef.current = setInterval(() => {
          setCurrentTime(currentAudioRef.currentTime);
        }, 100);
      };

      currentAudioRef.onpause = () => {
        setIsPlaying(false);
        clearInterval(progressIntervalRef.current);
      };

      currentAudioRef.onended = () => {
        setIsPlaying(false);
        clearInterval(progressIntervalRef.current);
        setCurrentTime(0);
      };
    }

    return () => {
      if (currentAudioRef) {
        currentAudioRef.ondurationchange = null;
        currentAudioRef.onloadedmetadata = null;
        currentAudioRef.oncanplay = null;
        currentAudioRef.onplay = null;
        currentAudioRef.onpause = null;
        currentAudioRef.onended = null;
      }
      clearInterval(progressIntervalRef.current);
    };
  }, [audioUrl]);

  return (
    <div className="container mx-auto p-4">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold">Recording Session</h1>
      </header>
      <Toaster richColors position="bottom-right" />
      <Card>
        <CardHeader className="flex flex-col items-center justify-center space-y-4">
          <div className="w-full md:w-1/2">
            <LanguageSelector
              sourceLanguage={sourceLanguage}
              setSourceLanguage={setSourceLanguage}
              showTargetLanguage={false}
              languages={languages}
            />
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="flex flex-col items-center justify-center gap-6">
            {/* Microphone Button */}
            <div className="flex justify-center">
              <div
                className={`relative flex h-32 w-32 items-center justify-center ${isRecording ? "animate-pulse" : ""}`}
              >
                <Button
                  onClick={toggleRecordingAndRecognition}
                  className={`absolute inset-0 m-auto flex h-32 w-32 items-center justify-center rounded-full shadow-lg ${
                    isRecording
                      ? "bg-red-500 hover:bg-red-600"
                      : "bg-blue-500 hover:bg-blue-600"
                  }`}
                >
                  {isRecording ? (
                    <StopCircle className="size-12" />
                  ) : (
                    <Mic className="size-12" />
                  )}
                </Button>
              </div>
            </div>

            {/* Recording status */}
            {isRecording && (
              <div className="w-full max-w-md">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium">Recording</span>
                  <span className="font-mono text-sm">
                    {formatTime(recordingDuration)}
                  </span>
                </div>
                <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
                  <div className="h-full animate-pulse bg-red-500"></div>
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="text-muted-foreground my-4 max-w-md text-center text-sm">
              {isRecording ? (
                <p className="animate-pulse">
                  Recording in progress... Click the stop button when finished.
                </p>
              ) : (
                <p>
                  Click the microphone button to start recording audio and
                  transcription.
                </p>
              )}
            </div>

            {/* Export and Reset Buttons - only visible when not recording */}
            {!isRecording && transcription && (
              <div className="flex w-full max-w-md flex-wrap justify-center gap-3">
                <Button variant="outline" onClick={clearTranscription}>
                  <RefreshCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>

                <Button
                  variant="primary"
                  onClick={exportToNotes}
                  disabled={!transcription || isExporting}
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <FileText className="mr-2 h-4 w-4" />
                      Export to Notes
                    </>
                  )}
                </Button>
              </div>
            )}

            {/* Audio controls - only visible when recording is stopped and audio exists */}
            {audioUrl && !isRecording && (
              <div className="bg-card mt-4 w-full max-w-md rounded-md border p-4">
                <h3 className="mb-3 flex items-center text-base font-medium">
                  <AudioWaveform className="mr-2 h-4 w-4" />
                  Audio Recording
                </h3>

                <div className="space-y-3">
                  <audio ref={audioRef} src={audioUrl} className="hidden" />

                  <div className="flex items-center space-x-3">
                    <Button
                      onClick={handlePlayPause}
                      variant="outline"
                      size="icon"
                      className={`h-8 w-8 rounded-full ${isPlaying ? "bg-primary/20" : ""}`}
                    >
                      {isPlaying ? (
                        <StopCircle className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </Button>

                    <div className="flex-1 space-y-1">
                      <Progress
                        value={
                          duration > 0 ? (currentTime / duration) * 100 : 100
                        }
                        className="h-1.5"
                      />
                      <div className="text-muted-foreground flex justify-between text-xs">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={downloadRecording}
                      variant="outline"
                      size="sm"
                      className="h-8 flex-1 text-xs"
                    >
                      <Download className="mr-1 h-3 w-3" />
                      Download
                    </Button>
                    <Button
                      onClick={shareRecording}
                      variant="outline"
                      size="sm"
                      className="h-8 flex-1 text-xs"
                    >
                      <Share2 className="mr-1 h-3 w-3" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
