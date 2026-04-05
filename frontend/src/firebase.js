import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB32HGv0-In5mygTzhVlk8VVedsQcWE7eo",
  authDomain: "zenith-marketplace-8806a.firebaseapp.com",
  projectId: "zenith-marketplace-8806a",
  storageBucket: "zenith-marketplace-8806a.firebasestorage.app",
  messagingSenderId: "720111364690",
  appId: "1:720111364690:web:7b711b57c89c352b7b0d8b",
  measurementId: "G-98TRR59JW1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth and Provider
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;