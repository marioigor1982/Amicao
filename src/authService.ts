import { 
  signInWithPopup, 
  User, 
} from "firebase/auth";
import { auth, provider } from "./firebase";

/**
 * Inicia o fluxo de login com o pop-up do Google.
 * @returns {Promise<User | null>} O objeto do usuário se o login for bem-sucedido, caso contrário, null.
 */
export const loginComGoogle = async (): Promise<User | null> => {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error: any) {
    if (error.code === 'auth/popup-closed-by-user') {
        console.warn("O pop-up de login foi fechado pelo usuário.");
    } else {
        console.error("Erro durante o login com Google:", error);
    }
    return null;
  }
};
