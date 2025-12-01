export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

// Defining image placeholders based on the provided screenshots
export const PLACEHOLDER_IMAGES = {
  LOGO: "https://placehold.co/400x150/002f5d/ffffff?text=DATEC+Logo",
  // Image with dark sidebar and anomaly gallery
  DASHBOARD_MAIN: "https://placehold.co/1200x800/f3f4f6/002f5d?text=Dashboard+Visao+Geral+Com+Sidebar", 
  // Image with white background, filters, and pie charts
  DASHBOARD_DETAIL: "https://placehold.co/1200x800/ffffff/f47920?text=Detalhes+do+Lote+Graficos",
  // Real photo of chickens hanging
  CHICKEN_LINE: "https://placehold.co/800x600/333333/ffffff?text=Foto+Linha+de+Producao",
  // Real photo of feet with bounding boxes
  AI_VISION: "https://placehold.co/800x600/333333/00ff00?text=Visao+Computacional+Bounding+Box",
  // Image with line charts and bar charts
  REPORT: "https://placehold.co/1200x600/ffffff/002f5d?text=Relatorio+Desempenho+Graficos",
};