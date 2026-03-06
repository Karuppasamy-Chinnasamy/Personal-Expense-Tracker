import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBuAKA18UnZVSvqsddfDxVztyHcfc4l-rw",
  authDomain: "expense-tracker-3be64.firebaseapp.com",
  projectId: "expense-tracker-3be64",
  storageBucket: "expense-tracker-3be64.firebasestorage.app",
  messagingSenderId: "882205019107",
  appId: "1:882205019107:web:7fdea3abbfafa3a52c6ed6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);