"use client"

import { useState, useRef, useEffect } from "react"
import { Mic, Info, Plus, Pause, Square, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AppSidebar } from "./components/app-sidebar"
import { AudioVisualizer } from "./components/audio-visualizer"

// Define SpeechRecognition and webkitSpeechRecognition types
declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}

export default function MedicalTranscription() {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [transcript, setTranscript] = useState("")

  // For speech recognition
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = ""
        let finalTranscript = transcript

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript + " "
          } else {
            interimTranscript += event.results[i][0].transcript
          }
        }

        setTranscript(finalTranscript + interimTranscript)
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [transcript])

  const startRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start()
    }
    setIsRecording(true)
    setIsPaused(false)
  }

  const pauseRecording = () => {
    if (isPaused) {
      // Resume recording
      if (recognitionRef.current) {
        recognitionRef.current.start()
      }
      setIsPaused(false)
    } else {
      // Pause recording
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      setIsPaused(true)
    }
  }

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    setIsRecording(false)
    setIsPaused(false)
  }

  return (
    <div className="flex h-screen bg-white">
      <AppSidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600">
            Encounter
          </h1>
        </div>

        <Tabs defaultValue="transcript" className="flex-1 flex flex-col">
          <TabsList className="px-6 border-b">
            <TabsTrigger
              value="transcript"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-100 data-[state=active]:to-blue-100"
            >
              Transcript
            </TabsTrigger>
            <TabsTrigger
              value="note"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-100 data-[state=active]:to-blue-100"
            >
              Note
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transcript" className="flex-1 flex flex-col p-6">
            <div className="flex-1 flex flex-col">
              {!isRecording ? (
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center mb-8">
                    <Mic className="h-10 w-10 text-white" />
                  </div>

                  <div className="grid gap-4 w-full max-w-md">
                    <div className="flex justify-between items-center">
                      <span>Encounter type</span>
                      <Select defaultValue="in-person">
                        <SelectTrigger className="w-40 border-purple-200 focus:ring-purple-500">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="in-person">In-person</SelectItem>
                          <SelectItem value="video">Video</SelectItem>
                          <SelectItem value="phone">Phone</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <span>Patient context</span>
                        <Info className="h-4 w-4 ml-1 text-blue-400" />
                      </div>
                      <Button variant="outline" size="sm" className="border-blue-200 hover:bg-blue-50">
                        <Plus className="h-4 w-4 mr-1 text-blue-500" />
                        Add
                      </Button>
                    </div>

                    <div className="flex justify-between items-center">
                      <span>Test your microphone</span>
                      <div className="flex gap-1">
                        {Array(8)
                          .fill(0)
                          .map((_, i) => (
                            <div
                              key={i}
                              className={`w-1 h-4 rounded-full ${i % 2 === 0 ? "bg-purple-200" : "bg-blue-200"}`}
                            />
                          ))}
                      </div>
                    </div>

                    <Button
                      className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                      onClick={startRecording}
                    >
                      <Mic className="h-4 w-4 mr-2" />
                      Start encounter
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                      {isPaused ? (
                        <div className="text-amber-500 flex items-center">
                          <Pause className="h-4 w-4 mr-2" />
                          <span>Paused</span>
                        </div>
                      ) : (
                        <div className="text-red-500 flex items-center">
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse mr-2"></div>
                          <span>Recording...</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={pauseRecording}
                        className={
                          isPaused
                            ? "border-green-200 hover:bg-green-50 text-green-600"
                            : "border-amber-200 hover:bg-amber-50 text-amber-600"
                        }
                      >
                        {isPaused ? (
                          <>
                            <Play className="h-4 w-4 mr-1" />
                            Resume
                          </>
                        ) : (
                          <>
                            <Pause className="h-4 w-4 mr-1" />
                            Pause
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={stopRecording}
                        className="border-red-200 hover:bg-red-50 text-red-600"
                      >
                        <Square className="h-4 w-4 mr-1" />
                        Stop
                      </Button>
                    </div>
                  </div>

                  <AudioVisualizer isRecording={isRecording} isPaused={isPaused} className="mb-4" />

                  <div className="flex-1 border border-blue-200 rounded-md p-4 overflow-auto">
                    {transcript || "Transcript will appear here as you speak..."}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="note" className="flex-1 p-6">
            <div className="h-full border border-purple-200 rounded-md p-4">
              <p className="text-gray-500">Notes will be generated from your transcript.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

