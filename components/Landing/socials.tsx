import React from "react";
import TestimonialCarousel from "@/components/Landing/testimonial-carousel";

export default function Social() {
  return (
    <div>
      <div className="bg-slate-800 py-16 md:py-24">
        <div className="px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Trusted by Healthcare Professionals
            </h2>
            <p className="text-muted-foreground mt-4 text-xl">
              Join thousands of medical practitioners who rely on MediScript
            </p>
          </div>

          {/* Key Metrics */}
          <div className="mb-16 grid grid-cols-2 gap-4">
            <div className="bg-background rounded-xl p-8 text-center shadow-sm">
              <p className="text-primary mb-2 text-4xl font-bold md:text-5xl">
                5,000+
              </p>
              <p className="text-muted-foreground text-lg">
                Healthcare Professionals
              </p>
            </div>
            <div className="bg-background rounded-xl p-8 text-center shadow-sm">
              <p className="text-primary mb-2 text-4xl font-bold md:text-5xl">
                2.5M+
              </p>
              <p className="text-muted-foreground text-lg">
                Patient Interactions Transcribed
              </p>
            </div>
          </div>

          {/* Testimonials */}
          <TestimonialCarousel />

          {/* Partner Logos */}
          <div className="mt-16">
            <p className="text-muted-foreground mb-8 text-center text-sm">
              TRUSTED BY LEADING MEDICAL INSTITUTIONS
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="bg-muted/30 flex h-12 w-32 items-center justify-center rounded"
                >
                  <span className="text-muted-foreground font-medium">
                    Partner {i}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
