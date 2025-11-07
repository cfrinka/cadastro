// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCcgDqu1xiXj_v_CsVQKliKqB8LCZ1hzLc",
  authDomain: "bene-brasil-533af.firebaseapp.com",
  projectId: "bene-brasil-533af",
  storageBucket: "bene-brasil-533af.firebasestorage.app",
  messagingSenderId: "799232816637",
  appId: "1:799232816637:web:a4bb70ca7ca09b4a355594",
  measurementId: "G-QYGSVHX83Y"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

export { db };
