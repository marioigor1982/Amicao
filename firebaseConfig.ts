import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration from your project
const firebaseConfig = {
  apiKey: "AIzaSyA04WHwy9HvpG_ZzHDcVGnnrfPes0r_kZ4",
  authDomain: "amicao-4462b.firebaseapp.com",
  projectId: "amicao-4462b",
  storageBucket: "amicao-4462b.firebasestorage.app",
  messagingSenderId: "557482060389",
  appId: "1:557482060389:web:c165ef216120d7dd22b48c",
  measurementId: "G-MSNGR4JJLP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export the auth service
export const auth = getAuth(app);
