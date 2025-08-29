"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/use-Auth";
import {
  Stethoscope,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Building,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import OnboardingFlow from "@/components/onboarding/onboarding-flow";

interface OnboardingData {
  userType: string;
  specialty: string;
  experience: string;
  practice: string;
}

export default function SignupPage() {
  const [step, setStep] = useState<"signup" | "onboarding">("signup");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    practice: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signupWithEmail, loginWithGoogle, updateUserProfile } = useAuth();
  const router = useRouter();

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const calculatePasswordStrength = (password: string): number => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    return Math.min(strength, 3);
  };

  const passwordStrength = calculatePasswordStrength(formData.password);
  const strengthClasses = [
    "w-0",
    "w-1/3 bg-red-500",
    "w-2/3 bg-yellow-500",
    "w-full bg-green-500",
  ];

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await signupWithEmail(
        formData.email,
        formData.password,
        formData.name,
        formData.practice,
      );
      toast.success("Account created successfully!");
      setStep("onboarding");
    } catch (error) {
      console.log(error || "Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsLoading(true);

    try {
      await loginWithGoogle();
      toast.success("Welcome to MediScript!");
      setStep("onboarding");
    } catch (error) {
      console.log(error || "Google signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOnboardingComplete = async (onboardingData: OnboardingData) => {
    try {
      await updateUserProfile({
        specialty: onboardingData.specialty,
        onboardingCompleted: true,
      });
      toast.success("Setup complete! Welcome to MediScript!");
      router.push("/dashboard");
    } catch (error) {
      console.log("Error completing setup. Please try again.", error);
    }
  };

  const handleOnboardingSkip = async () => {
    try {
      await updateUserProfile({
        onboardingCompleted: true,
      });
      router.push("/dashboard");
    } catch (error) {
      console.log("Error skipping setup. Please try again.", error);
    }
  };

  if (step === "onboarding") {
    return (
      <OnboardingFlow
        onComplete={(data) => {
          handleOnboardingComplete({
            ...data,
            specialty: Array.isArray(data.specialty)
              ? data.specialty.join(", ")
              : data.specialty,
          });
        }}
        onSkip={handleOnboardingSkip}
      />
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-8 ">
        <div className="w-full max-w-md">
          {/* Logo for mobile */}
          <div className="mb-8 text-center lg:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-2xl font-bold text-blue-600"
            >
              <Stethoscope className="h-6 w-6" />
              MediScript
            </Link>
          </div>

          <div className="mb-8 text-center">
            <h2 className="mb-2 text-3xl font-bold text-gray-900">
              Create your account
            </h2>
            <p className="text-gray-600">
              Join thousands of healthcare professionals using MediScript
            </p>
          </div>

          {/* Google Signup */}
          <Button
            onClick={handleGoogleSignup}
            disabled={isLoading}
            variant="outline"
            className="mb-6 h-12 w-full border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </Button>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500">
                Or continue with email
              </span>
            </div>
          </div>

          {/* Email Signup Form */}
          <form onSubmit={handleEmailSignup} className="space-y-6">
            <div>
              <Label
                htmlFor="name"
                className="text-sm font-medium text-gray-700"
              >
                Full Name
              </Label>
              <div className="relative mt-1">
                <User className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Dr. Jane Smith"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="h-12 pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email address
              </Label>
              <div className="relative mt-1">
                <Mail className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="doctor@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="h-12 pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Password
              </Label>
              <div className="relative mt-1">
                <Lock className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  className="h-12 pr-10 pl-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 transform text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              <div className="mt-2">
                <div className="h-1 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className={`h-full transition-all duration-300 ${strengthClasses[passwordStrength]}`}
                  />
                </div>
                <p className="mt-1 text-xs text-gray-600">
                  Use 8+ characters with a mix of letters, numbers & symbols
                </p>
              </div>
            </div>

            <div>
              <Label
                htmlFor="practice"
                className="text-sm font-medium text-gray-700"
              >
                Practice/Institution Name
              </Label>
              <div className="relative mt-1">
                <Building className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
                <Input
                  id="practice"
                  type="text"
                  placeholder="City Medical Center"
                  value={formData.practice}
                  onChange={(e) =>
                    handleInputChange("practice", e.target.value)
                  }
                  className="h-12 pl-10"
                  required
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) =>
                  setAgreedToTerms(checked === true)
                }
                required
              />
              <Label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="text-blue-600 hover:text-blue-500"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-blue-600 hover:text-blue-500"
                >
                  Privacy Policy
                </Link>
              </Label>
            </div>

            <Button
              type="submit"
              disabled={isLoading || !agreedToTerms}
              className="h-12 w-full bg-blue-600 font-medium text-white hover:bg-blue-700"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                  Creating account...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Create account
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-blue-600 hover:text-blue-500"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
  );
}
