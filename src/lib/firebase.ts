import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD2SrARjZ1WH0IIqh3QDoFA6dohrmVAdF0",
  authDomain: "shree-swami-samarth-e-commerce.firebaseapp.com",
  projectId: "shree-swami-samarth-e-commerce",
  storageBucket: "shree-swami-samarth-e-commerce.firebasestorage.app",
  messagingSenderId: "396754279830",
  appId: "1:396754279830:web:260a7add84f55adcd691b7",
};

let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export const db: Firestore = getFirestore(app);
export { app };