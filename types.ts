export enum GameState {
  Idle = 'idle',
  Loading = 'loading',
  Playing = 'playing',
  Finished = 'finished',
  Error = 'error',
}

// 1文ごとの統計
export interface Stats {
  kpm: number;
  accuracy: number;
  time: number;
}

// ゲーム全体の最終結果
export interface FinalStats {
  averageKpm: number;
  overallAccuracy: number;
  totalTime: number;
  score: number;
  rank: string;
}
