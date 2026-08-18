import admin from 'firebase-admin';
import dotenv from 'dotenv';
dotenv.config();

let db = null;
let auth = null;
let isFirebaseInitialized = false;

try {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    db = admin.firestore();
    auth = admin.auth();
    isFirebaseInitialized = true;
    console.log('Firebase Admin SDK initialized successfully with service account.');
  } else if (process.env.FIREBASE_PROJECT_ID) {
    admin.initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID
    });
    db = admin.firestore();
    auth = admin.auth();
    isFirebaseInitialized = true;
    console.log(`Firebase Admin SDK initialized with project ID: ${process.env.FIREBASE_PROJECT_ID}`);
  } else {
    console.log('Firebase credentials not provided. Operating in Offline/Demo Mode with In-Memory Storage.');
  }
} catch (err) {
  console.warn('Firebase initialization warning:', err.message, '- Falling back to Demo Mode.');
}

// In-Memory Storage for Demo / Fallback mode
const inMemoryStore = {
  students: new Map(),
  interactions: [],
  interestProfiles: new Map(),
  recommendations: new Map()
};

export { admin, db, auth, isFirebaseInitialized, inMemoryStore };
