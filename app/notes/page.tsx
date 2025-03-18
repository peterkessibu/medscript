"use client";

import SoapNoteDisplay from "@/components/TTS/SoapNote";
import Header from "@/components/header";

export default function NotesPage() {
  return (
    <div className="flex min-h-screen flex-col items-center">
      <Header />
      <SoapNoteDisplay />
    </div>
  );
}
