"use client";

import { createContext, useState, useEffect, ReactNode } from "react";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";

// Define the shape of our context
interface AuthContextType {
  user: string;
  isLoading: boolean;
  isAuthenticated: boolean;
  formattedName: string;
  firstName: string;
  lastName: string;
  phoneNumber: string | null;
  profileImage: string | null;
}

// Create the context with default values
export const AuthContext = createContext<AuthContextType>({
  user: "",
  isLoading: true,
  isAuthenticated: false,
  formattedName: "Doctor",
  firstName: "",
  lastName: "",
  phoneNumber: null,
  profileImage: null,
});

// Create a provider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { user, isLoading } = useKindeBrowserClient();
  const [formattedName, setFormattedName] = useState("Doctor");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  // Format user name when data is available
  useEffect(() => {
    if (!isLoading && user) {
      const givenName = user.given_name || "";
      const familyName = user.family_name || "";
      const phone = user.phone_number || null;
      const picture = user.picture || null;

      // Set first and last name
      setFirstName(givenName);
      setLastName(familyName);
      setPhoneNumber(phone);
      setProfileImage(picture);

      // Format as "Dr. FirstName LastName" when both parts exist
      if (givenName && familyName) {
        setFormattedName(`Dr. ${givenName} ${familyName}`);
      }
      // Just use first name with Dr. prefix
      else if (givenName) {
        setFormattedName(`Dr. ${givenName}`);
      }
      // Just use last name with Dr. prefix
      else if (familyName) {
        setFormattedName(`Dr. ${familyName}`);
      }
      // Fallback to email
      else if (user.email) {
        const emailName = user.email.split("@")[0];
        // Capitalize first letter
        const capitalizedName =
          emailName.charAt(0).toUpperCase() + emailName.slice(1);
        setFormattedName(`Dr. ${capitalizedName}`);
      }
    }
  }, [user, isLoading]);

  // The value we'll provide to consumers of this context
  const value = {
    user,
    isLoading,
    isAuthenticated: !isLoading && !!user,
    formattedName,
    firstName,
    lastName,
    phoneNumber,
    profileImage,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
