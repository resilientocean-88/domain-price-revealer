
export interface PropertyResult {
  address: string;
  revealedPrice: string;
  description: string;
  sourceUrls: { title: string; uri: string }[];
  timestamp: number;
  id: string;
  features?: {
    beds?: number;
    baths?: number;
    cars?: number;
  };
}

export interface SearchHistory {
  id: string;
  address: string;
  timestamp: number;
}
