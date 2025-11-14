// lib/firebase.ts

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCwX9JVQoHtbr5cJP3_mRORjpE9D5S7cMc",
  authDomain: "bridge-lms-a38b1.firebaseapp.com",
  projectId: "bridge-lms-a38b1",
  storageBucket: "bridge-lms-a38b1.firebasestorage.app",
  messagingSenderId: "349227090399",
  appId: "1:349227090399:web:9d93c7c48ae4cdd307846a",
  measurementId: "G-Y1ND2CKPJL",
};

// Make sure Firebase is only initialized once
const app =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// These are what we'll use in other files
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
