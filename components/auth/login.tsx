"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type LoginModalProps = {
  isOpen: boolean;
  onClose: () => void;
  showTrigger?: boolean;
  onSwitchToSignUp?: () => void; // Add this prop
};

export default function LoginModal({
  isOpen,
  onClose,
  showTrigger = false,
  onSwitchToSignUp,
}: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt with:", { email, password });
    // If successful, close modal
    // onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {showTrigger && (
        <DialogTrigger asChild>
          <Button variant="outline">Login</Button>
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
            Welcome back
          </DialogTitle>
          <DialogDescription className="mt-2">
            Log in to your MediScript account
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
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
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link
                href="/forgot-password"
                className="text-sm text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox id="remember" />
            <Label htmlFor="remember" className="text-sm font-normal">
              Remember me
            </Label>
          </div>

          <Button type="submit" className="w-full">
            Log in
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
            Don&apos;t have an account?{" "}
            {onSwitchToSignUp ? (
              <Button
                variant="link"
                className="p-0 h-auto font-normal"
                onClick={() => {
                  onClose();
                  onSwitchToSignUp();
                }}
              >
                Sign up
              </Button>
            ) : (
              <Link href="/signup" className="text-primary hover:underline">
                Sign up
              </Link>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
