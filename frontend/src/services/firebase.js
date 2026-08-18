import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDemoKeyMockForLocalTesting123",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "jEfOFTcdKaRY08NVypQoBIZAiFQ2.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "jEfOFTcdKaRY08NVypQoBIZAiFQ2",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "jEfOFTcdKaRY08NVypQoBIZAiFQ2.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789012:web:abc123def456"
};

let app;
try {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
} catch (e) {
  console.warn("Firebase initializeApp warning:", e);
  app = getApps().length ? getApps()[0] : initializeApp({
    apiKey: "AIzaSyDemoKeyMockForLocalTesting123",
    projectId: "jEfOFTcdKaRY08NVypQoBIZAiFQ2"
  });
}

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
export default app;
