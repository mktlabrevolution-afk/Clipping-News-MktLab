import React, { useState, useRef } from 'react';
import { InputSection } from './components/InputSection';
import { TerminalLoader } from './components/TerminalLoader';
import { ReportDisplay } from './components/ReportDisplay';
import { generateEdTechReport } from './services/geminiService';
import { AnalysisRequest, AnalysisResult, AnalysisStatus } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleAnalysisRequest = async (request: AnalysisRequest) => {
    setStatus(AnalysisStatus.ANALYZING);
    setError(null);
    setResult(null);

    try {
      const data = await generateEdTechReport(request);
      setResult(data);
      setStatus(AnalysisStatus.COMPLETE);
      
      // Scroll to report after a short delay for rendering
      setTimeout(() => {
        reportRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);

    } catch (err: any) {
      console.error(err);
      const errorMessage = err?.message && err.message !== "API Key is missing" && err.message !== "Failed to fetch" 
        ? err.message 
        : "Error al conectar con el motor de inteligencia. Verifique su API Key o intente nuevamente.";
      setError(errorMessage);
      setStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-dark">
      {/* Header removed as requested */}

      <main className="flex-grow pt-20 pb-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
          
          {/* Hero Section */}
          <div className="text-center max-w-5xl mx-auto mb-16 animate-fade-in-up">
            
            {/* Logo removed as requested */}

            <h2 className="text-5xl md:text-7xl font-black tracking-tight text-slate-700 mb-8 leading-[1.1] drop-shadow-sm">
              Herramienta de análisis de noticias y novedades de 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-rose ml-3 md:ml-4 block md:inline">
                 Educación
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto font-normal mb-10 leading-relaxed">
              Involucra mejor a tus stakeholders con inteligencia de clase mundial y ahorra a tu equipo de estrategia 10 veces más tiempo.
            </p>
          </div>

          {/* Main Input Card - Acts as the 'Product UI' from the image */}
          <InputSection 
            onSubmit={handleAnalysisRequest} 
            isAnalyzing={status === AnalysisStatus.ANALYZING} 
          />

          {/* Status Indicators */}
          <div className="w-full max-w-5xl mt-12">
            {status === AnalysisStatus.ANALYZING && (
              <div className="animate-fade-in-up">
                <TerminalLoader />
              </div>
            )}

            {status === AnalysisStatus.ERROR && (
              <div className="bg-red-50 border border-red-100 p-6 rounded-2xl shadow-sm animate-fade-in-up text-center">
                <p className="text-red-600 font-medium">{error}</p>
              </div>
            )}

            <div ref={reportRef} className="perspective-1000 mt-12">
              {status === AnalysisStatus.COMPLETE && result && (
                <ReportDisplay result={result} />
              )}
            </div>
          </div>

        </div>
      </main>

      <footer className="border-t border-slate-100 bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 flex justify-center items-center">
          <p className="text-slate-500 text-sm">© 2026 MktLab R'Evolutiuon.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;