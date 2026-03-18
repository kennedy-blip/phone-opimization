import { useState } from 'react';
import { ArrowLeft, Home, Smartphone } from 'lucide-react';
import { useAppState } from './hooks/useAppState';
import { FeatureType } from './types';
import Dashboard from './components/Dashboard';
import VirusScanner from './components/VirusScanner';
import CrashScanner from './components/CrashScanner';
import DeepCleaner from './components/DeepCleaner';
import BatteryMonitor from './components/BatteryMonitor';
import SafeFolder from './components/SafeFolder';
import SpeedBooster from './components/SpeedBooster';
import BatteryProtection from './components/BatteryProtection';

const featureTitles: Record<FeatureType, string> = {
  'virus-scan': 'Virus Scanner',
  'crash-scan': 'App Scanner',
  'deep-clean': 'Deep Clean',
  'battery': 'Battery Monitor',
  'safe-folder': 'Safe Folder',
  'boost': 'Speed Boost',
  'battery-protection': 'Battery Protection',
};

export default function App() {
  const [currentFeature, setCurrentFeature] = useState<FeatureType | null>(null);
  const {
    state,
    addBatteryData,
    addSafeFile,
    removeSafeFile,
    addScanResults,
    fixScanResult,
    toggleBatteryProtection,
    updateLastDeepClean,
    updateLastVirusScan,
    updateLastCrashScan,
    incrementBoostCount,
  } = useAppState();

  const handleVirusScanComplete = (results: typeof state.scanResults) => {
    addScanResults(results);
    updateLastVirusScan();
  };

  const handleCrashScanComplete = (results: typeof state.scanResults) => {
    addScanResults(results);
    updateLastCrashScan();
  };

  const renderFeature = () => {
    switch (currentFeature) {
      case 'virus-scan':
        return (
          <VirusScanner
            onComplete={handleVirusScanComplete}
            onFix={fixScanResult}
            results={state.scanResults}
            lastScan={state.lastVirusScan}
          />
        );
      case 'crash-scan':
        return (
          <CrashScanner
            onComplete={handleCrashScanComplete}
            onFix={fixScanResult}
            results={state.scanResults}
            lastScan={state.lastCrashScan}
          />
        );
      case 'deep-clean':
        return (
          <DeepCleaner
            onComplete={updateLastDeepClean}
            lastClean={state.lastDeepClean}
            totalCacheCleared={state.cacheCleared}
          />
        );
      case 'battery':
        return (
          <BatteryMonitor
            batteryHistory={state.batteryHistory}
            onBatteryUpdate={addBatteryData}
            batteryProtection={state.batteryProtection}
          />
        );
      case 'safe-folder':
        return (
          <SafeFolder
            files={state.safeFiles}
            onAddFile={addSafeFile}
            onRemoveFile={removeSafeFile}
          />
        );
      case 'boost':
        return (
          <SpeedBooster
            onBoost={incrementBoostCount}
            boostCount={state.boostCount}
            appsOptimized={state.appsOptimized}
          />
        );
      case 'battery-protection':
        return (
          <BatteryProtection
            isEnabled={state.batteryProtection}
            onToggle={toggleBatteryProtection}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950">
      {/* Status Bar Spacer */}
      <div className="h-safe-top" />
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          {currentFeature ? (
            <>
              <button
                onClick={() => setCurrentFeature(null)}
                className="p-2 -ml-2 rounded-xl hover:bg-white/5 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              <h1 className="text-white font-semibold">
                {featureTitles[currentFeature]}
              </h1>
              <div className="w-9" />
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-white font-semibold text-lg leading-tight">PhoneBoost</h1>
                  <p className="text-gray-500 text-xs">Pro Optimizer</p>
                </div>
              </div>
              <button className="p-2 rounded-xl hover:bg-white/5 transition-colors">
                <Home className="w-5 h-5 text-gray-400" />
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-6 pb-safe-bottom">
        {currentFeature ? (
          <div className="animate-in slide-in-from-right-5 duration-200">
            {renderFeature()}
          </div>
        ) : (
          <div className="animate-in fade-in duration-200">
            <Dashboard state={state} onFeatureSelect={setCurrentFeature} />
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-white/5 pb-safe-bottom">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-around">
          <button
            onClick={() => setCurrentFeature(null)}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
              !currentFeature ? 'text-blue-500 bg-blue-500/10' : 'text-gray-500'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => setCurrentFeature('virus-scan')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
              currentFeature === 'virus-scan' ? 'text-blue-500 bg-blue-500/10' : 'text-gray-500'
            }`}
          >
            <span className="w-5 h-5 relative">
              🛡️
              {state.scanResults.filter(r => r.type === 'virus' && !r.fixed).length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </span>
            <span className="text-xs">Security</span>
          </button>
          <button
            onClick={() => setCurrentFeature('boost')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
              currentFeature === 'boost' ? 'text-emerald-500 bg-emerald-500/10' : 'text-gray-500'
            }`}
          >
            <span className="w-5 h-5">🚀</span>
            <span className="text-xs">Boost</span>
          </button>
          <button
            onClick={() => setCurrentFeature('battery')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
              currentFeature === 'battery' ? 'text-green-500 bg-green-500/10' : 'text-gray-500'
            }`}
          >
            <span className="w-5 h-5">🔋</span>
            <span className="text-xs">Battery</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
