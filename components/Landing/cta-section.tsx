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
      className="relative bg-gray-50 dark:bg-gray-900 py-16 md:py-24 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-800 dark:from-gray-900 dark:to-gray-800 z-0" />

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
        <div className="flex flex-col items-center space-y-6 text-center">
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
          >
            Ready to Transform Your Practice?
            <Stethoscope className="inline-block ml-2 h-8 w-8 text-blue-600 dark:text-blue-400" />
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-white max-w-[600px] text-xl"
          >
            Join thousands of healthcare professionals who are saving time and improving patient care with MediScript.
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
                className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white font-medium group transition-all duration-300"
              >
                Start Free Trial
                <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}