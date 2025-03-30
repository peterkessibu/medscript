"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const getRandomColor = () => {
  const colors = [
    "#D32F2F", // darker red
    "#00796B", // darker teal
    "#0277BD", // darker blue
    "#EF6C00", // darker amber
    "#C62828", // darker orange-red
    "#5E35B1", // darker purple
    "#1565C0", // darker blue
    "#2E7D32", // darker green
    "#6A1B9A", // darker purple
    "#AD1457", // darker pink
    "#0277BD", // darker blue
    "#00695C", // darker teal-green
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

interface TagProps {
  text: string;
  delay: number;
  index: number;
}

const Tag: React.FC<TagProps> = ({ text, delay, index }) => {
  // Use a deterministic initial color based on the index
  const initialColors = [
    "#D32F2F", // darker red
    "#00796B", // darker teal
    "#0277BD", // darker blue
    "#EF6C00", // darker amber
    "#C62828", // darker orange-red
    "#5E35B1", // darker purple
    "#1565C0", // darker blue
    "#2E7D32", // darker green
    "#6A1B9A", // darker purple
    "#AD1457", // darker pink
    "#0277BD", // darker blue
    "#00695C", // darker teal-green
  ];

  // Consistent initial color based on index
  const initialColor = initialColors[index % initialColors.length];
  const [color, setColor] = useState(initialColor);

  useEffect(() => {
    setColor(getRandomColor());
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      className="mb-2 cursor-pointer rounded-full px-4 py-2 text-xs text-white transition-all duration-300 hover:scale-105"
      style={{ backgroundColor: color }}
    >
      {text}
    </motion.div>
  );
};

export default function Tags() {
  const medicalTerms = [
    "Cardiology",
    "Electrophysiology",
    "Orthopedics",
    "Infectious Diseases",
    "Neurology",
    "Movement Disorders",
    "Interventional Cardiology",
    "Gastroenterology",
    "Pain Management",
    "Endocrinology & Metabolism",
    "Immunology",
    "Gastrointestinal Medicine",
    "40+ more",
  ];

  return (
    <div className="relative overflow-hidden mx-auto max-w-6xl rounded-xl bg-gray-50 dark:bg-gray-900 p-6 shadow-lg">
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
          className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-400 dark:bg-purple-600 rounded-full filter blur-3xl"
        />
      </div>

      <div className="relative z-10 flex flex-col-reverse items-center md:flex-row">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full md:w-1/2"
        >
          <div className="relative my-4 hidden h-full w-full gap-4 overflow-hidden rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 md:block">
            <Image
              src="/image_fx_1.jpg"
              alt="Medical Concept Illustration"
              width={1200}
              height={800}
              className="object-cover"
            />
          </div>
        </motion.div>

        <div className="mx-4 flex w-full flex-col items-center md:w-1/2">
          <motion.h3 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4 text-xl font-semibold text-gray-900 dark:text-white"
          >
            Medical Specialties
          </motion.h3>

          <div className="flex flex-wrap gap-2">
            {medicalTerms.map((term, index) => (
              <Tag key={index} text={term} delay={index * 0.1} index={index} />
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative block w-full md:hidden md:w-1/3"
          >
            <div className="relative my-4 h-full w-full overflow-hidden rounded-lg shadow-xl border border-gray-200 dark:border-gray-700">
              <Image
                src="/image_fx_1.jpg"
                alt="Medical Concept Illustration"
                width={1200}
                height={800}
                className="object-cover"
              />
            </div>
            
            {/* Floating element */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute -bottom-4 right-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs font-medium text-gray-800 dark:text-gray-200">
                  AI-Enhanced Diagnostics
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}