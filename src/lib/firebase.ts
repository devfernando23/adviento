import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ??
    "AIzaSyDbmSjnkLWcV7PUJ3gF2tqHh9vAFtfqcoc",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ??
    "adviento-db530.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? "adviento-db530",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ??
    "adviento-db530.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "991596938022",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ??
    "1:991596938022:web:cfd9df352790e9017ef7e7",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp);
