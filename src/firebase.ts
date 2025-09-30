// Fix: Manually define types for import.meta.env to work around a TypeScript
// configuration issue where Vite's client types are not being recognized.
declare global {
  interface ImportMeta {
    readonly env: {
      readonly VITE_FIREBASE_API_KEY: string;
      readonly VITE_FIREBASE_AUTH_DOMAIN: string;
      readonly VITE_FIREBASE_PROJECT_ID: string;
      readonly VITE_FIREBASE_STORAGE_BUCKET: string;
      readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string;
      readonly VITE_FIREBASE_APP_ID: string;
    };
  }
}

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, setPersistence, browserSessionPersistence } from "firebase/auth";

// Your web app's Firebase configuration
// As chaves são importadas do arquivo .env na raiz do projeto
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Configura a persistência da sessão para o navegador (encerra ao fechar)
setPersistence(auth, browserSessionPersistence)
  .catch((error) => {
    console.error("Erro ao configurar a persistência da autenticação:", error);
  });

// Configura o provedor de autenticação do Google
export const provider = new GoogleAuthProvider();

// Força o usuário a sempre selecionar uma conta ao fazer login
provider.setCustomParameters({
  prompt: "select_account"
});