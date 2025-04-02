"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface BillingToggleProps {
  onToggle: (isYearly: boolean) => void;
}

export function BillingToggle({ onToggle }: BillingToggleProps) {
  const [isYearly, setIsYearly] = useState(false);

  const handleToggle = (checked: boolean) => {
    setIsYearly(checked);
    onToggle(checked);
  };

  return (
    <div className="flex items-center space-x-2">
      <span
        className={`text-sm ${!isYearly ? "font-medium text-gray-900" : "text-gray-500"}`}
      >
        Monthly
      </span>
      <Switch
        id="billing-toggle"
        checked={isYearly}
        onCheckedChange={handleToggle}
      />
      <Label
        htmlFor="billing-toggle"
        className={`text-sm ${isYearly ? "font-medium text-gray-900" : "text-gray-500"}`}
      >
        Yearly <span className="ml-1 text-emerald-500">(Save 20%)</span>
      </Label>
    </div>
  );
}
