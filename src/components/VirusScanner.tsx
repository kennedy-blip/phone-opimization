import { useState } from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle, Loader2 } from 'lucide-react';
import { ScanResult } from '../types';

interface Props {
  onComplete: (results: ScanResult[]) => void;
  onFix: (id: string) => void;
  results: ScanResult[];
  lastScan: string | null;
}

const virusNames = [
  'Trojan.Android.Banker',
  'Adware.MobileAds',
  'Spyware.KeyLogger',
  'Malware.PhishKit',
  'Riskware.PUP',
  'Trojan.SMS.Sender',
];

export default function VirusScanner({ onComplete, onFix, results, lastScan }: Props) {
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentFile, setCurrentFile] = useState('');
  const [filesScanned, setFilesScanned] = useState(0);

  const virusResults = results.filter((r) => r.type === 'virus');
  const unfixedThreats = virusResults.filter((r) => !r.fixed);

  const startScan = () => {
    setScanning(true);
    setProgress(0);
    setFilesScanned(0);

    const totalFiles = 2847;
    const scanDuration = 5000;
    const interval = 50;
    const steps = scanDuration / interval;
    let currentStep = 0;

    const filePaths = [
      '/system/app/Settings.apk',
      '/data/data/com.whatsapp/',
      '/storage/emulated/0/Download/',
      '/system/framework/',
      '/data/app/com.instagram/',
      '/storage/emulated/0/DCIM/',
      '/system/priv-app/',
      '/data/data/com.facebook/',
    ];

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);
      setFilesScanned(Math.floor((newProgress / 100) * totalFiles));
      setCurrentFile(filePaths[Math.floor(Math.random() * filePaths.length)]);

      if (currentStep >= steps) {
        clearInterval(timer);
        setScanning(false);

        // Generate random results
        const threatCount = Math.floor(Math.random() * 3);
        const newResults: ScanResult[] = [];

        for (let i = 0; i < threatCount; i++) {
          newResults.push({
            id: `virus-${Date.now()}-${i}`,
            name: virusNames[Math.floor(Math.random() * virusNames.length)],
            type: 'virus',
            severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as 'low' | 'medium' | 'high',
            fixed: false,
          });
        }

        onComplete(newResults);
      }
    }, interval);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'text-red-500 bg-red-500/10';
      case 'medium':
        return 'text-orange-500 bg-orange-500/10';
      default:
        return 'text-yellow-500 bg-yellow-500/10';
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center ${
          scanning ? 'bg-blue-500/20 animate-pulse' : unfixedThreats.length > 0 ? 'bg-red-500/20' : 'bg-green-500/20'
        }`}>
          {scanning ? (
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
          ) : unfixedThreats.length > 0 ? (
            <ShieldAlert className="w-12 h-12 text-red-500" />
          ) : (
            <ShieldCheck className="w-12 h-12 text-green-500" />
          )}
        </div>

        {scanning ? (
          <div className="mt-4 space-y-2">
            <p className="text-white font-medium">Scanning for threats...</p>
            <p className="text-gray-400 text-sm truncate max-w-[250px] mx-auto">{currentFile}</p>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-gray-500 text-xs">{filesScanned.toLocaleString()} files scanned</p>
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-white font-medium">
              {unfixedThreats.length > 0
                ? `${unfixedThreats.length} threat${unfixedThreats.length > 1 ? 's' : ''} detected!`
                : 'Your device is secure'}
            </p>
            {lastScan && (
              <p className="text-gray-500 text-sm mt-1">
                Last scan: {new Date(lastScan).toLocaleDateString()} at{' '}
                {new Date(lastScan).toLocaleTimeString()}
              </p>
            )}
          </div>
        )}
      </div>

      {!scanning && unfixedThreats.length > 0 && (
        <div className="space-y-2">
          {unfixedThreats.map((threat) => (
            <div
              key={threat.id}
              className="bg-gray-800/50 rounded-xl p-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${getSeverityColor(threat.severity)}`}>
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{threat.name}</p>
                  <p className="text-gray-500 text-xs capitalize">{threat.severity} risk</p>
                </div>
              </div>
              <button
                onClick={() => onFix(threat.id)}
                className="px-3 py-1.5 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition-colors"
              >
                Fix
              </button>
            </div>
          ))}

          <button
            onClick={() => unfixedThreats.forEach((t) => onFix(t.id))}
            className="w-full py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-medium hover:from-red-600 hover:to-red-700 transition-all"
          >
            Fix All Threats
          </button>
        </div>
      )}

      {!scanning && (
        <button
          onClick={startScan}
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all"
        >
          {lastScan ? 'Scan Again' : 'Start Virus Scan'}
        </button>
      )}
    </div>
  );
}
