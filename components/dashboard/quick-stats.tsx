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
      description: "+12 from last month",
      color: "from-blue-500 to-blue-400"
    },
    {
      title: "Recent Patients",
      icon: <Users className="h-4 w-4" />,
      value: "42",
      description: "+4 new this week",
      color: "from-purple-500 to-purple-400"
    },
    {
      title: "Hours Saved",
      icon: <Clock className="h-4 w-4" />,
      value: "36.5",
      description: "~8.5 hours per week",
      color: "from-indigo-500 to-indigo-400"
    }
  ];

  return (
    <div className="relative overflow-hidden bg-gray-50 dark:bg-gray-900 py-12">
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            <span className="block">Practice</span>
            <span className="block text-blue-600 dark:text-blue-400">
              Performance Metrics
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Track your efficiency and growth with our comprehensive analytics dashboard.
          </motion.p>
        </motion.div>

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
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700 h-full">
                <CardHeader className={`bg-gradient-to-r ${stat.color} text-white p-6`}>
                  <div className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg font-medium">
                      {stat.title}
                    </CardTitle>
                    <div className="p-2 rounded-full bg-white/20">
                      {stat.icon}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {stat.description}
                    </p>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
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