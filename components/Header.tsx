import React from 'react';
import { APP_NAME } from '../constants';
import { Button } from './Button';

export const Header: React.FC = () => {
  return (
    <header className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
           {/* Logo Icon */}
           <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-blue to-brand-rose flex items-center justify-center text-white font-bold text-sm">
             E
           </div>
           <h1 className="text-xl font-bold tracking-tight text-brand-dark">
            EdIntel
           </h1>
        </div>

        {/* Desktop Nav - Visual Only */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-brand-blue transition-colors">Plataforma</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Soluciones</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Recursos</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Precios</a>
        </nav>
        
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-sm font-medium text-slate-600 hover:text-brand-dark cursor-pointer">Ingresar</span>
          <Button variant="primary" className="!px-5 !py-2 !text-xs !rounded-full">
            Prueba Gratis
          </Button>
        </div>
      </div>
    </header>
  );
};