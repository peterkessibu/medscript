import React from "react";
import Image from "next/image";
import TestimonialCarousel from "@/components/Landing/testimonial-carousel";

export default function Social() {
  return (
    <div>
      <div className="bg-[#fbfeff] py-16 md:py-24">
        <div>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Trusted by Healthcare Professionals
            </h2>
            <p className="text-muted-foreground mt-4 text-xl">
              Join thousands of medical practitioners who rely on MediScript
            </p>
          </div>

          {/* Image */}
          <div className="relative mx-4 mb-12">
            <div className="relative flex justify-center">
              <Image
                src="/image_fx_4.jpg"
                width={1200}
                height={800}
                alt="Healthcare professional using MediScript"
                className="h-full w-full rounded-xl shadow-lg"
              />
              {/* Overlay */}
              <div className="absolute inset-0 z-10 rounded-xl bg-gradient-to-t from-[#367e96] to-white opacity-50"></div>
              {/* Metrics positioned on top of the image */}
              <div className="absolute right-0 bottom-0 left-0 z-20 hidden justify-center pb-6 md:flex">
                <div className="grid w-full max-w-5xl grid-cols-3 gap-4 px-4">
                  <div className="rounded-xl p-6 text-center shadow-md backdrop-blur-sm">
                    <p className="mb-2 text-4xl font-bold text-white">5,000+</p>
                    <p className="text-lg text-white">
                      Healthcare Professionals using MediScript
                    </p>
                  </div>
                  <div className="rounded-xl p-6 text-center shadow-md backdrop-blur-sm">
                    <p className="mb-2 text-4xl font-bold text-white">2.5M+</p>
                    <p className="text-lg text-white">
                      Patient Interactions Transcribed
                    </p>
                  </div>
                  <div className="rounded-xl p-6 text-center shadow-md backdrop-blur-sm">
                    <p className="mb-2 text-4xl font-bold text-white">60+</p>
                    <p className="text-lg text-white">
                      Hospitals and Clinics across the globe
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="m-4 grid grid-cols-3 gap-4 md:hidden">
              <div className="bg-background rounded-xl p-2 text-left shadow-sm">
                <p className="mb-2 text-base font-bold">5,000+</p>
                <p className="text-xs">
                  Healthcare Professionals using MediScript
                </p>
              </div>
              <div className="bg-background rounded-xl p-2 text-center shadow-sm">
                <p className="mb-2 text-base font-bold">2.5M+</p>
                <p className="text-xs">Patient Interactions Transcribed</p>
              </div>
              <div className="bg-background rounded-xl p-2 text-center shadow-sm">
                <p className="mb-2 text-base font-bold">60+</p>
                <p className="text-xs">Hospitals and Clinics Hospitals</p>
              </div>
            </div>
          </div>
          {/* Testimonials */}
          <TestimonialCarousel />
        </div>
      </div>
    </div>
  );
}
