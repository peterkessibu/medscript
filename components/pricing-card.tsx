import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle } from "lucide-react";

interface PricingFeature {
  included: boolean;
  text: string;
}

interface PricingCardProps {
  title: string;
  subtitle: string;
  price: string;
  period: string;
  description: string;
  features: PricingFeature[];
  buttonText: string;
  buttonVariant: "default" | "outline" | "secondary";
  popular?: boolean;
}

export function PricingCard({
  title,
  subtitle,
  price,
  period,
  description,
  features,
  buttonText,
  buttonVariant,
  popular = false,
}: PricingCardProps) {
  return (
    <Card
      className={`flex h-full flex-col ${popular ? "relative border-blue-500 shadow-lg" : "border-slate-200"}`}
    >
      {popular && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 transform bg-blue-500 hover:bg-blue-500">
          Most Popular
        </Badge>
      )}
      <CardHeader className="pt-6 pb-8">
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-500">{subtitle}</p>
        <div className="mt-4 flex items-baseline">
          <span className="text-3xl font-bold text-slate-900">{price}</span>
          {period !== "pricing" && (
            <span className="ml-1 text-sm text-slate-500">/{period}</span>
          )}
        </div>
        <p className="mt-2 text-sm text-slate-600">{description}</p>
      </CardHeader>
      <CardContent className="flex-grow">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              {feature.included ? (
                <CheckCircle className="mr-2 h-5 w-5 flex-shrink-0 text-blue-500" />
              ) : (
                <XCircle className="mr-2 h-5 w-5 flex-shrink-0 text-slate-300" />
              )}
              <span
                className={
                  feature.included ? "text-slate-700" : "text-slate-500"
                }
              >
                {feature.text}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="pt-4 pb-6">
        <Button variant={buttonVariant} className="w-full" size="lg">
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  );
}
