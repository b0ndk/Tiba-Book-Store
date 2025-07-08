// src/firebase/auth.js
import { getAuth } from "firebase/auth";
import { app } from "./firebase"; // ✅ هيشتغل دلوقتي

export const auth = getAuth(app); 