import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// إعدادات Firebase الخاصة بتطبيقك
const firebaseConfig = {
  apiKey: "AIzaSyCz_kk8qvXz9xqBG5nPyCGSzps-gOksQCE",
  authDomain: "tiba-9b625.firebaseapp.com",
  projectId: "tiba-9b625",
  storageBucket: "tiba-9b625.appspot.com",
  messagingSenderId: "875151693651",
  appId: "1:875151693651:web:0b36738a6e0c678989f3a6",
  measurementId: "G-32ZWVP0T86"
};

// تهيئة Firebase
const app = initializeApp(firebaseConfig);

// خدمات Firebase
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

// التصدير
export { app, db, storage, auth }; 