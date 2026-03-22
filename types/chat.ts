export interface ChatRequest {
  query: string;
}

export interface ChatResponse {
  answer: string;
}

export interface HistoryItem {
  id: string;
  query: string;
  created_at?: string;
}