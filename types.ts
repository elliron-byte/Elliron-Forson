
export interface ShowroomItem {
  id: string;
  name: string;
  size: number;
  type: string;
  dataUrl: string;
  curatorTitle: string;
  curatorNote: string;
  timestamp: number;
  category: string;
}

export interface GeminiResponse {
  title: string;
  note: string;
  category: string;
}
