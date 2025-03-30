"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    quote:
      "MediScript has completely transformed my practice. I save at least an hour every day on documentation, which means more time with my patients.",
    author: "Dr. Sarah Johnson",
    title: "Family Physician",
    image: "/image.png",
  },
  {
    id: 2,
    quote:
      "The AI-powered summaries are incredibly accurate. It's like having an assistant who understands medical terminology perfectly.",
    author: "Dr. Michael Chen",
    title: "Cardiologist",
    image: "/image.png",
  },
  {
    id: 3,
    quote:
      "As a busy neurologist, documentation used to be my biggest pain point. MediScript has changed that completely.",
    author: "Dr. Emily Rodriguez",
    title: "Neurologist",
    image: "/image.png",
  },
  {
    id: 4,
    quote:
      "The time savings with MediScript are incredible. I can focus more on patient care instead of paperwork.",
    author: "Dr. James Wilson",
    title: "Internal Medicine",
    image: "/image.png",
  },
  {
    id: 5,
    quote:
      "MediScript's accuracy in transcription has significantly reduced errors in my medical documentation.",
    author: "Dr. Lisa Martinez",
    title: "Pediatrician",
    image: "/image.png",
  },
  {
    id: 6,
    quote:
      "I was skeptical at first, but MediScript has proven to be an essential tool in my daily practice.",
    author: "Dr. Robert Thompson",
    title: "Orthopedic Surgeon",
    image: "/image.png",
  },
  {
    id: 7,
    quote:
      "The integration with our EHR system was seamless. MediScript saves our entire clinic countless hours each week.",
    author: "Dr. Karen Lee",
    title: "Dermatologist",
    image: "/image.png",
  },
  {
    id: 8,
    quote:
      "My patients notice I'm more present during consultations now that I'm not constantly typing notes.",
    author: "Dr. Thomas Brown",
    title: "Psychiatrist",
    image: "/image.png",
  },
];

export default function TestimonialCarousel() {
  return (
    <div className="relative mx-auto max-w-full px-4 py-8 md:max-w-3xl">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          What Our Clients Say
        </h2>
        <p className="text-muted-foreground mt-4 text-xl">
          Hear from healthcare professionals who have transformed their
          documentation process with MediScript.
        </p>
      </div>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: true }}
        className="mb-4 w-full"
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial.id}>
            <Card className="mx-auto mb-4 h-full max-w-lg border shadow-xl">
              <CardContent className="p-6">
                <div className="flex h-full flex-col items-center space-y-4 text-center">
                  <div className="relative mb-4">
                    <Quote className="absolute -top-2 -left-2 h-8 w-8 text-blue-200" />
                    <p className="relative z-10 text-lg">{testimonial.quote}</p>
                  </div>
                  <div className="mt-auto flex flex-col items-center">
                    <div className="mb-2 h-16 w-16 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.author}
                        width={80}
                        height={80}
                        className="h-full w-full rounded-full object-cover grayscale"
                      />
                    </div>
                    <div>
                      <p className="text-lg font-semibold">
                        {testimonial.author}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
