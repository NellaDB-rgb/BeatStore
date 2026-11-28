import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBIOyrknA6lnnbbYfOl28c2k9l7c0R-mYc",
  authDomain: "beatstore-6fbd0.firebaseapp.com",
  projectId: "beatstore-6fbd0",
  storageBucket: "beatstore-6fbd0.firebasestorage.app",
  messagingSenderId: "622022161867",
  appId: "1:622022161867:web:d6715d9cbe298e3d00b24e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);