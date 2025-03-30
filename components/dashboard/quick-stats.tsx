"use client";
import { motion } from "framer-motion";
import { Clock, FileText, Users, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function QuickStats() {
  const stats = [
    {
      title: "Total Recordings",
      icon: <FileText className="h-4 w-4" />,
      value: "248",
      description: "12 recordings from last week",
      color: "from-blue-500 to-blue-400",
    },
    {
      title: "Recent Patients",
      icon: <Users className="h-4 w-4" />,
      value: "42",
      description: "+4 new patients this week",
      color: "from-purple-500 to-purple-400",
    },
    {
      title: "Hours Saved",
      icon: <Clock className="h-4 w-4" />,
      value: "36.5",
      description: "~8.5 hours per week",
      color: "from-indigo-500 to-indigo-400",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-gray-50 py-12 dark:bg-gray-900">
      {/* Background gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800" />

      {/* Animated circles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 0.4 }}
          className="absolute top-20 right-32 h-64 w-64 rounded-full bg-blue-400 blur-3xl filter dark:bg-blue-600"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="absolute bottom-20 left-32 h-80 w-80 rounded-full bg-purple-400 blur-3xl filter dark:bg-purple-600"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            <span className="block">Practice</span>
            <span className="block text-blue-600 dark:text-blue-400">
              Performance Metrics
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-600 dark:text-gray-300">
            Track your efficiency and growth with our comprehensive analytics
            dashboard.
          </p>
        </div>

        <motion.div
          className="grid gap-6 md:grid-cols-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl transition-all duration-300 hover:scale-105 dark:border-gray-700 dark:bg-gray-800">
                <CardHeader
                  className={`bg-gradient-to-r ${stat.color} p-6 text-white`}
                >
                  <div className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg font-medium">
                      {stat.title}
                    </CardTitle>
                    <div className="rounded-full bg-white/20 p-2">
                      {stat.icon}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {stat.description}
                    </p>
                    <ArrowRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
