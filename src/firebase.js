// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD7vLndKf5OnRi0bhvy_6OKTpp8uvc3F8E",
  authDomain: "breakdown-reporting-system.firebaseapp.com",
  databaseURL: "https://breakdown-reporting-system-default-rtdb.firebaseio.com",
  projectId: "breakdown-reporting-system",
  storageBucket: "breakdown-reporting-system.appspot.com",
  messagingSenderId: "396177141661",
  appId: "1:396177141661:web:4784f8c56178066c4f8974",
  measurementId: "G-2GGBXNG7XD"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export default app;
