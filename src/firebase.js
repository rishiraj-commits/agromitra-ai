
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA22HW03bZnWRWFj3j_T-QXdhNeuSm6K_Q",
  authDomain: "agromitra-ai.firebaseapp.com",
  databaseURL: "https://agromitra-ai-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "agromitra-ai",
  storageBucket: "agromitra-ai.firebasestorage.app",
  messagingSenderId: "660677996555",
  appId: "1:660677996555:web:eac0ed345f744b15d1970e",
  measurementId: "G-KGR9M0D6E9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);

export default app;
