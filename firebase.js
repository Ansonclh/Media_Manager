// firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';


const firebaseConfig = {
  apiKey: "AIzaSyCpgV8NeIJ93u0VI5nbYiO_w3aMfmvii40",
  authDomain: "diyhackapp-1c457.firebaseapp.com",
  projectId: "diyhackapp-1c457",
  storageBucket: "diyhackapp-1c457.firebasestorage.app",
  messagingSenderId: "204618187261",
  appId: "1:204618187261:web:15f4bdb2a331985e5ad994"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
