"use client";

import { useState, useEffect } from "react";
import { Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { QuickStats } from "@/components/dashboard/quick-stats";
import { AppointmentsCalendar } from "@/components/dashboard/appointments-calendar";
import SoapNoteDisplay from "@/components/TTS/SoapNote";
import SpeechToTextPage from "@/components/TTS/SpeechToText";

// Extend the Window interface
declare global {
  interface Window {
    setActiveTab?: React.Dispatch<React.SetStateAction<string>>;
  }
}

export function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("text-to-speech");

  useEffect(() => {
    window.setActiveTab = setActiveTab;
    return () => {
      delete window.setActiveTab;
    };
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <SidebarProvider>
      <div className="relative min-h-screen w-full bg-gray-50 dark:bg-gray-900">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 z-0" />

        {/* Animated circles */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 2 }}
            className="absolute top-20 right-32 w-64 h-64 bg-blue-400 dark:bg-blue-600 rounded-full filter blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ duration: 2, delay: 0.5 }}
            className="absolute bottom-20 left-32 w-80 h-80 bg-purple-400 dark:bg-purple-600 rounded-full filter blur-3xl"
          />
        </div>

        <SidebarInset className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col py-8"
          >
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <motion.div variants={itemVariants}>
                <TabsList className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-1 mb-6">
                  <TabsTrigger
                    value="dashboard"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg"
                  >
                    Dashboard
                  </TabsTrigger>
                  <TabsTrigger
                    value="text-to-speech"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg"
                  >
                    Recording
                  </TabsTrigger>
                  <TabsTrigger
                    value="notes"
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg"
                  >
                    Notes
                  </TabsTrigger>
                </TabsList>
              </motion.div>

              <TabsContent value="dashboard">
                <motion.div variants={containerVariants}>
                  <motion.header
                    variants={itemVariants}
                    className="flex items-center gap-4 mb-6"
                  >
                    <form className="flex-1 md:max-w-sm">
                      <div className="relative">
                        <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-gray-600 dark:text-gray-400" />
                        <Input
                          type="search"
                          placeholder="Search patients"
                          className="w-full pl-8 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                    </form>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900"
                    >
                      <Settings className="h-4 w-4" />
                      <span className="hidden md:inline">Settings</span>
                    </Button>
                  </motion.header>

                  <motion.h1
                    variants={itemVariants}
                    className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6"
                  >
                    Welcome, Dr. Smith
                  </motion.h1>

                  <motion.div variants={itemVariants}>
                    <QuickStats />
                  </motion.div>

                  <motion.div
                    variants={itemVariants}
                    className="grid gap-6 md:grid-cols-2 mt-6"
                  >
                    <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-xl">
                      <CardHeader>
                        <CardTitle className="text-gray-900 dark:text-white">
                          Recent Activity
                        </CardTitle>
                        <CardDescription className="text-gray-600 dark:text-gray-300">
                          Your latest recordings and patient interactions
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ActivityFeed />
                      </CardContent>
                    </Card>

                    <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-xl">
                      <CardHeader>
                        <CardTitle className="text-gray-900 dark:text-white">
                          Upcoming Appointments
                        </CardTitle>
                        <CardDescription className="text-gray-600 dark:text-gray-300">
                          Your schedule for today
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <AppointmentsCalendar />
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              </TabsContent>

              <TabsContent value="notes">
                <motion.div variants={itemVariants}>
                  <SoapNoteDisplay />
                </motion.div>
              </TabsContent>

              <TabsContent value="text-to-speech">
                <motion.div variants={itemVariants}>
                  <SpeechToTextPage />
                </motion.div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}