import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBDnBEfhIXKziPYRkvIybGEYQt_CEyW-W8",
  authDomain: "royalgold-f909a.firebaseapp.com",
  projectId: "royalgold-f909a",
  storageBucket: "royalgold-f909a.firebasestorage.app",
  messagingSenderId: "402449230241",
  appId: "1:402449230241:web:6ed72ec9d5ea228c2d03e0",
  measurementId: "G-3F4X60NDQ0"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Default prompt forces user to select account even if previously logged in
googleProvider.setCustomParameters({
  prompt: 'select_account'
});
