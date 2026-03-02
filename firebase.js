import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyADo9Dz7E1Sq8lGWqhcR_MqyIbdUSECv4c",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "vitals-41fc1.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "vitals-41fc1",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "vitals-41fc1.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "445825487549",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:445825487549:web:eb602a07dbef4f1b119dd4",
};

const missingConfigKeys = Object.entries(firebaseConfig)
  .filter(([, value]) => !String(value || "").trim())
  .map(([key]) => key);

const app = missingConfigKeys.length === 0
  ? (getApps().length ? getApp() : initializeApp(firebaseConfig))
  : null;

export const firebaseReady = Boolean(app);
export const firebaseMissingKeys = missingConfigKeys;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
