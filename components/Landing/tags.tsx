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
      className="mb-2 cursor-pointer rounded-full px-4 py-2 text-xs text-white transition-all duration-300 hover:scale-120"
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
    <div className="mx-auto max-w-6xl items-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-6 shadow-lg">
      <div className="flex flex-col-reverse items-center md:flex-row">
        <div className="relative w-full md:w-1/2">
          <div className="relative my-4 hidden h-full w-full gap-4 overflow-hidden rounded-lg shadow-xl md:block">
            <Image
              src="/image_fx_1.jpg"
              alt="Medical Concept Illustration"
              width={1200}
              height={800}
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-4 flex w-full flex-col items-center md:w-1/2">
          <h3 className="mb-4 text-xl font-semibold text-gray-900">
            Medical Specialties
          </h3>

          <div className="flex flex-wrap gap-2">
            {medicalTerms.map((term, index) => (
              <Tag
              key={index}
              text={term}
              delay={index * 0.1}
              index={index}
              />
            ))}
          </div>
          <div className="relative block w-full md:hidden md:w-1/3">
            <div className="relative my-4 h-full w-full overflow-hidden rounded-lg shadow-xl">
              <Image
                src="/image_fx_1.jpg"
                alt="Medical Concept Illustration"
                width={1200}
                height={800}
                className="object-cover"
              />
            </div>
          </div>
          {/* <div className="mx-auto mt-4 w-full items-center justify-center rounded-xl border-6 border-t border-l border-black bg-white shadow-md">
            <div className="rounded-lg border border-r border-b border-gray-500 bg-blue-100 p-4">
              <h3 className="mb-2 font-semibold text-gray-700">
                Did you know?
              </h3>
              <p className="text-sm text-gray-600">
                The human body contains approximately 60,000 miles of blood
                vessels - enough to circle the Earth 2.5 times! Additionally,
                your brain uses about 20% of your body&apos;s oxygen and blood,
                despite only making up 2% of your total body weight. Every
                minute, your heart pumps about 1.5 gallons of blood through this
                vast network.
              </p>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
