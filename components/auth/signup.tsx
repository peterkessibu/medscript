"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type SignUpModalProps = {
  isOpen: boolean;
  onClose: () => void;
  showTrigger?: boolean;
  onSwitchToLogin?: () => void; // Add this prop
};

export default function SignUpModal({
  isOpen,
  onClose,
  showTrigger = false,
  onSwitchToLogin,
}: SignUpModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [practice, setPractice] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle signup logic here
    console.log("Signup attempt with:", {
      name,
      email,
      password,
      practice,
      specialty,
      agreedToTerms,
    });
    // If successful, close modal
    // onClose();
  };

  // Simple password strength calculation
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

  const passwordStrength = calculatePasswordStrength(password);
  const strengthClasses = [
    "w-0", // Empty
    "w-1/3 bg-red-500", // Weak
    "w-2/3 bg-yellow-500", // Medium
    "w-full bg-green-500", // Strong
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {showTrigger && (
        <DialogTrigger asChild>
          <Button>Sign Up</Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary"
              >
                <path d="M8 2h8"></path>
                <path d="M12 14v7"></path>
                <path d="M12 14a2 2 0 0 0 2-2V6H10v6a2 2 0 0 0 2 2Z"></path>
              </svg>
              <span className="font-bold text-xl">MediScript</span>
            </Link>
          </div>
          <DialogTitle className="text-2xl font-bold tracking-tight">
            Create your account
          </DialogTitle>
          <DialogDescription className="mt-2">
            Enter your information to get started with MediScript
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="Dr. Jane Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="doctor@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="h-1 w-full bg-muted overflow-hidden rounded-full">
              <div className={`h-full ${strengthClasses[passwordStrength]}`} />
            </div>
            <p className="text-xs text-muted-foreground">
              Use 8+ characters with a mix of letters, numbers & symbols
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="practice">Practice/Institution Name</Label>
            <Input
              id="practice"
              placeholder="City Medical Center"
              value={practice}
              onChange={(e) => setPractice(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="specialty">Medical Specialty</Label>
            <Select value={specialty} onValueChange={setSpecialty}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select specialty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="family-medicine">Family Medicine</SelectItem>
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
            <Checkbox
              id="terms"
              checked={agreedToTerms}
              onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
              required
            />
            <Label htmlFor="terms" className="text-sm font-normal">
              I agree to the{" "}
              <Link href="#" className="text-primary hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className="text-primary hover:underline">
                Privacy Policy
              </Link>
            </Label>
          </div>

          <Button type="submit" className="w-full">
            Create Account
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Button type="button" variant="outline">
              Google
            </Button>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            {onSwitchToLogin ? (
              <Button
                variant="link"
                className="p-0 h-auto font-normal"
                onClick={() => {
                  onClose();
                  onSwitchToLogin();
                }}
              >
                Log in
              </Button>
            ) : (
              <Link href="/login" className="text-primary hover:underline">
                Log in
              </Link>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
