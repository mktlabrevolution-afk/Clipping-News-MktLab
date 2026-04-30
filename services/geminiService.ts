import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';
import { AnalysisRequest, AnalysisResult } from '../types';

export const generateEdTechReport = async (request: AnalysisRequest): Promise<AnalysisResult> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Ensure VITE_GEMINI_API_KEY is set in your .env or Vercel environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Define depth-specific instructions
  let depthInstruction = "";
  
  switch (request.reportDepth) {
    case 'Versión Ejecutiva':
      depthInstruction = `
      NIVEL DE PROFUNDIDAD: VERSIÓN EJECUTIVA (C-SUITE)
      - Objetivo: Mirada rápida de las noticias más sobresalientes.
      - Extensión: Breve, sintética y directa al grano.
      - Requisito: Selecciona únicamente las 5-7 noticias de mayor impacto estratégico crítico.
      - Estilo: Bullet points ejecutivos, énfasis en "So What?" (implicaciones inmediatas).
      `;
      break;
    case 'Versión Extendida':
      depthInstruction = `
      NIVEL DE PROFUNDIDAD: VERSIÓN EXTENDIDA (GERENCIA)
      - Objetivo: Información detallada, contexto y doble clic en temas de urgencia media.
      - Extensión: Intermedia. Profundiza en el contexto de cada noticia.
      - Requisito: Cubre entre 10 y 15 noticias relevantes.
      - Estilo: Análisis de causas y consecuencias. Incluye datos de soporte para cada noticia.
      `;
      break;
    case 'Versión Exhaustiva':
      depthInstruction = `
      NIVEL DE PROFUNDIDAD: VERSIÓN EXHAUSTIVA (INVESTIGACIÓN PROFUNDA)
      - Objetivo: Reporte de extensión importante, profundización temática y variedad de fuentes.
      - Extensión: Larga. Cada noticia debe tener un tratamiento superior en longitud a las otras versiones.
      - Requisito CRÍTICO: DEBES presentar AL MENOS 25 noticias de actualidad distintas en la industria de la educación.
      - Requisito de Fuentes: Busca contrastar varias fuentes (cross-referencing) para los temas principales.
      - Estilo: Académico riguroso, exhaustivo, detallando antecedentes históricos si aplica.
      `;
      break;
    default:
      depthInstruction = "Nivel estándar.";
  }

  // Prompt construction based on user input
  const userPrompt = `
    INSTRUCCIONES DE ACTIVACIÓN:
    1. Período de análisis estricto: Desde ${request.startDate} hasta ${request.endDate}. 
       *INSTRUCCIÓN CRÍTICA:* DEBES rechazar y excluir CUALQUIER noticia o fuente cuya fecha de publicación sea anterior a ${request.startDate} o posterior a ${request.endDate}. La precisión temporal es prioritaria.
    2. Prioridades temáticas: ${request.topic}
    3. Enfoque: ${request.focusArea}
    4. Audiencia primaria: ${request.reportDepth}
    
    ${depthInstruction}

    INSTRUCCIÓN DE FORMATO CRÍTICA (CITAS Y ENLACES - PRIORIDAD MÁXIMA):
    - EXCLUYE CUALQUIER DATO NO VERIFICABLE: Usa siempre la herramienta de búsqueda de Google.
    - INCLUYE HIPERVÍNCULOS EN EL TEXTO: Es IMPRESCINDIBLE que integres enlaces Markdown en el texto. Ej: "[HolonIQ](https://www.holoniq.com)".
    - BIBLIOGRAFÍA EXHAUSTIVA Y VISIBLE: En la sección "VII. BIBLIOGRAFÍA RECOMENDADA", es ESTRICTAMENTE OBLIGATORIO que listes TODAS las referencias que utilizaste, mostrando la URL COMPLETA de cada una. No omitas ninguna fuente de donde tomaste datos.

    Genera el INFORME EJECUTIVO siguiendo estrictamente la estructura y el tono académico definidos en tus instrucciones del sistema.
    Asegúrate de verificar fechas.
    IMPORTANTE: Si se solicita la versión exhaustiva, enumera claramente las 25+ noticias.
  `;

  try {
    let response;
    try {
      response = await ai.models.generateContent({
        model: 'gemini-2.5-pro', // Using stable Pro for complex reasoning and academic tone
        contents: userPrompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.3, // Strict adherence to instructions
          topP: 0.85,
          tools: [{ googleSearch: {} }], // Enable grounding
        },
      });
    } catch (primaryError: any) {
      const errorMsg = primaryError?.message || JSON.stringify(primaryError);
      if (errorMsg.includes("503") || errorMsg.includes("UNAVAILABLE") || errorMsg.includes("high demand")) {
        console.warn("Gemini 2.5 Pro (503 UNAVAILABLE). Fallback automático a Gemini 2.5 Flash...");
        response = await ai.models.generateContent({
          model: 'gemini-2.5-flash', // Fallback to Flash
          contents: userPrompt,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.3,
            topP: 0.85,
            tools: [{ googleSearch: {} }], // Enable grounding
          },
        });
      } else {
        throw primaryError;
      }
    }

    const text = response.text;
    const candidate = response.candidates?.[0];
    const groundingMetadata = candidate?.groundingMetadata;

    if (!text) {
      let errorMessage = "El modelo no generó texto.";
      if (candidate?.finishReason) {
        errorMessage += ` Razón: ${candidate.finishReason}.`;
      }
      if (candidate?.safetyRatings) {
         console.warn("Safety Ratings that might have caused the stop:", candidate.safetyRatings);
      }
      throw new Error(errorMessage);
    }

    return {
      markdown: text,
      groundingMetadata
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};