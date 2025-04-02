import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BillingToggle } from "@/components/billing-toggle";

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  const calculateYearlyPrice = (monthlyPrice: number) => {
    return (monthlyPrice * 12 * 0.8).toFixed(2);
  };

  return (
    <div id="pricing" className="min-h-screen overflow-hidden py-16 md:py-24">
      {/* Background gradient - scoped to this page */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-30" />
      {/* Animated circles - scoped to this page */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-20 right-32 h-64 w-64 rounded-full bg-blue-100 blur-3xl filter" />
        <div className="absolute bottom-20 left-32 h-80 w-80 rounded-full bg-purple-100 blur-3xl filter" />
      </div>
      <div className="container mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Simple & Transparent Pricing for Every Medical Professional
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-600">
            Choose a plan that fits your needs. Upgrade anytime.
          </p>
        </div>

        {/* Pricing Toggle */}
        <div className="mb-12 flex items-center justify-center">
          <BillingToggle onToggle={setIsYearly} />
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {/* Free Plan */}
          <PricingCard
            title="Free"
            description="For Beginners"
            price="$0"
            period={isYearly ? "year" : "month"}
            features={[
              { name: "Basic Live Transcription", included: true },
              {
                name: "Limited AI Summarization (10 per month)",
                included: true,
              },
              { name: "Advanced Medical Summaries", included: false },
              { name: "Team Collaboration", included: false },
            ]}
            ctaText="Get Started for Free"
            ctaVariant="outline"
          />

          {/* Pro Plan */}
          <PricingCard
            title="Pro"
            description="For Individual Medical Professionals"
            price={isYearly ? `$${calculateYearlyPrice(19.99)}` : "$19.99"}
            period={isYearly ? "year" : "month"}
            features={[
              { name: "Unlimited Live Transcriptions", included: true },
              { name: "AI-Powered Summaries", included: true },
              { name: "Medical Note Formatting (SOAP, etc.)", included: true },
              { name: "HIPAA-Compliant Security", included: true },
              { name: "Team Collaboration", included: false },
            ]}
            ctaText="Start Pro Plan"
            ctaVariant="default"
            highlighted={true}
          />

          {/* Enterprise Plan */}
          <PricingCard
            title="Enterprise"
            description="For Clinics & Hospitals"
            price="Custom"
            period="pricing"
            features={[
              { name: "All Pro Features", included: true },
              { name: "Multi-User Access & Collaboration", included: true },
              {
                name: "Dedicated Support & Custom API Integration",
                included: true,
              },
              { name: "Enterprise-Level Data Security", included: true },
            ]}
            ctaText="Contact Us"
            ctaVariant="secondary"
          />
        </div>

        {/* Trust Signals */}
        <div className="mt-16 text-center">
          <p className="mb-4 text-gray-600">
            Trusted by thousands of medical professionals
          </p>
          <div className="flex justify-center space-x-6">
            <div className="text-gray-400">HIPAA Compliant</div>
            <div className="text-gray-400">Secure Transactions</div>
            <div className="text-gray-400">24/7 Support</div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PricingCardProps {
  title: string;
  description: string;
  price: string;
  period: string;
  features: { name: string; included: boolean }[];
  ctaText: string;
  ctaVariant: "default" | "outline" | "secondary";
  highlighted?: boolean;
}

function PricingCard({
  title,
  description,
  price,
  period,
  features,
  ctaText,
  ctaVariant,
  highlighted = false,
}: PricingCardProps) {
  return (
    <Card
      className={`flex h-full flex-col ${highlighted ? "scale-105 border-gray-600 shadow-xl" : "border-gray-200"}`}
    >
      <CardHeader className={highlighted ? "bg-blue-50" : ""}>
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="mb-6">
          <span className="text-3xl font-bold">{price}</span>
          {period !== "pricing" && (
            <span className="ml-1 text-gray-500">/{period}</span>
          )}
        </div>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              {feature.included ? (
                <Check className="mr-2 h-5 w-5 shrink-0 text-emerald-500" />
              ) : (
                <X className="mr-2 h-5 w-5 shrink-0 text-red-500" />
              )}
              <span
                className={feature.included ? "text-gray-700" : "text-gray-400"}
              >
                {feature.name}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button variant={ctaVariant} className="w-full">
          {ctaText}
        </Button>
      </CardFooter>
    </Card>
  );
}
