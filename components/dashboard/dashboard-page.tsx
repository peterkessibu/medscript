"use client";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import CombinedRecordingNotes from "@/components/TTS/CombinedRecordingNotes";

export function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <SidebarInset className="w-full">
          <div className="flex flex-col">
            <div className="px-6 pt-4">
              <CombinedRecordingNotes />
            </div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
