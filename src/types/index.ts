export interface SafeFile {
  id: string;
  name: string;
  type: 'image' | 'document' | 'video' | 'other';
  size: string;
  dateAdded: string;
  content?: string;
}

export interface ScanResult {
  id: string;
  name: string;
  type: 'virus' | 'crash' | 'cache';
  severity: 'low' | 'medium' | 'high';
  size?: string;
  fixed: boolean;
}

export interface BatteryData {
  time: string;
  level: number;
  charging: boolean;
}

export interface AppState {
  batteryHistory: BatteryData[];
  safeFiles: SafeFile[];
  scanResults: ScanResult[];
  batteryProtection: boolean;
  lastDeepClean: string | null;
  lastVirusScan: string | null;
  lastCrashScan: string | null;
  boostCount: number;
  cacheCleared: number;
  threatsFixed: number;
  appsOptimized: number;
}

export type FeatureType = 
  | 'virus-scan' 
  | 'crash-scan' 
  | 'deep-clean' 
  | 'battery' 
  | 'safe-folder' 
  | 'boost' 
  | 'battery-protection';
