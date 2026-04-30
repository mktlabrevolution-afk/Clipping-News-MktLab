import React, { useEffect, useState } from 'react';

const LOGS = [
  "Iniciando protocolo de conexión segura...",
  "Autenticando agente: Senior Analyst Level...",
  "Accediendo a fuentes TIER 1 (HolonIQ, McKinsey, Gartner)...",
  "Escaneando reportes de Organismos Multilaterales (UNESCO, FEM)...",
  "Monitoreando medios especializados EdTech en tiempo real...",
  "Detectando señales débiles en publicaciones académicas...",
  "Filtrando por relevancia estratégica para LATAM...",
  "Verificando integridad informativa y citaciones...",
  "Sintetizando hallazgos en formato académico...",
  "Generando Informe Ejecutivo..."
];

export const TerminalLoader: React.FC = () => {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < LOGS.length) {
        setLines(prev => [...prev, LOGS[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative group mb-10">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl blur opacity-30 animate-pulse"></div>
      <div className="relative bg-gray-900 rounded-xl shadow-2xl p-6 font-mono text-sm border border-gray-800 overflow-hidden backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_8px_rgba(234,179,8,0.6)]"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
          </div>
          <span className="text-gray-500 text-xs font-bold tracking-widest">KERNEL: PROCESSING</span>
        </div>
        <div className="space-y-3 h-64 overflow-y-auto font-mono scrollbar-hide">
          {lines.map((line, index) => (
            <div key={index} className="text-emerald-400 flex gap-3 items-start">
              <span className="text-gray-600 text-xs mt-1">[{new Date().toLocaleTimeString()}]</span>
              <span className="text-emerald-600 mt-0.5">{'>'}</span>
              <span className="leading-tight drop-shadow-[0_0_2px_rgba(52,211,153,0.3)]">{line}</span>
            </div>
          ))}
          <div className="animate-pulse text-emerald-500 font-bold">_</div>
        </div>
      </div>
    </div>
  );
};