"use client";

import SpeechToTextPage from "../../components/TTS/SpeechToText";
import Header from "@/components/header";

export default function Home() {
  return (
    <div className="flex h-screen flex-col">
      <Header />
      <SpeechToTextPage />
    </div>
  );
}
