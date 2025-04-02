"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function SignUpPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState({
    score: 0,
    hasMinLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecial: false,
  });

  // Password strength checker
  useEffect(() => {
    const newStrength = {
      hasMinLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecial: /[^A-Za-z0-9]/.test(password),
      score: 0,
    };

    // Calculate score (0-5)
    newStrength.score = Object.values(newStrength).filter(Boolean).length - 1;
    setStrength(newStrength);
  }, [password]);

  // Get color based on strength
  const getStrengthColor = () => {
    if (password.length === 0) return "bg-muted";
    if (strength.score < 2) return "bg-red-500";
    if (strength.score < 4) return "bg-yellow-500";
    return "bg-green-500";
  };

  // Get feedback text
  const getStrengthText = () => {
    if (password.length === 0) return "";
    if (strength.score < 2) return "Weak password";
    if (strength.score < 4) return "Moderate password";
    return "Strong password";
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1 items-center justify-center p-4">
        <Card className="mb-6 w-full max-w-md overflow-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold tracking-tight">
              Create your account
            </CardTitle>
            <CardDescription className="mt-2">
              Enter your information to get started with MediScript
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Dr. Jane Smith" />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="doctor@example.com" />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  title="Password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              <div className="bg-muted h-1 w-full overflow-hidden rounded-full">
                <div
                  className={`h-full transition-all duration-300 ${getStrengthColor()}`}
                  style={{ width: `${(strength.score / 5) * 100}%` }}
                />
              </div>
              <div className="flex justify-between">
                <p
                  className={`text-xs ${getStrengthColor().replace("bg-", "text-")}`}
                >
                  {getStrengthText()}
                </p>
                <p className="text-muted-foreground text-xs">
                  {strength.score}/5
                </p>
              </div>
              <div className="text-muted-foreground space-y-1 text-xs">
                <p
                  className={
                    strength.hasMinLength ? "text-green-500" : "text-red-500"
                  }
                >
                  ✓ 8+ characters
                </p>
                <p
                  className={
                    strength.hasUppercase ? "text-green-500" : "text-red-500"
                  }
                >
                  ✓ Uppercase letter (A-Z)
                </p>
                <p
                  className={
                    strength.hasLowercase ? "text-green-500" : "text-red-500"
                  }
                >
                  ✓ Lowercase letter (a-z)
                </p>
                <p
                  className={
                    strength.hasNumber ? "text-green-500" : "text-red-500"
                  }
                >
                  ✓ Number (0-9)
                </p>
                <p
                  className={
                    strength.hasSpecial ? "text-green-500" : "text-red-500"
                  }
                >
                  ✓ Special character (!@#$%^&*)
                </p>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="practice">Practice/Institution Name</Label>
              <Input id="practice" placeholder="City Medical Center" />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="specialty">Medical Specialty</Label>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="family-medicine">
                    Family Medicine
                  </SelectItem>
                  <SelectItem value="internal-medicine">
                    Internal Medicine
                  </SelectItem>
                  <SelectItem value="pediatrics">Pediatrics</SelectItem>
                  <SelectItem value="cardiology">Cardiology</SelectItem>
                  <SelectItem value="neurology">Neurology</SelectItem>
                  <SelectItem value="psychiatry">Psychiatry</SelectItem>
                  <SelectItem value="surgery">Surgery</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="terms" />
              <Label htmlFor="terms" className="text-sm font-normal">
                I agree to the{" "}
                <Link href="#" className="text-blue-500 hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-blue-500 hover:underline">
                  Privacy Policy
                </Link>
              </Label>
            </div>

            <Link href="/dashboard">
              <Button className="w-full">Create Account</Button>
            </Link>

            <div className="relative mt-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background text-muted-foreground px-2">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <Button variant="outline">Google</Button>
            </div>
          </CardContent>

          <CardFooter>
            <p className="text-muted-foreground w-full text-center text-sm">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-primary text-bold hover:underline"
              >
                Log in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
