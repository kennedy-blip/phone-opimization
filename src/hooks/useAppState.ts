import { useLocalStorage } from './useLocalStorage';
import { AppState, SafeFile, ScanResult, BatteryData } from '../types';

const initialState: AppState = {
  batteryHistory: [],
  safeFiles: [],
  scanResults: [],
  batteryProtection: false,
  lastDeepClean: null,
  lastVirusScan: null,
  lastCrashScan: null,
  boostCount: 0,
  cacheCleared: 0,
  threatsFixed: 0,
  appsOptimized: 0,
};

export function useAppState() {
  const [state, setState] = useLocalStorage<AppState>('phoneboost-state', initialState);

  const addBatteryData = (data: BatteryData) => {
    setState((prev) => ({
      ...prev,
      batteryHistory: [...prev.batteryHistory.slice(-23), data],
    }));
  };

  const addSafeFile = (file: SafeFile) => {
    setState((prev) => ({
      ...prev,
      safeFiles: [...prev.safeFiles, file],
    }));
  };

  const removeSafeFile = (id: string) => {
    setState((prev) => ({
      ...prev,
      safeFiles: prev.safeFiles.filter((f) => f.id !== id),
    }));
  };

  const addScanResults = (results: ScanResult[]) => {
    setState((prev) => ({
      ...prev,
      scanResults: [...prev.scanResults, ...results],
    }));
  };

  const fixScanResult = (id: string) => {
    setState((prev) => ({
      ...prev,
      scanResults: prev.scanResults.map((r) =>
        r.id === id ? { ...r, fixed: true } : r
      ),
      threatsFixed: prev.threatsFixed + 1,
    }));
  };

  const clearScanResults = () => {
    setState((prev) => ({
      ...prev,
      scanResults: [],
    }));
  };

  const toggleBatteryProtection = () => {
    setState((prev) => ({
      ...prev,
      batteryProtection: !prev.batteryProtection,
    }));
  };

  const updateLastDeepClean = (cacheSize: number) => {
    setState((prev) => ({
      ...prev,
      lastDeepClean: new Date().toISOString(),
      cacheCleared: prev.cacheCleared + cacheSize,
    }));
  };

  const updateLastVirusScan = () => {
    setState((prev) => ({
      ...prev,
      lastVirusScan: new Date().toISOString(),
    }));
  };

  const updateLastCrashScan = () => {
    setState((prev) => ({
      ...prev,
      lastCrashScan: new Date().toISOString(),
    }));
  };

  const incrementBoostCount = () => {
    setState((prev) => ({
      ...prev,
      boostCount: prev.boostCount + 1,
      appsOptimized: prev.appsOptimized + Math.floor(Math.random() * 10) + 5,
    }));
  };

  return {
    state,
    addBatteryData,
    addSafeFile,
    removeSafeFile,
    addScanResults,
    fixScanResult,
    clearScanResults,
    toggleBatteryProtection,
    updateLastDeepClean,
    updateLastVirusScan,
    updateLastCrashScan,
    incrementBoostCount,
  };
}
