export enum AnalysisStatus {
  IDLE = 'idle',
  ANALYZING = 'analyzing',
  COMPLETE = 'complete',
  ERROR = 'error'
}

export type ReportDepth = 'Versión Ejecutiva' | 'Versión Extendida' | 'Versión Exhaustiva';

export interface AnalysisRequest {
  topic: string;
  startDate: string;
  endDate: string;
  focusArea: string;
  reportDepth: ReportDepth;
}

export interface AnalysisResult {
  markdown: string;
  groundingMetadata?: any;
}