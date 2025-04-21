"use client";

import { useState, useEffect } from "react";
import { Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-Auth";

// Extend the Window interface
declare global {
  interface Window {
    setActiveTab?: React.Dispatch<React.SetStateAction<string>>;
  }
}
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { QuickStats } from "@/components/dashboard/quick-stats";
import { AppointmentsCalendar } from "@/components/dashboard/appointments-calendar";
import SoapNoteDisplay from "@/components/TTS/SoapNoteGenerator";
import SpeechToTextPage from "@/components/TTS/SpeechToText";

export function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("text-to-speech");
  const { formattedName, isLoading } = useAuth();

  useEffect(() => {
    window.setActiveTab = setActiveTab;
    return () => {
      delete window.setActiveTab;
    };
  }, []);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <SidebarInset className="w-full">
          <div className="flex flex-col">
            <div className="px-6 pt-4">
              <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="w-full border-b">
                  <TabsTrigger
                    value="dashboard"
                    className="transition-colors duration-300 ease-in-out data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Dashboard
                  </TabsTrigger>
                  <TabsTrigger
                    value="text-to-speech"
                    className="transition-colors duration-300 ease-in-out data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Recording
                  </TabsTrigger>
                  <TabsTrigger
                    value="notes"
                    className="transition-colors duration-300 ease-in-out data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    Notes
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="dashboard">
                  <header className="bg-background sticky top-0 z-10 flex h-16 items-center gap-4 border-b px-6">
                    <div className="flex flex-1 items-center gap-4">
                      <form className="flex-1 md:max-w-sm">
                        <div className="relative">
                          <Search className="text-muted-foreground absolute top-2.5 left-2.5 h-4 w-4" />
                          <Input
                            type="search"
                            placeholder="Search patients"
                            className="bg-background w-full pl-8 md:w-[300px]"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                          />
                        </div>
                      </form>
                      <div className="ml-auto flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1"
                          title="Settings"
                        >
                          <Settings className="h-4 w-4" />
                          <span className="hidden md:inline">Settings</span>
                        </Button>
                      </div>
                    </div>
                  </header>
                  <main className="w-full flex-1 py-4">
                    <div className="flex flex-col gap-6">
                      <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold tracking-tight">
                          {isLoading
                            ? "Welcome..."
                            : `Welcome, ${formattedName}`}
                        </h1>
                      </div>

                      <QuickStats />

                      <div className="grid gap-6 md:grid-cols-2">
                        <Card>
                          <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                            <CardDescription>
                              Your latest recordings and patient interactions
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <ActivityFeed />
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle>Upcoming Appointments</CardTitle>
                            <CardDescription>
                              Your schedule for today
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <AppointmentsCalendar />
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </main>
                </TabsContent>

                <TabsContent value="notes">
                  <div className="py-4">
                    <SoapNoteDisplay />
                  </div>
                </TabsContent>

                <TabsContent value="text-to-speech">
                  <div className="py-4">
                    <SpeechToTextPage />
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
