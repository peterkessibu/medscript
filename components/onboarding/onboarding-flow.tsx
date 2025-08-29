"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void;
  onSkip?: () => void;
}

interface OnboardingData {
  userType: string;
  specialty: string[];
  experience: string;
  practice: string;
}

export default function OnboardingFlow({
  onComplete,
}: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<OnboardingData>({
    userType: "",
    specialty: [],
    experience: "",
    practice: "",
  });

  const steps = [
    {
      id: 0,
      title: "I am a:",
      subtitle: "Tell us about your role",
      options: [
        { id: "doctor", label: "Doctor", description: "Licensed physician" },
        {
          id: "nurse",
          label: "Nurse",
          description: "Registered nurse or nurse practitioner",
        },
        {
          id: "medical-student",
          label: "Medical Student",
          description: "Currently studying medicine",
        },
        {
          id: "resident",
          label: "Resident",
          description: "Medical residency program",
        },
        {
          id: "other",
          label: "Other",
          description: "Other healthcare professional",
        },
      ],
      field: "userType" as keyof OnboardingData,
      multiSelect: false,
    },
    {
      id: 1,
      title: "What's your specialty?",
      subtitle: "Select one or more specialties that apply to you",
      options: [
        {
          id: "family-medicine",
          label: "Family Medicine",
          description: "Primary care for all ages",
        },
        {
          id: "internal-medicine",
          label: "Internal Medicine",
          description: "Adult disease prevention and treatment",
        },
        {
          id: "pediatrics",
          label: "Pediatrics",
          description: "Medical care for children",
        },
        {
          id: "emergency-medicine",
          label: "Emergency Medicine",
          description: "Urgent and emergency care",
        },
        {
          id: "cardiology",
          label: "Cardiology",
          description: "Heart and cardiovascular system",
        },
        {
          id: "neurology",
          label: "Neurology",
          description: "Nervous system disorders",
        },
        {
          id: "psychiatry",
          label: "Psychiatry",
          description: "Mental health and disorders",
        },
        { id: "surgery", label: "Surgery", description: "Surgical procedures" },
        { id: "other", label: "Other", description: "Other medical specialty" },
      ],
      field: "specialty" as keyof OnboardingData,
      multiSelect: true,
    },
  ];

  const handleOptionSelect = (value: string) => {
    const currentField = steps[currentStep].field;
    const isMultiSelect = steps[currentStep].multiSelect;

    if (isMultiSelect && currentField === "specialty") {
      setFormData((prev) => {
        const currentSpecialties = prev.specialty;
        const isSelected = currentSpecialties.includes(value);

        return {
          ...prev,
          specialty: isSelected
            ? currentSpecialties.filter((item) => item !== value)
            : [...currentSpecialties, value],
        };
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        [currentField]: value,
      }));
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepComplete = () => {
    const currentField = steps[currentStep].field;
    const isMultiSelect = steps[currentStep].multiSelect;

    if (isMultiSelect && currentField === "specialty") {
      return formData.specialty.length > 0;
    }

    return formData[currentField] !== "";
  };

  const currentStepData = steps[currentStep];
  const selectedValue = formData[currentStepData.field];
  const isMultiSelect = currentStepData.multiSelect;

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="mx-auto w-full max-w-2xl bg-white shadow-xl">
        <CardContent className="p-8">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <span className="text-sm font-bold text-white">M</span>
              </div>
              <span className="text-xl font-bold text-blue-800">
                MediScript
              </span>
            </div>
            <div className="mb-6 flex items-center justify-center gap-4 text-sm text-gray-600">
              <span>
                Step {currentStep + 1} of {steps.length}
              </span>
              <Progress
                value={((currentStep + 1) / steps.length) * 100}
                className="w-32 bg-blue-600"
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="mb-8">
            <h2 className="mb-2 text-center text-2xl font-bold text-gray-800">
              {currentStepData.title}
            </h2>
            <p className="mb-8 text-center text-gray-600">
              {currentStepData.subtitle}
            </p>

            {/* Options */}
            <div className="space-y-3">
              {currentStepData.options.map((option) => {
                const isSelected = isMultiSelect
                  ? (selectedValue as string[]).includes(option.id)
                  : selectedValue === option.id;

                return (
                  <div key={option.id} className="relative">
                    <input
                      type={isMultiSelect ? "checkbox" : "radio"}
                      id={option.id}
                      name={`step-${currentStep}`}
                      value={option.id}
                      checked={isSelected}
                      onChange={(e) => handleOptionSelect(e.target.value)}
                      className="peer sr-only"
                    />
                    <label
                      htmlFor={option.id}
                      className="flex cursor-pointer items-center rounded-lg border-2 border-gray-200 p-4 transition-all peer-checked:border-blue-500 peer-checked:bg-blue-50 hover:border-blue-300 hover:bg-blue-50"
                    >
                      <div
                        className={`mr-4 flex h-5 w-5 items-center justify-center border-2 border-gray-300 peer-checked:border-blue-500 peer-checked:bg-blue-500 ${isMultiSelect ? "rounded" : "rounded-full"}`}
                      >
                        {isMultiSelect ? (
                          <div className="h-2 w-2 rounded-sm bg-white opacity-0 peer-checked:bg-blue-500"></div>
                        ) : (
                          <div className="h-2 w-2 rounded-full bg-white opacity-0 peer-checked:bg-blue-500"></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-800">
                          {option.label}
                        </div>
                        <div className="text-sm text-gray-600">
                          {option.description}
                        </div>
                      </div>
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>

            <div className="flex items-center gap-3">
              <Button
                onClick={handleNext}
                disabled={!isStepComplete()}
                className="flex items-center gap-2 bg-blue-600 px-6 text-white hover:bg-blue-700"
              >
                {currentStep === steps.length - 1 ? "Complete" : "Next"}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
