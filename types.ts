
export type AppleStatus = 'active' | 'selected' | 'matched' | 'error';

export interface AppleData {
  id: number;
  value: number;
  status: AppleStatus;
}

export interface GameState {
  apples: AppleData[];
  score: number;
  selectedIds: number[];
  isProcessing: boolean;
}
