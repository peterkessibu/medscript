"use client";

import { createContext, useState, useEffect, ReactNode } from "react";
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider, db } from "@/app/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

// Define the shape of our context
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  formattedName: string;
  firstName: string;
  lastName: string;
  phoneNumber: string | null;
  profileImage: string | null;
  userProfile: UserProfile | null;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (
    email: string,
    password: string,
    name: string,
    practice: string,
  ) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (profile: Partial<UserProfile>) => Promise<void>;
}

interface UserProfile {
  id: string;
  email: string;
  name: string;
  firstName: string;
  lastName: string;
  practice: string;
  specialty?: string;
  phoneNumber?: string;
  profileImage?: string;
  onboardingCompleted: boolean;
  createdAt: Date;
}

// Create the context with default values
export const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  formattedName: "Doctor",
  firstName: "",
  lastName: "",
  phoneNumber: null,
  profileImage: null,
  userProfile: null,
  loginWithEmail: async () => {},
  signupWithEmail: async () => {},
  loginWithGoogle: async () => {},
  logout: async () => {},
  updateUserProfile: async () => {},
});

// Create a provider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [formattedName, setFormattedName] = useState("Doctor");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  // Load user profile from Firestore
  const loadUserProfile = async (uid: string) => {
    try {
      const userDoc = await getDoc(doc(db, "users", uid));
      if (userDoc.exists()) {
        const profile = userDoc.data() as UserProfile;
        setUserProfile(profile);
        return profile;
      }
      return null;
    } catch (error) {
      console.error("Error loading user profile:", error);
      return null;
    }
  };

  // Format user name when data is available
  useEffect(() => {
    if (user) {
      const displayName = user.displayName || "";
      const email = user.email || "";
      const phone = user.phoneNumber || null;
      const picture = user.photoURL || null;

      // Parse display name into first and last name
      const nameParts = displayName.split(" ");
      const givenName = nameParts[0] || "";
      const familyName = nameParts.slice(1).join(" ") || "";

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
      else if (email) {
        const emailName = email.split("@")[0];
        // Capitalize first letter
        const capitalizedName =
          emailName.charAt(0).toUpperCase() + emailName.slice(1);
        setFormattedName(`Dr. ${capitalizedName}`);
      }
    } else {
      setFormattedName("Doctor");
      setFirstName("");
      setLastName("");
      setPhoneNumber(null);
      setProfileImage(null);
    }
  }, [user]);

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        await loadUserProfile(user.uid);
      } else {
        setUserProfile(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Auth functions
  const loginWithEmail = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error("Error logging in:", error);
      throw error;
    }
  };

  const signupWithEmail = async (
    email: string,
    password: string,
    name: string,
    practice: string,
  ) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      // Update user profile
      await updateProfile(user, {
        displayName: name,
      });

      // Parse name
      const nameParts = name.split(" ");
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";

      // Create user profile in Firestore
      const userProfile: UserProfile = {
        id: user.uid,
        email: user.email || "",
        name,
        firstName,
        lastName,
        practice,
        onboardingCompleted: false,
        createdAt: new Date(),
      };

      // Wait a bit to ensure auth state is fully updated
      await new Promise((resolve) => setTimeout(resolve, 100));

      await setDoc(doc(db, "users", user.uid), userProfile);
      setUserProfile(userProfile);
    } catch (error) {
      console.error("Error signing up:", error);
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Check if user profile exists, if not create one
      const existingProfile = await loadUserProfile(user.uid);
      if (!existingProfile) {
        const nameParts = (user.displayName || "").split(" ");
        const firstName = nameParts[0] || "";
        const lastName = nameParts.slice(1).join(" ") || "";

        const userProfile: UserProfile = {
          id: user.uid,
          email: user.email || "",
          name: user.displayName || "",
          firstName,
          lastName,
          practice: "", // Will be filled in onboarding
          profileImage: user.photoURL || undefined,
          onboardingCompleted: false,
          createdAt: new Date(),
        };

        // Wait a bit to ensure auth state is fully updated
        await new Promise((resolve) => setTimeout(resolve, 100));

        await setDoc(doc(db, "users", user.uid), userProfile);
        setUserProfile(userProfile);
      }
    } catch (error) {
      console.error("Error logging in with Google:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error logging out:", error);
      throw error;
    }
  };

  const updateUserProfile = async (updates: Partial<UserProfile>) => {
    if (!user || !userProfile) {
      throw new Error("User not authenticated or profile not loaded");
    }

    try {
      const updatedProfile = { ...userProfile, ...updates };
      await setDoc(doc(db, "users", user.uid), updatedProfile);
      setUserProfile(updatedProfile);
    } catch (error) {
      console.error("Error updating user profile:", error);
      throw error;
    }
  };

  // The value we'll provide to consumers of this context
  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    formattedName,
    firstName,
    lastName,
    phoneNumber,
    profileImage,
    userProfile,
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
    logout,
    updateUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
