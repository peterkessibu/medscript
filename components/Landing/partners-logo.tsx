"use client";
import React from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export default function PartnersLogo() {
  // Define original partners
  const partners = [
    {
      id: 1,
      name: "Mayo Clinic",
      imagePath: "/images/partners/mayo-clinic.png",
    },
    {
      id: 2,
      name: "Cleveland Clinic",
      imagePath: "/images/partners/cleveland-clinic.png",
    },
    {
      id: 3,
      name: "Johns Hopkins",
      imagePath: "/images/partners/johns-hopkins.png",
    },
    {
      id: 4,
      name: "Mass General",
      imagePath: "/images/partners/mass-general.png",
    },
    {
      id: 5,
      name: "Stanford Health",
      imagePath: "/images/partners/stanford-health.png",
    },
    {
      id: 6,
      name: "UCSF Medical Center",
      imagePath: "/images/partners/ucsf-medical.png",
    },
    {
      id: 7,
      name: "NYU Langone",
      imagePath: "/images/partners/nyu-langone.png",
    },
    {
      id: 8,
      name: "UCLA Health",
      imagePath: "/images/partners/ucla-health.png",
    },
    {
      id: 9,
      name: "Cedars-Sinai",
      imagePath: "/images/partners/cedars-sinai.png",
    },
    {
      id: 10,
      name: "Mount Sinai",
      imagePath: "/images/partners/mount-sinai.png",
    },
    {
      id: 11,
      name: "Northwestern Medicine",
      imagePath: "/images/partners/northwestern.png",
    },
    {
      id: 12,
      name: "Duke Health",
      imagePath: "/images/partners/duke-health.png",
    },
    {
      id: 13,
      name: "Vanderbilt Health",
      imagePath: "/images/partners/vanderbilt.png",
    },
    {
      id: 14,
      name: "Penn Medicine",
      imagePath: "/images/partners/penn-medicine.png",
    },
    {
      id: 15,
      name: "Houston Methodist",
      imagePath: "/images/partners/houston-methodist.png",
    },
  ];

  // Extend to 15 partners
  const allPartners = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    name: partners[i % 5].name,
    imagePath: partners[i % 5].imagePath,
  }));

  // Initialize Embla Carousel with autoplay at 0 delay
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      slidesToScroll: 1,
      align: "start",
    },
    [Autoplay({ delay: 900, stopOnInteraction: true })],
  );

  return (
    <div className="flex w-full justify-center">
      <div className="w-4/5 py-16 md:py-24">
        <p className="mb-8 text-center text-3xl font-bold text-slate-950">
          Trusted by Leading Healthcare Institutions across the Globe
        </p>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {allPartners.map((partner) => (
              <div
                key={partner.id}
                className="mx-4 flex size-30 items-center justify-center rounded-full p-4"
              >
                <Image
                  src={partner.imagePath}
                  alt={partner.name}
                  width={60}
                  height={60}
                  className="object-contain grayscale"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
