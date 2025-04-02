"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";

export function PricingToggle() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center space-x-2">
        <span
          className={`text-sm ${!isYearly ? "font-medium text-slate-900" : "text-slate-500"}`}
        >
          Monthly Billing
        </span>
        <Switch
          checked={isYearly}
          onCheckedChange={setIsYearly}
          id="billing-toggle"
        />
        <div className="flex items-center">
          <span
            className={`text-sm ${isYearly ? "font-medium text-slate-900" : "text-slate-500"}`}
          >
            Yearly Billing
          </span>
          {isYearly && (
            <span className="ml-2 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
              Save 20%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
