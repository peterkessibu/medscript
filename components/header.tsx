"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-[#E6F3F7]">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center space-x-2">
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
              <span className="text-xl font-bold">MediScript</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/" className="hover:text-primary text-sm font-medium">
              Home
            </Link>
            <Link
              href="#features"
              className="hover:text-primary text-sm font-medium"
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="hover:text-primary text-sm font-medium"
            >
              Pricing
            </Link>
            <Link
              href="#about"
              className="hover:text-primary text-sm font-medium"
            >
              About Us
            </Link>
            <Link
              href="#contact"
              className="hover:text-primary text-sm font-medium"
            >
              Contact
            </Link>
            <Link
              href="/login"
              className="hover:text-primary text-sm font-medium"
            >
              Log In
            </Link>
            <Link
              href="/signin"
              className="hover:text-primary text-sm font-medium"
            >
              Sign Up
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="relative md:hidden">
            <Button
              className="flex items-center transition-transform duration-300 ease-in-out"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 rotate-360 transform transition-all duration-300" />
              ) : (
                <Menu className="h-6 w-6 transform transition-all duration-300" />
              )}
            </Button>

            {/* Mobile Navigation Dropdown */}
            {isMenuOpen && (
              <div className="bg-background ring-opacity-5 absolute top-full right-0 z-50 mt-2 w-64 overflow-hidden rounded-md shadow-lg ring-1 ring-black">
                <div className="py-1">
                  <Link
                    href="/"
                    className="hover:bg-muted block px-4 py-3 text-sm transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Home
                  </Link>
                  <Link
                    href="#features"
                    className="hover:bg-muted block px-4 py-3 text-sm transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Features
                  </Link>
                  <Link
                    href="#pricing"
                    className="hover:bg-muted block px-4 py-3 text-sm transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Pricing
                  </Link>
                  <Link
                    href="#about"
                    className="hover:bg-muted block px-4 py-3 text-sm transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    About Us
                  </Link>
                  <Link
                    href="#contact"
                    className="hover:bg-muted block px-4 py-3 text-sm transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Contact
                  </Link>
                  <Link
                    href="/login"
                    className="hover:bg-muted block px-4 py-3 text-sm transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="hover:bg-muted block px-4 py-3 text-sm transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
