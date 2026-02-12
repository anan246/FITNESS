import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCpZ7wwrIR05Nd3o_0NCx_1BG7EUFHt5iY",
  authDomain: "milestone-2-70fa0.firebaseapp.com",
  projectId: "milestone-2-70fa0",
  storageBucket: "milestone-2-70fa0.firebasestorage.app",
  messagingSenderId: "178759265065",
  appId: "1:178759265065:web:1c858c5552e6221a1ae538",
  measurementId: "G-L982MEXBFW"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
