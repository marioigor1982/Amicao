import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { auth } from './firebase';
import { loginComGoogle } from './authService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    try {
      await loginComGoogle();
    } catch (err) {
      console.error("Falha no login com Google:", err);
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
            {user.displayName && <p className="profile-email">{user.email}</p>}
            <button className="button logout-button" onClick={handleLogout}>Sair</button>
          </div>
        ) : (
          <div className="login-section">
            <h1>Bem-vindo!</h1>
            <p>Clique no botão para fazer login com sua conta Google.</p>
            <button className="button google-button" onClick={handleGoogleLogin}>
              Entrar com Google
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
