import { useState } from 'react';
import { Package, PackageX, PackageCheck, Loader2, Wrench } from 'lucide-react';
import { ScanResult } from '../types';

interface Props {
  onComplete: (results: ScanResult[]) => void;
  onFix: (id: string) => void;
  results: ScanResult[];
  lastScan: string | null;
}

const appNames = [
  'com.android.systemui',
  'com.google.android.gms',
  'com.whatsapp',
  'com.instagram.android',
  'com.facebook.katana',
  'com.spotify.music',
  'com.twitter.android',
  'com.snapchat.android',
];

export default function CrashScanner({ onComplete, onFix, results, lastScan }: Props) {
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentApp, setCurrentApp] = useState('');
  const [appsScanned, setAppsScanned] = useState(0);

  const crashResults = results.filter((r) => r.type === 'crash');
  const unfixedCrashes = crashResults.filter((r) => !r.fixed);

  const startScan = () => {
    setScanning(true);
    setProgress(0);
    setAppsScanned(0);

    const totalApps = 127;
    const scanDuration = 4000;
    const interval = 50;
    const steps = scanDuration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);
      setAppsScanned(Math.floor((newProgress / 100) * totalApps));
      setCurrentApp(appNames[Math.floor(Math.random() * appNames.length)]);

      if (currentStep >= steps) {
        clearInterval(timer);
        setScanning(false);

        // Generate random crash results
        const crashCount = Math.floor(Math.random() * 4);
        const newResults: ScanResult[] = [];

        for (let i = 0; i < crashCount; i++) {
          newResults.push({
            id: `crash-${Date.now()}-${i}`,
            name: appNames[Math.floor(Math.random() * appNames.length)],
            type: 'crash',
            severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as 'low' | 'medium' | 'high',
            size: `${(Math.random() * 50 + 10).toFixed(1)} MB`,
            fixed: false,
          });
        }

        onComplete(newResults);
      }
    }, interval);
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-500/20 text-red-400';
      case 'medium':
        return 'bg-orange-500/20 text-orange-400';
      default:
        return 'bg-yellow-500/20 text-yellow-400';
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center ${
          scanning ? 'bg-purple-500/20 animate-pulse' : unfixedCrashes.length > 0 ? 'bg-orange-500/20' : 'bg-green-500/20'
        }`}>
          {scanning ? (
            <Loader2 className="w-12 h-12 text-purple-500 animate-spin" />
          ) : unfixedCrashes.length > 0 ? (
            <PackageX className="w-12 h-12 text-orange-500" />
          ) : (
            <PackageCheck className="w-12 h-12 text-green-500" />
          )}
        </div>

        {scanning ? (
          <div className="mt-4 space-y-2">
            <p className="text-white font-medium">Analyzing apps...</p>
            <p className="text-gray-400 text-sm truncate max-w-[250px] mx-auto">{currentApp}</p>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-purple-500 h-2 rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-gray-500 text-xs">{appsScanned} apps analyzed</p>
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-white font-medium">
              {unfixedCrashes.length > 0
                ? `${unfixedCrashes.length} problematic app${unfixedCrashes.length > 1 ? 's' : ''} found`
                : 'All apps are healthy'}
            </p>
            {lastScan && (
              <p className="text-gray-500 text-sm mt-1">
                Last scan: {new Date(lastScan).toLocaleDateString()}
              </p>
            )}
          </div>
        )}
      </div>

      {!scanning && unfixedCrashes.length > 0 && (
        <div className="space-y-2">
          {unfixedCrashes.map((crash) => (
            <div
              key={crash.id}
              className="bg-gray-800/50 rounded-xl p-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gray-700">
                  <Package className="w-4 h-4 text-gray-300" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium truncate max-w-[140px]">
                    {crash.name}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getSeverityBadge(crash.severity)}`}>
                      {crash.severity}
                    </span>
                    <span className="text-gray-500 text-xs">{crash.size}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onFix(crash.id)}
                className="p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
              >
                <Wrench className="w-4 h-4" />
              </button>
            </div>
          ))}

          <button
            onClick={() => unfixedCrashes.forEach((c) => onFix(c.id))}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-medium hover:from-purple-600 hover:to-purple-700 transition-all"
          >
            Fix All Apps
          </button>
        </div>
      )}

      {!scanning && (
        <button
          onClick={startScan}
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-medium hover:from-purple-600 hover:to-purple-700 transition-all"
        >
          {lastScan ? 'Scan Again' : 'Scan for Crashed Apps'}
        </button>
      )}
    </div>
  );
}
