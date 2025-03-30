"use client";
import { motion } from "framer-motion";
import { Languages, BrainCog, Shield } from "lucide-react";
import Image from "next/image";

export default function Features() {
  return (
    <div
      id="features"
      className="relative overflow-hidden bg-gray-50 dark:bg-gray-900 py-16 md:py-24"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#c7e2eb] to-white dark:from-gray-800 dark:to-gray-900 z-0" />

      {/* Animated circles */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 2 }}
          className="absolute top-40 right-20 w-64 h-64 bg-blue-400 dark:bg-blue-600 rounded-full filter blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-40 left-20 w-80 h-80 bg-purple-400 dark:bg-purple-600 rounded-full filter blur-3xl"
        />
      </div>

      <div className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-gray-900 dark:text-white">
            Powerful Features for Healthcare Professionals
          </h2>
          <p className="mx-auto mt-4 max-w-[800px] text-xl text-gray-600 dark:text-gray-300">
            Designed to streamline your workflow and improve patient care with
            MediScript
          </p>
        </motion.div>

        <div className="mx-4 mt-12 flex flex-col items-center justify-center lg:flex-row lg:gap-8">
          {/* Features on the left */}
          <div className="w-full lg:w-1/3">
            <div className="space-y-6">
              {/* Feature 0 */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-start rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mr-4 flex flex-col text-lg font-[900] text-amber-800 dark:text-amber-400">
                  <span>S</span>
                  <span>O</span>
                  <span>A</span>
                  <span>P</span>
                </div>
                <div className="text-left">
                  <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">SOAP Transcription</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">
                    Streamline your documentation with our S-O-A-P format that
                    automatically organizes patient notes into Subjective
                    observations, Objective findings, Assessment details, and
                    treatment Plans.
                  </p>
                </div>
              </motion.div>
              
              {/* Feature 1 */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-start rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mr-4">
                  <Languages className="size-8 text-cyan-700 dark:text-cyan-400" />
                </div>
                <div className="text-left">
                  <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">
                    Real-time Transcription and Translation
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">
                    Capture every detail of patient interactions as they happen.
                  </p>
                </div>
              </motion.div>

              {/* Feature 2 */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-start rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mr-4">
                  <BrainCog className="size-8 text-green-700 dark:text-green-400" />
                </div>
                <div className="text-left">
                  <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">
                    Intelligent Summarization
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">
                    AI-powered summaries that highlight key medical information.
                  </p>
                </div>
              </motion.div>

              {/* Feature 3 */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-start rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mr-4">
                  <Shield className="size-8 text-fuchsia-700 dark:text-fuchsia-400" />
                </div>
                <div className="text-left">
                  <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">
                    Secure & Compliant
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">
                    HIPAA-compliant platform designed for healthcare privacy
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Image on the right */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="my-6 w-full md:w-2/3 relative"
          >
            <div className="rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <Image
                src="/image_fx_3.jpg"
                alt="Medical dashboard interface"
                width={1200}
                height={800}
                className="h-auto w-full object-cover"
              />
            </div>
            
            {/* Floating elements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  Advanced Analytics
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  EHR Integration
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}