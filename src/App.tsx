import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { auth } from './firebase';
import { loginComGoogle, loginComEmail, criarContaComEmail, enviarEmailResetSenha } from './authService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  // State for email/password form
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      // Clear form on auth state change
      setEmail('');
      setPassword('');
      setError('');
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    try {
      setError('');
      await loginComGoogle();
    } catch (err) {
      setError("Falha no login com Google. Tente novamente.");
      console.error(err);
    }
  };
  
  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError("Por favor, preencha e-mail e senha.");
      return;
    }
    try {
      if (isLoginView) {
        await loginComEmail(email, password);
      } else {
        await criarContaComEmail(email, password);
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setError('E-mail ou senha inválidos.');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('Este e-mail já está em uso.');
      } else if (err.code === 'auth/weak-password') {
        setError('A senha deve ter pelo menos 6 caracteres.');
      } else {
        setError('Ocorreu um erro. Tente novamente.');
      }
    }
  };

  const handlePasswordReset = async () => {
    const emailForReset = prompt("Por favor, digite seu e-mail para redefinir a senha:");
    if (emailForReset) {
      try {
        await enviarEmailResetSenha(emailForReset);
        alert("Se uma conta existir para este e-mail, um link para redefinição de senha foi enviado.");
      } catch (err) {
        console.error(err);
        alert("Não foi possível enviar o e-mail de redefinição. Tente novamente.");
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Falha no logout:", error);
    }
  };

  if (loading) {
    return <div className="container"><p>Carregando...</p></div>;
  }

  return (
    <div className="container">
      <div className="card">
        {user ? (
          <div className="profile">
            <img src={user.photoURL || `https://api.dicebear.com/8.x/initials/svg?seed=${user.email}`} alt="Foto do usuário" className="profile-pic" />
            <h1>{user.displayName || user.email}</h1>
            <p className="profile-email">{user.displayName ? user.email : ''}</p>
            <button className="button logout-button" onClick={handleLogout}>Sair</button>
          </div>
        ) : (
          <div className="login-section">
            <h1>{isLoginView ? 'Bem-vindo de volta!' : 'Crie sua conta'}</h1>
            <button className="button login-button google-button" onClick={handleGoogleLogin}>
              Entrar com Google
            </button>
            <div className="divider">OU</div>
            <form onSubmit={handleEmailAuth} className="email-form">
              <div className="input-group">
                <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="input-group">
                <input type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              {isLoginView && <a href="#" className="forgot-password" onClick={handlePasswordReset}>Esqueceu a senha?</a>}
              {error && <p className="error-message">{error}</p>}
              <button type="submit" className="button login-button email-button">
                {isLoginView ? 'Entrar' : 'Criar Conta'}
              </button>
            </form>
            <p className="toggle-view">
              {isLoginView ? 'Não tem uma conta?' : 'Já tem uma conta?'}
              <a href="#" onClick={(e) => { e.preventDefault(); setIsLoginView(!isLoginView); setError(''); }}>
                {isLoginView ? ' Cadastre-se' : ' Faça login'}
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;