"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does the transcription service work?",
    answer:
      "Mediscript uses advanced AI to transcribe medical conversations in real-time. Simply start a session during your patient consultation, and our system will automatically transcribe and organize the information.",
  },
  {
    question: "Is Mediscript HIPAA compliant?",
    answer:
      "Yes, Mediscript is fully HIPAA compliant. We implement industry-leading security measures to ensure all patient data is encrypted and securely stored according to healthcare regulations.",
  },
  {
    question: "Can I upgrade or downgrade my plan at any time?",
    answer:
      "You can upgrade or downgrade your subscription at any time. When upgrading, you'll get immediate access to additional features. If you downgrade, the changes will take effect at the end of your current billing cycle.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer a 14-day money-back guarantee for new Pro subscriptions. If you're not satisfied with our service, contact our support team within 14 days of your initial purchase for a full refund.",
  },
  {
    question: "Is there a limit to how many transcriptions I can create?",
    answer:
      "The Free plan includes 5 AI summarizations per month. The Pro and Enterprise plans offer unlimited transcriptions and summarizations to support your daily clinical workflow.",
  },
];

export function FAQSection() {
  return (
    <div className="mx-auto max-w-3xl">
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left font-medium text-slate-800">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-slate-600">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
