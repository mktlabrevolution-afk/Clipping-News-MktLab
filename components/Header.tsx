import React from 'react';
import { APP_NAME } from '../constants';
import { Button } from './Button';

export const Header: React.FC = () => {
  return (
    <header className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
           {/* Logo Icon - Typographic Approximation of R'Evolution */}
           <div className="flex items-center">
             <div className="w-8 h-8 bg-rev-navy text-white flex items-center justify-center font-bold text-lg rounded-tl-sm rounded-tr-xl rounded-br-sm rounded-bl-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-3 h-3 bg-rev-green"></div>
                <span className="relative z-10 mt-1 ml-1">R</span>
             </div>
           </div>
           <h1 className="text-xl font-bold tracking-tight text-rev-navy flex flex-col justify-center leading-none">
            R'Evolution
            <span className="text-[10px] font-normal text-rev-navy-light mt-0.5 tracking-wide">Education Group</span>
           </h1>
        </div>

        {/* Desktop Nav - Visual Only */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-rev-navy-light">
          <a href="#" className="hover:text-rev-green transition-colors">Plataforma</a>
          <a href="#" className="hover:text-rev-green transition-colors">Soluciones</a>
          <a href="#" className="hover:text-rev-green transition-colors">Recursos</a>
          <a href="#" className="hover:text-rev-green transition-colors">Precios</a>
        </nav>
        
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-sm font-medium text-rev-navy-light hover:text-rev-navy cursor-pointer">Ingresar</span>
          <Button variant="primary" className="!px-5 !py-2 !text-xs !rounded-full">
            Prueba Gratis
          </Button>
        </div>
      </div>
    </header>
  );
};