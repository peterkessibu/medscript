"use client";

import React from "react";
import Carousel from "@/components/Landing/carousel";

export default function PartnersLogo() {
  // Define partners' logo paths
  const partnerLogos = [
    "/mayo-clinic.png",
    "/cleveland-clinic.png",
    "/john-hopkins.png",
    "/mass-general.png",
    "/standford-health.png",
    "/usf-health.png",
    "/nyu-langone.png",
    "/ucla-health.png",
    "/cedars-sinai.png",
    "/mount-sinai.png",
    "/northwestern.png",
    "/duke-health.png",
    "/vanderbilt.png",
    "/penn-medicine.png",
    "/houston-methodist.png",
  ];

  return (
    <section className="flex w-full flex-col items-center justify-center py-12 md:py-16">
      <div className="container flex flex-col items-center space-y-8 px-4 text-center md:px-6">
        <h2 className="text-3xl font-bold text-slate-950">
          Trusted by Leading Healthcare Institutions across the Globe
        </h2>
      </div>

      {/* Carousel Section */}
      <Carousel images={partnerLogos} />
    </section>
  );
}
