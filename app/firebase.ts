// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB6jmkZRCDwTPmzVBn4eVxlBsVNuqIgqgU",
  authDomain: "mediscript-4fe5d.firebaseapp.com",
  projectId: "mediscript-4fe5d",
  storageBucket: "mediscript-4fe5d.firebasestorage.app",
  messagingSenderId: "740130293280",
  appId: "1:740130293280:web:e1abcb5aa59c1a399ede45",
  measurementId: "G-8X79B8ZD24",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics only on client side
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { app, analytics, auth, db, googleProvider };
