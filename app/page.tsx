"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Hero from "@/components/Landing/hero";
import CTASection from "@/components/Landing/cta-section";
// import PricingPage from "@/components/Landing/pricing";
import Features from "@/components/Landing/features";
import Social from "@/components/Landing/socials";
import Tags from "@/components/Landing/tags";
import PartnersLogo from "@/components/Landing/partners-logo";
import TestimonialCarousel from "@/components/Landing/testimonial-carousel";
import Loading from "@/components/loading";

export default function LandingPage() {
  const isLoading = false;

  if (isLoading) {
    return <Loading />;
  }
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-col">
        {/* Hero Section */}
        <Hero />
        {/* Tags */}
        <Tags />
        {/* Key Features Section */}
        <Features />
        {/* Pricing Section */}
        {/* <PricingPage /> */}
        {/* Social Proof Section */}
        <Social />
        {/* Partners */}
        <PartnersLogo />
        <TestimonialCarousel />
        {/* CTA Section */}
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
