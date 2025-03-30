"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";

export default function CTASECTION() {
  // Animation variants from Navbar and Hero
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
      className="relative overflow-hidden bg-gray-50 py-16 md:py-24 dark:bg-gray-900"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-indigo-700 to-purple-800 dark:from-gray-900 dark:to-gray-800" />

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
        <div className="flex flex-col items-center space-y-6 text-center">
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Ready to Transform Your Practice?
            <Stethoscope className="ml-2 inline-block size-16 text-white" />
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="max-w-[600px] text-xl text-white"
          >
            Join thousands of healthcare professionals who are saving time and
            improving patient care with MediScript.
          </motion.p>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center"
          >
            <Link href="/dashboard">
              <Button
                size="lg"
                className="group cursor-pointer bg-white font-medium text-blue-500 transition-all duration-300 hover:scale-105 hover:bg-blue-500 hover:text-white dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-white"
              >
                Start Free Trial
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
