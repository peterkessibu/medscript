"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-Auth";
import LoginModal from "@/components/auth/login";
import SignUpModal from "@/components/auth/signup";

export default function CTASection() {
  const { isAuthenticated } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

  return (
    <>
      <section className="bg-white px-4 py-16 lg:py-24">
        <div className="mx-auto max-w-5xl rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-12 text-center text-white sm:px-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to transform your clinical documentation?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg">
            Join thousands of healthcare professionals who save 2+ hours daily
            on documentation with MediScript.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
            {isAuthenticated ? (
              <Button
                size="lg"
                className="bg-white px-8 py-3 text-blue-600 hover:bg-gray-100"
              >
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button
                  size="lg"
                  className="bg-white px-8 py-3 text-blue-600 hover:bg-gray-100"
                  onClick={() => setIsSignUpModalOpen(true)}
                >
                  Start Free Trial
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white px-8 py-3 text-white hover:bg-blue-700"
                  onClick={() => setIsLoginModalOpen(true)}
                >
                  Log In
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSwitchToSignUp={() => {
          setIsLoginModalOpen(false);
          setIsSignUpModalOpen(true);
        }}
      />

      {/* Sign Up Modal */}
      <SignUpModal
        isOpen={isSignUpModalOpen}
        onClose={() => setIsSignUpModalOpen(false)}
        onSwitchToLogin={() => {
          setIsSignUpModalOpen(false);
          setIsLoginModalOpen(true);
        }}
      />
    </>
  );
}
