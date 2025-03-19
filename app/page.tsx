import Header from "@/components/header";
import Footer from "@/components/footer";
import Hero from "@/components/Landing/hero";
import CTASection from "@/components/Landing/cta-section";
import Features from "@/components/Landing/features";
import Social from "@/components/Landing/socials";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-col">
        {/* Hero Section */}
        <Hero />
        {/* Key Features Section */}
        <Features />
        {/* Social Proof Section */}
        <Social />
        {/* CTA Section */}
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
