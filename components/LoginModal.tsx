
import React, { useState } from 'react';
import Modal from './Modal';
import { FacebookIcon, GoogleIcon } from './Icons';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

const Spinner: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    // Simula uma chamada de API para autenticação
    setTimeout(() => {
      onLoginSuccess();
      setIsLoading(false); 
    }, 1500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Acesse sua Conta</h2>
        <p className="text-slate-600 mb-8">Para anunciar um cão, você precisa estar conectado.</p>
        <div className="space-y-4">
            <button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full bg-[#1877F2] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#166fe5] transition-colors duration-300 flex items-center justify-center text-lg disabled:opacity-75 disabled:cursor-not-allowed"
            aria-label="Entrar com Facebook"
            >
                {isLoading ? <Spinner className="w-6 h-6 mr-3" /> : <FacebookIcon className="w-6 h-6 mr-3" />}
                {isLoading ? 'Conectando...' : 'Entrar com Facebook'}
            </button>
            <div className="flex items-center">
                <div className="flex-grow border-t border-slate-300"></div>
                <span className="flex-shrink mx-4 text-slate-400 text-sm font-medium">OU</span>
                <div className="flex-grow border-t border-slate-300"></div>
            </div>
             <button
                onClick={handleLogin}
                disabled={isLoading}
                className="w-full bg-white text-slate-700 font-bold py-3 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors duration-300 flex items-center justify-center text-lg disabled:opacity-75 disabled:cursor-not-allowed"
                aria-label="Entrar com Google"
              >
                {isLoading ? <Spinner className="w-5 h-5 mr-3" /> : <GoogleIcon className="w-5 h-5 mr-3" />}
                {isLoading ? 'Conectando...' : 'Entrar com Google'}
              </button>
        </div>
        <p className="text-xs text-slate-400 mt-6">Nós nunca postaremos nada sem a sua permissão.</p>
      </div>
    </Modal>
  );
};

export default LoginModal;