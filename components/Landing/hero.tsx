"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ChevronRight, CheckCheck } from "lucide-react";
// import {
//   LoginLink,
// } from "@kinde-oss/kinde-auth-nextjs/components";

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-gray-50 pt-32 pb-16 md:pt-40 md:pb-20 dark:bg-gray-900">
      {/* Background gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800" />

      {/* Animated circles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 2 }}
          className="absolute top-20 right-32 h-64 w-64 rounded-full bg-blue-400 blur-3xl filter dark:bg-blue-600"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-20 left-32 h-80 w-80 rounded-full bg-purple-400 blur-3xl filter dark:bg-purple-600"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl dark:text-white"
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
                <span className="text-lg">
                  95% Reduction in documentation time with AI automation
                </span>
              </p>
              <p className="flex items-center text-gray-600 dark:text-gray-300">
                <CheckCheck className="mr-2 size-5 text-green-500" />
                <span className="text-lg">
                  Advanced ML models trained on medical terminology and context
                </span>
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
              className="mt-8 flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4"
            >
              <div>
                <Button
                  size="lg"
                  className="group cursor-pointer bg-blue-600 text-white transition-transform hover:scale-105 hover:bg-blue-700 active:scale-95"
                >
                  <Link href="/signup">Get Started</Link>
                  <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative p-6"
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-gray-200 shadow-xl dark:border-gray-700">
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
              className="absolute -bottom-8 -left-8 rounded-lg border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  AI Transcription Ready
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute -top-8 -right-8 rounded-lg border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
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
