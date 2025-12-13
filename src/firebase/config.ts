/// <reference types="vite/client" />

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration
// Sử dụng environment variables hoặc fallback về config trực tiếp
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDmAhkGl6UUkLRrWe91upKSm_027ik3-0Y",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "nuoi-le-truong.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "nuoi-le-truong",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "nuoi-le-truong.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "40998336110",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:40998336110:web:2ce48ce4bb90801217187f"
};

// Initialize Firebase
let app;
try {
  app = initializeApp(firebaseConfig);
  console.log('Firebase initialized successfully');
  console.log('Project ID:', firebaseConfig.projectId);
  console.log('Storage Bucket:', firebaseConfig.storageBucket);
} catch (error) {
  console.error('Error initializing Firebase:', error);
  throw error;
}

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Firebase Storage
export const storage = getStorage(app);

export default app;

