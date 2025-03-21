"use client";
import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Toaster, toast } from "sonner";

export default function SpeechToTextPage() {
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [translation, setTranslation] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("en-US");
  const [targetLanguage, setTargetLanguage] = useState("es-ES");
  const [translationEnabled, setTranslationEnabled] = useState(false);
  const [activeTab, setActiveTab] = useState("transcription");
  const recognitionRef = useRef(null);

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
  const visualizerRef = useRef(null);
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

      // Set up audio visualizer if canvas exists
      if (visualizerRef.current) {
        setupAudioVisualizer(stream, visualizerRef.current);
      }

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
        clearInterval(timerRef.current);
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
        setTranslation("");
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
      mediaRecorderRef.current.stop();
      setIsRecording(false);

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

  const setupAudioVisualizer = (stream, canvas) => {
    const audioContext = new (window.AudioContext ||
      window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(stream);
    source.connect(analyser);
    analyser.fftSize = 256;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    const draw = () => {
      if (!isRecording) return;

      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      ctx.fillStyle = "rgb(23, 23, 23)";
      ctx.fillRect(0, 0, width, height);

      const barWidth = (width / bufferLength) * 2.5;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] / 2;

        ctx.fillStyle = `rgb(${Math.min(barHeight + 100, 255)}, 100, 240)`;
        ctx.fillRect(x, height - barHeight, barWidth, barHeight);

        x += barWidth + 1;
      }
    };

    draw();
  };

  const downloadRecording = () => {
    if (audioBlob) {
      const a = document.createElement("a");
      a.href = audioUrl;
      a.download = `recording-${new Date().toISOString()}.wav`;
      a.click();
    }
    toast("Recording downloaded successfully!", {
      description: "Your audio recording is ready.",
      duration: 3000,
      icon: "📥",
      style: {
        backgroundColor: "#f0f0f0",
        color: "#333",
      },
    });
  };

  const shareRecording = async () => {
    if (!audioBlob) return;

    if (navigator.share) {
      try {
        const file = new File(
          [audioBlob],
          `recording-${new Date().toISOString()}.wav`,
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
      currentAudioRef.onplay = () => {
        setIsPlaying(true);
        // Update progress bar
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

      currentAudioRef.onloadedmetadata = () => {
        setDuration(currentAudioRef.duration);
      };
    }

    return () => {
      if (currentAudioRef) {
        currentAudioRef.onplay = null;
        currentAudioRef.onpause = null;
        currentAudioRef.onended = null;
        currentAudioRef.onloadedmetadata = null;
      }
      clearInterval(progressIntervalRef.current);
    };
  }, [audioUrl]);

  return (
    <div className="container mx-auto p-4">
      <Toaster richColors position="bottom-right" />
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
              {/* Responsive layout: column on mobile, row on desktop */}
              <div className="flex flex-col gap-6 lg:flex-row">
                {/* Left side: Recording controls (full width on mobile, 40% width on desktop) */}
                <div className="w-full space-y-4 lg:w-2/5">
                  <div className="flex justify-center">
                    <div
                      className={`relative flex h-32 w-32 items-center justify-center ${isRecording ? "animate-pulse" : ""}`}
                    >
                      <Button
                        onClick={toggleRecordingAndRecognition}
                        className={`absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full shadow-lg ${
                          isRecording
                            ? "bg-red-500 hover:bg-red-600"
                            : "bg-blue-500 hover:bg-blue-600"
                        }`}
                      >
                        {isRecording ? (
                          <StopCircle className="size-8" />
                        ) : (
                          <Mic className="size-8" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {isRecording && (
                    <div className="w-full">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-medium">Recording</span>
                        <span className="font-mono text-sm">
                          {formatTime(recordingDuration)}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-md bg-black/10 dark:bg-white/5">
                        <canvas
                          ref={visualizerRef}
                          className="h-full w-full"
                          width="600"
                          height="100"
                        ></canvas>
                      </div>
                    </div>
                  )}

                  {audioUrl && !isRecording && (
                    <div className="bg-muted/30 w-full rounded-md border p-4 transition-all">
                      <h3 className="mb-2 flex items-center text-base font-medium">
                        <AudioWaveform className="mr-2 h-4 w-4" />
                        Audio Recording
                      </h3>

                      <div className="space-y-3">
                        <audio
                          ref={audioRef}
                          src={audioUrl}
                          className="hidden"
                        />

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
                                duration > 0
                                  ? (currentTime / duration) * 100
                                  : 0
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

                  <div className="text-muted-foreground my-4 text-sm">
                    {isRecording ? (
                      <p className="animate-pulse text-center">
                        Recording in progress... Click the stop button when
                        finished.
                      </p>
                    ) : (
                      <p className="text-center">
                        Click the microphone button to start recording audio and
                        transcription simultaneously.
                      </p>
                    )}
                  </div>
                </div>

                {/* Right side: Transcription (full width on mobile, 60% width on desktop) */}
                <div className="w-full lg:w-3/5">
                  <div className="bg-muted/30 relative h-full min-h-[200px] rounded-md border p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="text-xs font-medium md:text-lg">
                        Source Text (
                        {languages.find((l) => l.code === sourceLanguage)?.name}
                        )
                      </h3>
                      <Button
                        variant="primary"
                        onClick={() => {
                          localStorage.setItem("soapNoteText", transcription);
                          if (
                            window.parent &&
                            typeof window.parent.setActiveTab === "function"
                          ) {
                            window.parent.setActiveTab("notes");
                          } else {
                            document
                              .querySelector('[data-value="notes"]')
                              ?.click();
                          }
                        }}
                        disabled={!transcription}
                        className="mt-4 text-xs whitespace-nowrap"
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        Export to Notes
                      </Button>
                    </div>
                    <div className="text-muted-foreground mt-2 text-xs whitespace-pre-wrap">
                      {transcription ||
                        "Your transcription will appear here..."}
                    </div>
                    <div className="bottom-0 mt-4 flex flex-wrap justify-between gap-2">
                      {(transcription || audioUrl) && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={clearTranscription}
                          className="border"
                        >
                          Clear All
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="translation" className="space-y-4">
              <div className="bg-muted/30 relative min-h-[200px] rounded-md border p-4">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-lg font-medium">
                    Translation (
                    {languages.find((l) => l.code === targetLanguage)?.name})
                  </h3>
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
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
