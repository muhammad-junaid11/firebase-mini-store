import { initializeApp } from "firebase/app";
import { getFirestore, serverTimestamp } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyD2mw98PS8HBrOwKAWCjy7blZO3A7hPDAw",
  authDomain: "mini-firebase-store.firebaseapp.com",
  projectId: "mini-firebase-store",
  storageBucket: "mini-firebase-store.firebasestorage.app",
  messagingSenderId: "549227879021",
  appId: "1:549227879021:web:7e3cc8ae793ea998adfd64"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Exports
export { app, db, serverTimestamp };