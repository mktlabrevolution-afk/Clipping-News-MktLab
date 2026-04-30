import React, { useRef, useState } from 'react';
import { AnalysisResult } from '../types';
import { Button } from './Button';

interface ReportDisplayProps {
  result: AnalysisResult;
}

declare global {
  interface Window {
    html2pdf: any;
  }
}

export const ReportDisplay: React.FC<ReportDisplayProps> = ({ result }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPDF = () => {
    if (!contentRef.current || !window.html2pdf) return;
    setIsDownloading(true);

    const element = contentRef.current;
    const opt = {
      margin: [10, 10, 10, 10], // top, left, bottom, right in mm
      filename: `Reporte_EdIntel_${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, // Higher scale for better resolution
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    window.html2pdf().set(opt).from(element).save().then(() => {
      setIsDownloading(false);
    });
  };

  // Helper to render formatted text: Bolds and Links
  const renderFormattedText = (text: string) => {
    // Regex matches [Link Text](URL) OR **Bold Text** OR *Bold Text*
    const parts = text.split(/(\[.*?\]\(.*?\))|(\*\*.*?\*\*)|(\*.*?\*)/g).filter(part => part !== undefined && part !== "");

    return parts.map((part, i) => {
      // Handle Markdown Links: [Title](URL)
      if (part.match(/^\[.*?\]\(.*?\)$/)) {
        const match = part.match(/^\[(.*?)\]\((.*?)\)$/);
        if (match) {
          const [, linkText, linkUrl] = match;
          return (
            <a 
              key={i} 
              href={linkUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-rev-green font-medium underline decoration-rev-green/30 hover:decoration-rev-green hover:text-rev-green-light transition-colors"
            >
              {linkText}
            </a>
          );
        }
      }

      // Handle Bold: **Text**
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      
      // Handle Bold/Italic: *Text*
      if (part.startsWith('*') && part.endsWith('*')) {
        return <strong key={i} className="font-bold text-slate-900">{part.slice(1, -1)}</strong>;
      }

      // Plain Text
      return part;
    });
  };

  const processText = (text: string) => {
    return text.split('\n').map((line, index) => {
      const trimmedLine = line.trim();
      
      // Main Headers (#, ##, ###)
      const headerMatch = trimmedLine.match(/^(#{1,6})\s+(.*)/);
      if (headerMatch) {
        const level = headerMatch[1].length;
        const content = headerMatch[2];
        if (level <= 2) {
          return (
            <h3 key={index} className="text-2xl font-bold text-rev-navy mt-12 mb-6 tracking-tight flex items-center gap-3">
              <span className="w-2 h-8 bg-rev-green rounded-full"></span>
              {renderFormattedText(content)}
            </h3>
          );
        } else {
          return (
            <h4 key={index} className="text-xl font-semibold text-slate-800 mt-8 mb-4">
              {renderFormattedText(content)}
            </h4>
          );
        }
      }
      
      // Bold items which are often category labels - Standalone
      if (trimmedLine.startsWith('**') && trimmedLine.endsWith('**')) {
        return (
          <p key={index} className="font-semibold text-rev-green mt-6 mb-2 text-lg">
             {renderFormattedText(trimmedLine)}
          </p>
        );
      }
      
      // List items (- or *)
      const listMatch = trimmedLine.match(/^[-*]\s+(.*)/);
      if (listMatch) {
        return (
          <li key={index} className="ml-5 mb-3 text-slate-600 leading-relaxed pl-2 list-none relative before:content-[''] before:absolute before:left-[-1.25rem] before:top-2.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-rev-green">
            {renderFormattedText(listMatch[1])}
          </li>
        );
      }

      // Empty lines
      if (trimmedLine === '') {
        return <div key={index} className="h-4"></div>;
      }

      // Standard paragraphs
      return (
        <p key={index} className="text-slate-600 leading-8 mb-4 font-normal text-lg">
          {renderFormattedText(trimmedLine)}
        </p>
      );
    });
  };

  return (
    <div className="relative animate-fade-in-up">
      {/* Action Bar (Outside of PDF) */}
      <div className="flex justify-end mb-4">
        <Button 
          onClick={handleDownloadPDF}
          isLoading={isDownloading}
          className="bg-rev-navy hover:bg-rev-navy-light text-white shadow-lg border border-white/20 !rounded-xl !px-6 !py-3 flex items-center gap-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(14,22,59,0.4)]"
        >
          {!isDownloading && (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          )}
          {isDownloading ? 'Generando PDF...' : 'Descargar Reporte PDF'}
        </Button>
      </div>

      <div className="relative rounded-[2rem] shadow-card border border-slate-100 overflow-hidden">
        
        {/* Printable Area Wrapper with Textured/Gradient Background */}
        <div 
          ref={contentRef}
          className="bg-gradient-to-br from-white via-slate-50 to-blue-50/30"
        >
          {/* Report Header */}
          <div className="bg-white/50 backdrop-blur-sm px-8 py-8 md:px-12 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
             <div>
                 <h2 className="text-3xl font-bold text-rev-navy tracking-tight">Informe Ejecutivo</h2>
                 <p className="text-slate-500 mt-1">Generado por Agente EdIntel AI</p>
             </div>
             <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-slate-600">{new Date().toLocaleDateString('es-ES')}</span>
             </div>
          </div>

          {/* Report Content */}
          <div className="p-8 md:p-12 max-w-none">
            <div className="prose prose-lg prose-slate max-w-full">
                {processText(result.markdown)}
            </div>
          </div>

          {/* Footer / Citations / Grounding */}
          {result.groundingMetadata?.groundingChunks && (
            <div className="bg-white/60 px-8 py-10 md:px-12 border-t border-slate-100 break-inside-avoid">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                Bibliografía y Fuentes Verificadas (Anexo)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {result.groundingMetadata.groundingChunks.map((chunk: any, i: number) => {
                   if (chunk.web?.uri) {
                     return (
                       <a 
                        key={i} 
                        href={chunk.web.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center p-4 bg-white border border-slate-200 rounded-xl hover:border-rev-green hover:shadow-lg transition-all duration-300 group text-decoration-none"
                       >
                         <div className="w-10 h-10 rounded-lg bg-rev-gray-light flex items-center justify-center mr-4 text-rev-navy group-hover:bg-rev-green group-hover:text-white transition-colors">
                            <span className="font-bold text-sm">{i + 1}</span>
                         </div>
                         <div className="flex-1 min-w-0">
                           <p className="text-sm font-bold text-slate-900 truncate group-hover:text-rev-green transition-colors">{chunk.web.title || "Referencia de Fuente"}</p>
                           <p className="text-xs text-slate-400 truncate mt-0.5">{chunk.web.uri}</p>
                         </div>
                       </a>
                     )
                   }
                   return null;
                 })}
              </div>
            </div>
          )}
          
          {/* PDF Footer Branding */}
          <div className="hidden bg-slate-50 px-12 py-6 text-center border-t border-slate-100 text-slate-400 text-xs font-mono">
            GENERADO POR MOTOR DE INTELIGENCIA DE EDUCACIÓN
          </div>
        </div>
      </div>
    </div>
  );
};