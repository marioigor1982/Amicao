import React from 'react';
import Modal from './Modal';
import { FacebookIcon, GoogleIcon } from './Icons';
import { auth } from '../firebaseConfig';
import { signInWithPopup, GoogleAuthProvider, FacebookAuthProvider } from 'firebase/auth';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
    
    const handleOAuthLogin = async (providerName: 'google' | 'facebook') => {
        const provider = providerName === 'google' 
            ? new GoogleAuthProvider() 
            : new FacebookAuthProvider();

        try {
            await signInWithPopup(auth, provider);
            // O onAuthStateChanged no App.tsx cuidará do resto.
            onLoginSuccess();
        } catch (error: any) {
            console.error(`Erro durante o login com ${providerName}:`, error);
            // Tratar erros comuns como o usuário fechar o pop-up
            if (error.code === 'auth/popup-closed-by-user') {
                alert('A janela de login foi fechada antes da conclusão.');
            } else {
                alert(`Ocorreu um erro ao tentar entrar. Por favor, tente novamente. Detalhes: ${error.message}`);
            }
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="text-center p-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Acesse sua Conta</h2>
                <p className="text-slate-600 mb-8">Para anunciar um cão, você precisa estar conectado.</p>
                <div className="space-y-4">
                    <button
                        onClick={() => handleOAuthLogin('facebook')}
                        className="w-full bg-[#1877F2] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#166fe5] transition-colors duration-300 flex items-center justify-center text-lg"
                        aria-label="Entrar com Facebook"
                    >
                        <FacebookIcon className="w-6 h-6 mr-3" />
                        Entrar com Facebook
                    </button>
                    <div className="flex items-center">
                        <div className="flex-grow border-t border-slate-300"></div>
                        <span className="flex-shrink mx-4 text-slate-400 text-sm font-medium">OU</span>
                        <div className="flex-grow border-t border-slate-300"></div>
                    </div>
                    <button
                        onClick={() => handleOAuthLogin('google')}
                        className="w-full bg-white text-slate-700 font-bold py-3 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors duration-300 flex items-center justify-center text-lg"
                        aria-label="Entrar com Google"
                    >
                        <GoogleIcon className="w-5 h-5 mr-3" />
                        Entrar com Google
                    </button>
                </div>
                <p className="text-xs text-slate-400 mt-6">Nós nunca postaremos nada sem a sua permissão.</p>
            </div>
        </Modal>
    );
};

export default LoginModal;
