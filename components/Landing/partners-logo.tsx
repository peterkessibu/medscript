"use client";
import React from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export default function PartnersLogo() {
  // Define partners with their names and image paths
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
  ];

  // Initialize Embla Carousel with autoplay at 0.5s (500ms)
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      slidesToScroll: 1,
      align: "start",
    },
    [Autoplay({ delay: 2000, stopOnInteraction: false })],
  );

  return (
    <div>
      <div className="my-8 bg-gradient-to-t from-[#b4e1f0] to-[#c2e1eb] py-16 md:py-24">
        <p className="text-primary mb-8 text-center text-sxl font-bold">
          Trusted by Leading Healthcare Institutions across the Globe
        </p>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="bg-muted/30 mx-4 flex size-30 w-1/4 flex-none items-center justify-center rounded-full p-4"
              >
                <Image
                  src={partner.imagePath}
                  alt={partner.name}
                  width={96}
                  height={36}
                  className="object-contain"
                />
                <span className="text-muted-foreground font-medium">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
