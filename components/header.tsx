"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Stethoscope, User } from "lucide-react";
import { useAuth } from "@/hooks/use-Auth";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname } from "next/navigation";
import LoginModal from "@/components/auth/login";
import SignUpModal from "@/components/auth/signup";

export default function Header() {
  const { isAuthenticated, formattedName } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const pathname = usePathname();
  const isOnDashboard = pathname === "/dashboard";

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-[#E6F3F7]">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="flex items-center text-xl font-bold text-blue-600 dark:text-blue-400">
                <span className="mr-2">MediScript</span>
                <Stethoscope className="h-6 w-6" />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex">
            {isAuthenticated ? (
              isOnDashboard ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="relative h-8 w-8 rounded-full"
                    >
                      <User className="h-4 w-4" />
                      <span className="sr-only">Open user menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64 p-3">
                    <DropdownMenuItem asChild>
                      <Link href="/" className="w-full">
                        Home
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="#features" className="w-full">
                        Features
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="#pricing" className="w-full">
                        Pricing
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/settings" className="w-full">
                        Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <LogoutLink className="w-full text-red-500">
                        Log out
                      </LogoutLink>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <span className="text-sm font-medium">{formattedName}</span>
                  <span className="hover:text-primary text-sm font-medium">
                    <LogoutLink>Log out</LogoutLink>
                  </span>
                </>
              )
            ) : (
              <>
                <Button
                  variant="ghost"
                  className="hover:text-primary text-sm font-medium"
                  onClick={() => setIsLoginModalOpen(true)}
                >
                  Login
                </Button>
                <Button
                  variant="secondary"
                  className="hover:text-primary text-sm font-medium"
                  onClick={() => setIsSignUpModalOpen(true)}
                >
                  Sign Up
                </Button>
              </>
            )}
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
                  {isAuthenticated ? (
                    <>
                      <Link
                        href="/settings"
                        className="hover:bg-muted block px-4 py-3 text-sm transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Settings
                      </Link>
                      <span className="hover:bg-muted block px-4 py-3 text-sm transition-colors">
                        <LogoutLink>Log out</LogoutLink>
                      </span>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="ghost"
                        className="hover:bg-muted block w-full px-4 py-3 text-left text-sm transition-colors"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setIsLoginModalOpen(true);
                        }}
                      >
                        Login
                      </Button>
                      <Button
                        variant="ghost"
                        className="hover:bg-muted block w-full px-4 py-3 text-left text-sm transition-colors"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setIsSignUpModalOpen(true);
                        }}
                      >
                        Sign Up
                      </Button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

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
