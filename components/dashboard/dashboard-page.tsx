"use client";

import { useState } from "react";
import { Clock, Mic, Plus, Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { QuickStats } from "@/components/dashboard/quick-stats";
import { AppointmentsCalendar } from "@/components/dashboard/appointments-calendar";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";

export function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <SidebarProvider>
      <div className="bg-background flex min-h-screen w-full">
        <DashboardSidebar />
        <SidebarInset className="w-full">
          <div className="flex flex-col">
            <header className="bg-background sticky top-0 z-10 flex h-16 items-center gap-4 border-b px-6">
              <SidebarTrigger />
              <div className="flex flex-1 items-center gap-4">
                <form className="flex-1 md:max-w-sm">
                  <div className="relative">
                    <Search className="text-muted-foreground absolute top-2.5 left-2.5 h-4 w-4" />
                    <Input
                      type="search"
                      placeholder="Search recordings, patients..."
                      className="bg-background w-full pl-8 md:w-[300px]"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </form>
                <div className="ml-auto flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1"
                    title="History"
                  >
                    <Clock className="h-4 w-4" />
                    <span className="hidden md:inline">History</span>
                  </Button>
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
            <main className="w-full flex-1 p-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold tracking-tight">
                    Welcome, Dr. Smith
                  </h1>
                  <div className="flex gap-2">
                    <Button className="gap-2">
                      <Mic className="h-4 w-4" />
                      <span className="hidden sm:inline">New Recording</span>
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Plus className="h-4 w-4" />
                      <span className="hidden sm:inline">New Patient</span>
                    </Button>
                  </div>
                </div>

                <QuickStats />

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="col-span-2">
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
                      <CardDescription>Your schedule for today</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <AppointmentsCalendar />
                    </CardContent>
                  </Card>
                </div>
              </div>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
