import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';
import { AnalysisRequest, AnalysisResult } from '../types';

export const generateEdTechReport = async (request: AnalysisRequest): Promise<AnalysisResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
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
    1. Periodo de análisis: ${request.dateRange}
    2. Prioridades temáticas: ${request.topic}
    3. Enfoque: ${request.focusArea}
    4. Audiencia primaria: ${request.reportDepth}
    
    ${depthInstruction}

    INSTRUCCIÓN DE FORMATO CRÍTICA (CITAS Y ENLACES):
    Al redactar el informe, es IMPRESCINDIBLE que integres los enlaces a las fuentes originales DIRECTAMENTE en el texto utilizando formato Markdown.
    
    CORRECTO: "Según el reporte de [HolonIQ](https://www.holoniq.com/example), la inversión creció..."
    INCORRECTO: "Según el reporte de HolonIQ, la inversión creció... (Fuente: HolonIQ)"
    
    Por favor, busca en la web utilizando Google Search las noticias más recientes y relevantes. Usa las URLs que encuentres en el proceso de "grounding" para crear estos hipervínculos en el texto final.

    Genera el INFORME EJECUTIVO siguiendo estrictamente la estructura y el tono académico definidos en tus instrucciones del sistema.
    Asegúrate de verificar fechas.
    IMPORTANTE: Si se solicita la versión exhaustiva, enumera claramente las 25+ noticias.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro', // Using stable Pro for complex reasoning and academic tone
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.3, // Strict adherence to instructions
        topP: 0.85,
        tools: [{ googleSearch: {} }], // Enable grounding
      },
    });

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