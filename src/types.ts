export interface SensitivitySettings {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniperScope: number;
  freeLook: number;
}

export interface Device {
  id: string;
  brand: string;
  model: string;
  ram: string;
  processor: string;
  gpu: string;
  resolution: string;
  refreshRate: string;
  screenSize: string;
  osVersion: string;
  gamingScore: number;
  sensitivity: SensitivitySettings;
  fireButtonSize: number;
  fireButtonPosition: string;
  playstyle: 'Aggressive Rusher' | 'Rifler' | 'Sniper' | 'Balanced';
  fightingRange: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  playstyleReason: string;
}

export type AICoachMode = 'friendly' | 'roast' | 'pro' | 'hype' | 'calm';

export interface UserProfile {
  uid: string;
  nickname: string;
  favoriteWeapon: string;
  preferredAiMode: AICoachMode;
  preferredPlaystyle: string;
}
