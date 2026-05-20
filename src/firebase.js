import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD0AtI05hCs7EUpGnL4y9Am7_ekkf3n51A",
  authDomain: "hackhw2026.firebaseapp.com",
  projectId: "hackhw2026",
  storageBucket: "hackhw2026.firebasestorage.app",
  messagingSenderId: "412345618549",
  appId: "1:412345618549:web:eccc01501a1e5cdd73a83c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;
