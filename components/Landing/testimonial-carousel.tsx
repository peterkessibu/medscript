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
];

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoplay]);

  const handlePrevious = () => {
    setAutoplay(false);
    setActiveIndex(
      (current) => (current - 1 + testimonials.length) % testimonials.length,
    );
  };

  const handleNext = () => {
    setAutoplay(false);
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className={`flex transition-transform duration-500 ease-in-out -translate-x-[${activeIndex * 100}%]`}
        >
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
              <Card className="border-none shadow-md">
                <CardContent className="p-6 md:p-8">
                  <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="relative mb-2">
                      <Quote className="text-primary/20 absolute -top-4 -left-4 h-10 w-10" />
                      <p className="relative z-10 text-lg">
                        {testimonial.quote}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-col items-center">
                      <div className="mb-3 h-16 w-16 overflow-hidden rounded-full">
                        <Image
                          src={testimonial.image || "/placeholder.svg"}
                          width={100}
                          height={100}
                          alt={testimonial.author}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold">{testimonial.author}</p>
                        <p className="text-muted-foreground text-sm">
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
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="sr-only">Previous testimonial</span>
        </Button>
        {testimonials.map((_, index) => (
          <Button
            key={index}
            variant="ghost"
            size="sm"
            className={`h-2 w-2 rounded-full p-0 ${index === activeIndex ? "bg-primary" : "bg-muted-foreground/30"}`}
            onClick={() => {
              setAutoplay(false);
              setActiveIndex(index);
            }}
          >
            <span className="sr-only">Go to testimonial {index + 1}</span>
          </Button>
        ))}
        <Button
          variant="outline"
          size="icon"
          className="rounded-full"
          onClick={handleNext}
        >
          <ChevronRight className="h-4 w-4" />
          <span className="sr-only">Next testimonial</span>
        </Button>
      </div>
    </div>
  );
}
