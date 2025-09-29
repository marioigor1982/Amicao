// FIX: Switched from Firebase v9 modular imports to v8 namespaced imports to resolve export errors.
import firebase from 'firebase/app';
import 'firebase/auth';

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
// FIX: Used the v8 namespaced `firebase.initializeApp` function.
const app = firebase.initializeApp(firebaseConfig);

// Initialize and export the auth service
// FIX: Used the v8 `app.auth()` method to get the auth service.
export const auth = app.auth();