"use client";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import LanguageSelector from "./LanguageSelector";
import {
  Mic,
  FileText,
  Play,
  Download,
  Share2,
  Loader2,
  Pause,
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
  const [isPreparing, setIsPreparing] = useState(false);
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

  // Audio waveform animation
  const generateWaveform = () => {
    const bars = [];
    for (let i = 0; i < 50; i++) {
      const height = isRecording ? Math.random() * 40 + 10 : 20;
      bars.push(
        <div
          key={i}
          className={`mx-0.5 rounded-full bg-blue-500 transition-all duration-150 ${isRecording ? "animate-pulse" : ""
            }`}
          style={{
            width: "3px",
            height: `${height}px`,
            animationDelay: `${i * 50}ms`,
          }}
        />,
      );
    }
    return bars;
  };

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
        setTranscription((prev) => {
          const cleanPrev = prev.replace(/\s+$/, "");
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

      localStorage.setItem("soapNoteText", data.restructuredText);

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
      localStorage.setItem("soapNoteText", transcription);
      toast.error("Could not process transcription", {
        description:
          "Using original text instead. Check your API key configuration.",
      });

      if (window.parent && typeof window.parent.setActiveTab === "function") {
        window.parent.setActiveTab("notes");
      } else {
        document.querySelector('[data-value="notes"]')?.click();
      }
    } finally {
      setIsExporting(false);
    }
  };

  const toggleRecordingAndRecognition = async () => {
    if (isRecording) {
      stopRecording();
      toast.success("Recording stopped.", {
        description: "Your audio recording has been saved.",
      });
    } else {
      setIsPreparing(true);
      toast.success("Recording started.", {
        description: "Your audio recording is in progress.",
      });
      await startRecording();
    }
  };

  const clearTranscription = () => {
    setTranscription("");
    setRecordingDuration(0);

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

  const startRecording = async () => {
    try {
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
      setIsPreparing(false);
      setRecordingDuration(0);

      timerRef.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);

      if (!isRecognizing) {
        setTranscription("");
        recognitionRef.current.start();
        setIsRecognizing(true);
      }
    } catch (error) {
      console.error("Error accessing microphone:", error);
      setIsPreparing(false);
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
      setIsPreparing(false);
      setDuration(finalDuration);

      mediaRecorderRef.current.stream
        .getTracks()
        .forEach((track) => track.stop());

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
    const centisecs = Math.floor((seconds % 1) * 100);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}.${centisecs.toString().padStart(2, "0")}`;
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

  useEffect(() => {
    const currentAudioRef = audioRef.current;

    if (currentAudioRef) {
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
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <Toaster richColors position="bottom-right" />

      {/* Modal-style interface */}
      <div className="relative w-full max-w-6xl rounded-3xl bg-white p-4 shadow-2xl">
        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-800">Speak to Notes</h1>
        </div>

        {/* Status indicator */}
        {(isPreparing || isRecording) && (
          <div className="mb-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500"></div>
              <span className="text-sm text-blue-600">
                {isPreparing ? "Preparing..." : "Recording..."}
              </span>
            </div>
          </div>
        )}

        {/* Timer Display */}
        <div className="mb-8 text-center">
          <div className="font-mono text-4xl font-bold text-blue-500">
            {formatTime(recordingDuration)}
          </div>
        </div>

        {/* Audio Waveform Visualization */}
        <div className="mb-8 flex h-16 items-center justify-center">
          <div className="flex items-end gap-1">{generateWaveform()}</div>
        </div>

        {/* Main Microphone Button */}
        <div className="mb-8 flex justify-center">
          <button
            onClick={toggleRecordingAndRecognition}
            className={`flex h-20 w-20 items-center justify-center rounded-full shadow-lg transition-all duration-200 ${isRecording
                ? "scale-105 transform bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-500 hover:bg-blue-600"
              }`}
          >
            {isRecording ? (
              <Pause className="h-8 w-8 text-white" />
            ) : (
              <Mic className="h-8 w-8 text-white" />
            )}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="mb-6 flex justify-center gap-4">
          {isRecording && (
            <button
              onClick={stopRecording}
              className="rounded-lg bg-red-500 px-6 py-2 text-white transition-colors hover:bg-red-600"
            >
              Stop
            </button>
          )}

          <button
            onClick={clearTranscription}
            className="rounded-lg bg-gray-500 px-6 py-2 text-white transition-colors hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>

        {/* Export Button - only visible when not recording and has transcription */}
        {!isRecording && transcription && (
          <div className="mb-4 flex justify-center">
            <Button
              onClick={exportToNotes}
              disabled={!transcription || isExporting}
              className="rounded-lg bg-green-500 px-8 py-3 text-white hover:bg-green-600"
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

        {/* Audio controls - only visible when recording exists and not currently recording */}
        {audioUrl && !isRecording && !isPreparing && (
          <div className="mx-auto w-full max-w-4xl border-t pt-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-gray-600">Audio Recording</span>
              <span className="text-sm text-gray-500">
                {formatTime(duration)}
              </span>
            </div>

            <div className="mb-3 flex items-center gap-3">
              <button
                onClick={handlePlayPause}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-white transition-colors hover:bg-blue-600"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </button>

              <div className="flex-1">
                <Progress
                  value={duration > 0 ? (currentTime / duration) * 100 : 0}
                  className="h-1"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={downloadRecording}
                className="flex-1 rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-200"
              >
                <Download className="mr-1 inline h-4 w-4" />
                Download
              </button>
              <button
                onClick={shareRecording}
                className="flex-1 rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-200"
              >
                <Share2 className="mr-1 inline h-4 w-4" />
                Share
              </button>
            </div>
          </div>
        )}

        {/* Language selector - hidden during recording */}
        {!isRecording && !isPreparing && (
          <div className="mt-4 border-t pt-4">
            <LanguageSelector
              sourceLanguage={sourceLanguage}
              setSourceLanguage={setSourceLanguage}
              showTargetLanguage={false}
              languages={languages}
            />
          </div>
        )}
      </div>

      {/* Hidden audio element */}
      {audioUrl && <audio ref={audioRef} src={audioUrl} />}
    </div>
  );
}
