import React from 'react';
import { FacebookIcon, XIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from './Icons';
import { View } from '../types';
import Logo from './Logo';

interface FooterProps {
  setCurrentView: (view: View) => void;
}

const Footer: React.FC<FooterProps> = ({ setCurrentView }) => {
  return (
    <footer className="bg-slate-800 text-white mt-16">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
            <div className="mb-4">
                <Logo className="h-16 invert opacity-80" />
            </div>
            <p className="text-slate-400">Conectando corações, um focinho de cada vez.</p>

            <div className="flex justify-center space-x-6 mt-6">
                <a href="#" aria-label="Facebook" className="text-slate-400 hover:text-orange-400 transition-colors duration-300">
                    <FacebookIcon className="w-6 h-6" />
                </a>
                <a href="#" aria-label="X" className="text-slate-400 hover:text-orange-400 transition-colors duration-300">
                    <XIcon className="w-6 h-6" />
                </a>
                <a href="#" aria-label="Instagram" className="text-slate-400 hover:text-orange-400 transition-colors duration-300">
                    <InstagramIcon className="w-6 h-6" />
                </a>
                <a href="#" aria-label="TikTok" className="text-slate-400 hover:text-orange-400 transition-colors duration-300">
                    <TikTokIcon className="w-6 h-6" />
                </a>
                <a href="#" aria-label="YouTube" className="text-slate-400 hover:text-orange-400 transition-colors duration-300">
                    <YouTubeIcon className="w-6 h-6" />
                </a>
            </div>
        </div>

        <div className="border-t border-slate-700 pt-6 mt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500">
            <p className="order-2 sm:order-1 mt-4 sm:mt-0">&copy; {new Date().getFullYear()} Amicão. Todos os direitos reservados.</p>
            <div className="order-1 sm:order-2">
                <a onClick={() => setCurrentView(View.Policy)} className="cursor-pointer hover:text-orange-400 transition-colors duration-300">
                    Política do Site
                </a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;