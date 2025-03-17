import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import TestimonialCarousel from "@/components/testimonial-carousel"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#E6F3F7] to-white py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-primary">
                  Transform Your Patient Interactions with MediScript
                </h1>
                <p className="text-muted-foreground md:text-xl max-w-[600px]">
                  Real-time medical transcription and intelligent note-taking for healthcare professionals
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button size="lg" className="font-medium">
                    Start Free Trial
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button size="lg" variant="outline" className="font-medium">
                    Schedule a Demo
                  </Button>
                </div>
              </div>
              <div className="relative h-[400px] w-full rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/placeholder.svg?height=800&width=1200"
                  alt="Healthcare professional using MediScript"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Powerful Features for Healthcare Professionals
              </h2>
              <p className="mt-4 text-xl text-muted-foreground max-w-[800px] mx-auto">
                Designed to streamline your workflow and improve patient care
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M2 12h5"></path>
                    <path d="M9 12h5"></path>
                    <path d="M16 12h6"></path>
                    <path d="M3 5h4"></path>
                    <path d="M10 5h4"></path>
                    <path d="M17 5h4"></path>
                    <path d="M3 19h4"></path>
                    <path d="M10 19h4"></path>
                    <path d="M17 19h4"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Real-time Transcription</h3>
                <p className="text-muted-foreground">Capture every detail of patient interactions as they happen</p>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M14 3v4a1 1 0 0 0 1 1h4"></path>
                    <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z"></path>
                    <path d="M9 9h1"></path>
                    <path d="M9 13h6"></path>
                    <path d="M9 17h6"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Intelligent Summarization</h3>
                <p className="text-muted-foreground">AI-powered summaries that highlight key medical information</p>
              </div>

              {/* Feature 3 */}
              <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
                    <path d="M7 12h10"></path>
                    <path d="M12 7v10"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Secure & Compliant</h3>
                <p className="text-muted-foreground">HIPAA-compliant platform designed for healthcare privacy</p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Trusted by Healthcare Professionals</h2>
              <p className="mt-4 text-xl text-muted-foreground">
                Join thousands of medical practitioners who rely on MediScript
              </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4 mb-16">
              <div className="bg-background rounded-xl p-8 text-center shadow-sm">
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">5,000+</p>
                <p className="text-lg text-muted-foreground">Healthcare Professionals</p>
              </div>
              <div className="bg-background rounded-xl p-8 text-center shadow-sm">
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">2.5M+</p>
                <p className="text-lg text-muted-foreground">Patient Interactions Transcribed</p>
              </div>
            </div>

            {/* Testimonials */}
            <TestimonialCarousel />

            {/* Partner Logos */}
            <div className="mt-16">
              <p className="text-center text-sm text-muted-foreground mb-8">TRUSTED BY LEADING MEDICAL INSTITUTIONS</p>
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-12 w-32 bg-muted/30 rounded flex items-center justify-center">
                    <span className="text-muted-foreground font-medium">Partner {i}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Ready to Transform Your Practice?
              </h2>
              <p className="text-xl max-w-[600px] text-primary-foreground/80">
                Join thousands of healthcare professionals who are saving time and improving patient care with
                MediScript.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button size="lg" variant="secondary" className="font-medium">
                  Start Free Trial
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-medium"
                >
                  Schedule a Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

