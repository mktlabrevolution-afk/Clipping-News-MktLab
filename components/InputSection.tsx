import React, { useState } from 'react';
import { Button } from './Button';
import { AnalysisRequest, ReportDepth } from '../types';

interface InputSectionProps {
  onSubmit: (request: AnalysisRequest) => void;
  isAnalyzing: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({ onSubmit, isAnalyzing }) => {
  // Rango de fechas - Mutable
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Fixed values
  const [topic] = useState('EdTech e IA en Educación Superior');
  const [focusArea] = useState('Impacto en LATAM');
  
  // Mutable value
  const [reportDepth, setReportDepth] = useState<ReportDepth>('Versión Ejecutiva');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ startDate, endDate, topic, focusArea, reportDepth });
  };

  // Styles
  const fixedInputClasses = "w-full px-6 py-5 bg-slate-50 border-2 border-slate-200 rounded-2xl outline-none transition-all duration-300 font-bold text-xl text-slate-500 placeholder-slate-400 cursor-default select-none";
  
  const activeSelectClasses = "w-full px-6 py-5 bg-white border-2 border-rev-green/30 rounded-2xl outline-none transition-all duration-300 font-bold text-xl text-rev-navy focus:border-rev-green focus:ring-4 focus:ring-rev-green/10 cursor-pointer appearance-none hover:border-rev-green/60";

  const activeDateClasses = "w-full px-4 py-5 bg-white border-2 border-rev-green/30 rounded-2xl outline-none transition-all duration-300 font-bold text-lg text-rev-navy focus:border-rev-green focus:ring-4 focus:ring-rev-green/10 cursor-text hover:border-rev-green/60";

  const labelClasses = "block text-base font-extrabold text-slate-800 mb-3 ml-1 tracking-wide uppercase flex items-center gap-2";
  
  const LockIcon = () => (
    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
    </svg>
  );

  const ChevronDownIcon = () => (
    <svg className="w-6 h-6 text-rev-green absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
  );

  return (
    <div className="relative w-full max-w-6xl mx-auto animate-fade-in-up animation-delay-300 group mt-8">
       {/* Decorative gradient blur */}
      <div className="absolute -inset-[5px] bg-gradient-to-r from-rev-green-light via-rev-navy-lighter to-rev-green rounded-[2.5rem] blur-xl opacity-30 group-hover:opacity-50 transition-all duration-500 group-hover:blur-2xl group-hover:duration-200"></div>
      
      <div className="relative bg-white/95 backdrop-blur-2xl rounded-[2rem] shadow-2xl border border-white/80 overflow-hidden">
        {/* Card Header */}
        <div className="bg-gradient-to-r from-slate-50 to-white px-10 py-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex gap-3">
            <div className="w-4 h-4 rounded-full bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.6)] ring-1 ring-rose-300"></div>
            <div className="w-4 h-4 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)] ring-1 ring-amber-200"></div>
            <div className="w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)] ring-1 ring-emerald-300"></div>
          </div>
          <div className="text-sm font-black font-mono text-slate-400 uppercase tracking-widest flex items-center gap-3">
             <span className="w-3 h-3 rounded-full bg-rev-green animate-pulse shadow-[0_0_10px_rgba(48,157,89,0.8)]"></span>
             MOTOR DE INTELIGENCIA ACTIVO
          </div>
        </div>

        <div className="p-10 md:p-14">
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              
              {/* Date Range - Selectable */}
              <div className="space-y-1">
                <label className={labelClasses}>
                  <span className="text-rev-green">Período de Análisis</span>
                </label>
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className={activeDateClasses}
                    />
                  </div>
                  <span className="text-slate-400 font-bold uppercase text-sm">Al</span>
                  <div className="relative flex-1">
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className={activeDateClasses}
                    />
                  </div>
                </div>
              </div>

              {/* Topic Input - Fixed */}
              <div className="space-y-1">
                <label className={labelClasses}>
                  Foco Temático <LockIcon />
                </label>
                <input
                  type="text"
                  value={topic}
                  readOnly
                  className={fixedInputClasses}
                />
              </div>

              {/* Context Input - Fixed */}
              <div className="space-y-1">
                <label className={labelClasses}>
                  Lente Estratégico <LockIcon />
                </label>
                <input
                  type="text"
                  value={focusArea}
                  readOnly
                  className={fixedInputClasses}
                />
              </div>

              {/* Report Depth - SELECTABLE */}
              <div className="space-y-1 relative">
                <label className={labelClasses}>
                  <span className="text-rev-green">Profundidad del Reporte</span>
                </label>
                <div className="relative">
                  <select
                    value={reportDepth}
                    onChange={(e) => setReportDepth(e.target.value as ReportDepth)}
                    className={activeSelectClasses}
                  >
                    <option value="Versión Ejecutiva">Versión Ejecutiva (CEO/Director)</option>
                    <option value="Versión Extendida">Versión Extendida (Gerencia)</option>
                    <option value="Versión Exhaustiva">Versión Exhaustiva (+25 Noticias)</option>
                  </select>
                  <ChevronDownIcon />
                </div>
              </div>

            </div>

            <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-slate-100 mt-8">
              <p className="text-base text-slate-500 hidden md:flex items-center gap-2 font-semibold">
                <span className="text-rev-green animate-pulse text-2xl">●</span> 
                <span>Impulsado por <span className="text-rev-navy font-bold">Gemini 3 Pro</span></span>
              </p>
              <Button 
                type="submit" 
                isLoading={isAnalyzing} 
                className="w-full md:w-auto bg-rev-green hover:bg-rev-green-light hover:scale-105 hover:shadow-[0_0_30px_rgba(48,157,89,0.4)] transition-all duration-300 !px-12 !py-5 !text-lg !font-bold !rounded-2xl !border-0 shadow-[0_0_20px_rgba(48,157,89,0.2)] tracking-wide text-white"
              >
                {isAnalyzing ? 'PROCESANDO DATOS...' : 'GENERAR INFORME AHORA'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};