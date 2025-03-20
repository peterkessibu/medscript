"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "MediScript has completely transformed my practice. I save at least an hour every day on documentation, which means more time with my patients.",
    author: "Dr. Sarah Johnson",
    title: "Family Physician",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 2,
    quote:
      "The AI-powered summaries are incredibly accurate. It's like having an assistant who understands medical terminology perfectly.",
    author: "Dr. Michael Chen",
    title: "Cardiologist",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 3,
    quote:
      "As a busy neurologist, documentation used to be my biggest pain point. MediScript has changed that completely. I can't imagine practicing without it now.",
    author: "Dr. Emily Rodriguez",
    title: "Neurologist",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 4,
    quote:
      "The time savings with MediScript are incredible. I can focus more on patient care instead of paperwork.",
    author: "Dr. James Wilson",
    title: "Internal Medicine",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 5,
    quote:
      "MediScript's accuracy in transcription has significantly reduced errors in my medical documentation.",
    author: "Dr. Lisa Martinez",
    title: "Pediatrician",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 6,
    quote:
      "I was skeptical at first, but MediScript has proven to be an essential tool in my daily practice.",
    author: "Dr. Robert Thompson",
    title: "Orthopedic Surgeon",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 7,
    quote:
      "The integration with our EHR system was seamless. MediScript saves our entire clinic countless hours each week.",
    author: "Dr. Karen Lee",
    title: "Dermatologist",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 8,
    quote:
      "My patients notice I'm more present during consultations now that I'm not constantly typing notes.",
    author: "Dr. Thomas Brown",
    title: "Psychiatrist",
    image: "/placeholder.svg?height=100&width=100",
  },
];

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [visibleCount, setVisibleCount] = useState(2);

  // Update visibleCount based on screen size
  useEffect(() => {
    const updateVisibleCount = () => {
      const newVisibleCount = window.innerWidth >= 768 ? 3 : 1;
      if (newVisibleCount !== visibleCount) {
        setVisibleCount(newVisibleCount);
        setActiveIndex((current) =>
          Math.min(current, testimonials.length - newVisibleCount),
        );
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [visibleCount]);

  // Auto-scroll
  useEffect(() => {
    if (!autoplay) return;

    const interval = setInterval(() => {
      setActiveIndex(
        (current) => (current + 1) % (testimonials.length - visibleCount + 1),
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [autoplay, visibleCount]);

  const handlePrevious = () => {
    setAutoplay(false);
    setActiveIndex((current) => Math.max(0, current - 1));
  };

  const handleNext = () => {
    setAutoplay(false);
    setActiveIndex((current) =>
      Math.min(testimonials.length - visibleCount, current + 1),
    );
  };

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${activeIndex * (100 / visibleCount)}%)`,
          }}
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`w-1/${visibleCount} flex-shrink-0 px-2`}
            >
              <Card className="h-full border shadow-md">
                <CardContent className="p-2 md:p-6">
                  <div className="flex h-full flex-col items-center space-y-3 text-center">
                    <div className="relative mb-2">
                      <Quote className="text-primary/20 absolute -top-2 -left-2 h-6 w-6" />
                      <p className="relative z-10 text-sm md:text-base">
                        {testimonial.quote}
                      </p>
                    </div>
                    <div className="mt-auto flex flex-col items-center">
                      <div className="mb-2 h-12 w-12 overflow-hidden rounded-full">
                        <Image
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.author}
                          width={60}
                          height={60}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">
                          {testimonial.author}
                        </p>
                        <p className="text-muted-foreground text-xs">
                          {testimonial.title}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full"
          onClick={handlePrevious}
          disabled={activeIndex === 0}
        >
          <ChevronLeft className="size-5" />
        </Button>
        {Array.from({ length: testimonials.length - visibleCount + 1 }).map(
          (_, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className={`size-3 rounded-full p-0 ${
                index === activeIndex ? "bg-primary" : "bg-muted-foreground/30"
              }`}
              onClick={() => {
                setAutoplay(false);
                setActiveIndex(index);
              }}
            >
              <span className="sr-only">Go to testimonial set {index + 1}</span>
            </Button>
          ),
        )}
        <Button
          variant="outline"
          size="icon"
          className="rounded-full"
          onClick={handleNext}
          disabled={activeIndex === testimonials.length - visibleCount}
        >
          <ChevronRight className="size-5" />
        </Button>
      </div>
    </div>
  );
}
