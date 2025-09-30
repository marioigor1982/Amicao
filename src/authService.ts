import { 
  signInWithPopup, 
  User, 
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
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

/**
 * Realiza o login com e-mail e senha.
 * @param {string} email - O email do usuário.
 * @param {string} password - A senha do usuário.
 * @returns {Promise<User>} O objeto do usuário.
 */
export const loginComEmail = async (email: string, password: string): Promise<User> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

/**
 * Cria uma nova conta com e-mail e senha.
 * @param {string} email - O email do usuário.
 * @param {string} password - A senha do usuário.
 * @returns {Promise<User>} O objeto do usuário.
 */
export const criarContaComEmail = async (email: string, password: string): Promise<User> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};


/**
 * Envia um e-mail para redefinição de senha.
 * @param {string} email - O e-mail para o qual o link de redefinição será enviado.
 */
export const enviarEmailResetSenha = async (email: string): Promise<void> => {
  await sendPasswordResetEmail(auth, email);
};