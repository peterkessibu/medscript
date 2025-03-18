import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export default function CTASECTION() {
  return (
    <div className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Ready to Transform Your Practice?
          </h2>
          <p className="text-xl max-w-[600px] text-primary-foreground/80">
            Join thousands of healthcare professionals who are saving time and
            improving patient care with MediScript.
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
    </div>
  );
}
