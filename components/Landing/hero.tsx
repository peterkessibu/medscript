"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight, CheckCheck } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-gray-50 dark:bg-gray-900 pt-32 pb-16 md:pt-40 md:pb-20">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white"
            >
              <span className="block">Transform Your</span>
              <span className="block text-blue-600 dark:text-blue-400">
                Patient Interactions
              </span>
              <span className="block">with MediScript</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 space-y-2"
            >
              <p className="flex items-center text-gray-600 dark:text-gray-300">
                <CheckCheck className="mr-2 size-5 text-green-500" />
                <span className="text-lg">95% Reduction in documentation time with AI automation</span>
              </p>
              <p className="flex items-center text-gray-600 dark:text-gray-300">
                <CheckCheck className="mr-2 size-5 text-green-500" />
                <span className="text-lg">10,000+ Healthcare professionals using MediScript</span>
              </p>
              <p className="flex items-center text-gray-600 dark:text-gray-300">
                <CheckCheck className="mr-2 size-5 text-green-500" />
                <span className="text-lg">99.5% Transcription accuracy</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0"
            >
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white group active:scale-95 hover:scale-105 transition-transform"
                >
                  Start Free Trial
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative p-6"
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
              <Image
                src="/image_fx_.jpg"
                alt="Healthcare professional using MediScript"
                width={1200}
                height={800}
                className="object-cover"
                priority
              />
            </div>

            {/* Floating elements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute -bottom-8 -left-8 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  AI Transcription Ready
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute -top-8 -right-8 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  Smart Documentation
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;