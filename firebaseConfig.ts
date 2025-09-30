// FIX: Switched from Firebase v9 modular imports to v8 namespaced imports to resolve export errors.
import firebase from 'firebase/app';
import 'firebase/auth';

// Your web app's Firebase configuration from your project
// IMPORTANT: The project has been updated based on your request.
// You MUST update the apiKey and other credentials below with the values
// from your new Firebase project ('amicao-473700') settings.
// The current values are from the old project and will not work.
// NOTE: The JSON file you provided contains a 'client_secret'. 
// NEVER expose a client_secret in client-side code. It is for server-side use only.
const firebaseConfig = {
  // TODO: Replace with the API Key from your 'amicao-473700' Firebase project.
  apiKey: "AIzaSyA04WHwy9HvpG_ZzHDcVGnnrfPes0r_kZ4",
  
  // Updated based on the new project ID
  authDomain: "amicao-473700.firebaseapp.com",
  projectId: "amicao-473700",
  storageBucket: "amicao-473700.appspot.com",

  // TODO: Replace with the values from your 'amicao-473700' Firebase project.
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
