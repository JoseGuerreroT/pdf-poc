/**
 * Tipos para el componente PDFViewer
 */

export interface PDFSource {
  /** URL del PDF */
  uri?: string;
  /** Contenido en base64 */
  base64?: string;
  /** Habilitar cache (solo para URLs) */
  cache?: boolean;
}

export interface PDFViewerProps {
  /** Fuente del PDF (URL o base64) */
  source: PDFSource;
  /** Callback cuando se presiona el botón de volver */
  onBack: () => void;
  /** Título opcional para el header */
  title?: string;
  /** Modo horizontal (landscape) - páginas se desplazan horizontalmente */
  horizontal?: boolean;
}

export interface PageInfo {
  current: number;
  total: number;
}

