import React from 'react';
import { View, User } from '../types';
import Logo from './Logo';

interface HeaderProps {
  setCurrentView: (view: View) => void;
  handleProtectedAction: (action: () => void) => void;
  user: User | null;
  handleLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ setCurrentView, handleProtectedAction, user, handleLogout }) => {
  const navItemClasses = "cursor-pointer text-slate-600 hover:text-orange-500 transition-colors duration-300 font-medium";

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-2 flex justify-between items-center">
        <div 
          className="cursor-pointer"
          onClick={() => setCurrentView(View.Home)}
        >
          <Logo className="h-16"/>
        </div>
        <div className="flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              <li><a onClick={() => setCurrentView(View.Home)} className={navItemClasses}>Início</a></li>
              <li><a onClick={() => setCurrentView(View.Adopt)} className={navItemClasses}>Adotar</a></li>
              <li><a onClick={() => setCurrentView(View.LostAndFound)} className={navItemClasses}>Perdidos & Achados</a></li>
              <li><a onClick={() => setCurrentView(View.Services)} className={navItemClasses}>Serviços</a></li>
            </ul>
             {user ? (
                <div className="flex items-center space-x-4">
                    <span className="text-sm text-slate-600">Olá, {user.displayName?.split(' ')[0] || 'Amigo'}!</span>
                    <button 
                        onClick={handleLogout} 
                        className="bg-slate-200 text-slate-700 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors duration-300 text-sm"
                    >
                        Sair
                    </button>
                </div>
            ) : (
                <button 
                    onClick={() => handleProtectedAction(() => setCurrentView(View.DiscloseDog))} 
                    className="bg-orange-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors duration-300 text-sm whitespace-nowrap"
                >
                    Divulgue um Cão
                </button>
            )}
        </div>
      </nav>
    </header>
  );
};

export default Header;