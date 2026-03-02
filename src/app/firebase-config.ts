import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCYxy6sBNeDcjNeQsCmypuq0x3uRAVtGHs",
  authDomain: "pokedex-angular-194c4.firebaseapp.com",
  projectId: "pokedex-angular-194c4",
  storageBucket: "pokedex-angular-194c4.firebasestorage.app",
  messagingSenderId: "909670127112",
  appId: "1:909670127112:web:8c20ca832da7c9822263bd"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const firestore = getFirestore(app);

export { auth, firestore, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, doc, setDoc };