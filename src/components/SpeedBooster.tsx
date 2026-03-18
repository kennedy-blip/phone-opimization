import { useState, useEffect } from 'react';
import { Rocket, Loader2, CheckCircle, Cpu, MemoryStick, Gauge, X } from 'lucide-react';

interface RunningApp {
  name: string;
  memory: number;
  selected: boolean;
}

interface Props {
  onBoost: () => void;
  boostCount: number;
  appsOptimized: number;
}

const appList = [
  'WhatsApp', 'Instagram', 'Facebook', 'Chrome', 'YouTube', 
  'Spotify', 'Netflix', 'TikTok', 'Twitter', 'Snapchat',
  'Gmail', 'Maps', 'Camera', 'Gallery', 'Messages'
];

export default function SpeedBooster({ onBoost, boostCount, appsOptimized }: Props) {
  const [scanning, setScanning] = useState(false);
  const [boosting, setBoosting] = useState(false);
  const [boostComplete, setBoostComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [apps, setApps] = useState<RunningApp[]>([]);
  const [memoryBefore, setMemoryBefore] = useState(0);
  const [memoryFreed, setMemoryFreed] = useState(0);

  const [systemStats, setSystemStats] = useState({
    cpuUsage: 45,
    ramUsage: 68,
    temperature: 35,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStats({
        cpuUsage: Math.floor(30 + Math.random() * 40),
        ramUsage: Math.floor(50 + Math.random() * 30),
        temperature: Math.floor(30 + Math.random() * 15),
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const startScan = () => {
    setScanning(true);
    setProgress(0);
    setBoostComplete(false);

    const scanDuration = 2000;
    const interval = 50;
    const steps = scanDuration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setScanning(false);
        
        // Generate running apps
        const numApps = Math.floor(5 + Math.random() * 6);
        const shuffled = [...appList].sort(() => Math.random() - 0.5);
        const runningApps: RunningApp[] = shuffled.slice(0, numApps).map(name => ({
          name,
          memory: Math.floor(50 + Math.random() * 200),
          selected: true,
        }));
        setApps(runningApps);
        setMemoryBefore(runningApps.reduce((acc, app) => acc + app.memory, 0));
      }
    }, interval);
  };

  const toggleApp = (index: number) => {
    setApps(apps.map((app, i) => 
      i === index ? { ...app, selected: !app.selected } : app
    ));
  };

  const startBoost = () => {
    setBoosting(true);
    setProgress(0);

    const boostDuration = 2500;
    const interval = 50;
    const steps = boostDuration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setBoosting(false);
        setBoostComplete(true);
        const freed = apps.filter(a => a.selected).reduce((acc, a) => acc + a.memory, 0);
        setMemoryFreed(freed);
        setApps([]);
        onBoost();
      }
    }, interval);
  };

  const selectedMemory = apps.filter(a => a.selected).reduce((acc, a) => acc + a.memory, 0);

  if (boostComplete) {
    return (
      <div className="space-y-4">
        <div className="text-center">
          <div className="mx-auto w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center animate-bounce">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h3 className="text-white font-medium mt-4">Boost Complete!</h3>
          <p className="text-green-400 text-2xl font-bold mt-2">{memoryFreed} MB</p>
          <p className="text-gray-400 text-sm">memory freed</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-800/50 rounded-xl p-3 text-center">
            <p className="text-gray-400 text-sm">Total Boosts</p>
            <p className="text-white text-xl font-bold">{boostCount}</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-3 text-center">
            <p className="text-gray-400 text-sm">Apps Optimized</p>
            <p className="text-white text-xl font-bold">{appsOptimized}</p>
          </div>
        </div>

        <button
          onClick={() => setBoostComplete(false)}
          className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all"
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* System Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-gray-800/50 rounded-xl p-3 text-center">
          <Cpu className="w-5 h-5 mx-auto text-blue-400" />
          <p className="text-white font-medium mt-1">{systemStats.cpuUsage}%</p>
          <p className="text-gray-500 text-xs">CPU</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-3 text-center">
          <MemoryStick className="w-5 h-5 mx-auto text-purple-400" />
          <p className="text-white font-medium mt-1">{systemStats.ramUsage}%</p>
          <p className="text-gray-500 text-xs">RAM</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-3 text-center">
          <Gauge className="w-5 h-5 mx-auto text-orange-400" />
          <p className="text-white font-medium mt-1">{systemStats.temperature}°C</p>
          <p className="text-gray-500 text-xs">Temp</p>
        </div>
      </div>

      {(scanning || boosting) ? (
        <div className="text-center py-4">
          <div className="mx-auto w-24 h-24 rounded-full bg-emerald-500/20 animate-pulse flex items-center justify-center">
            <Loader2 className="w-12 h-12 text-emerald-500 animate-spin" />
          </div>
          <p className="text-white font-medium mt-4">
            {scanning ? 'Finding background apps...' : 'Boosting performance...'}
          </p>
          <div className="w-full bg-gray-700 rounded-full h-2 mt-3">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : apps.length > 0 ? (
        <>
          <div className="text-center">
            <p className="text-white font-medium">{apps.length} background apps found</p>
            <p className="text-emerald-400 text-lg font-bold">{memoryBefore} MB in use</p>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {apps.map((app, index) => (
              <button
                key={index}
                onClick={() => toggleApp(index)}
                className={`w-full bg-gray-800/50 rounded-xl p-3 flex items-center justify-between transition-all ${
                  app.selected ? 'ring-1 ring-emerald-500/50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                    app.selected ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-700 text-gray-400'
                  }`}>
                    {app.name[0]}
                  </div>
                  <div className="text-left">
                    <p className="text-white text-sm font-medium">{app.name}</p>
                    <p className="text-gray-500 text-xs">{app.memory} MB</p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  app.selected ? 'bg-emerald-500' : 'border-2 border-gray-600'
                }`}>
                  {app.selected && <X className="w-3 h-3 text-white" />}
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={startBoost}
            disabled={selectedMemory === 0}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Rocket className="w-5 h-5" />
            Close Apps & Boost ({selectedMemory} MB)
          </button>
        </>
      ) : (
        <>
          <div className="text-center py-4">
            <div className="mx-auto w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Rocket className="w-12 h-12 text-emerald-500" />
            </div>
            <h3 className="text-white font-medium mt-4">Speed Boost</h3>
            <p className="text-gray-400 text-sm mt-1">Close background apps to free memory</p>
          </div>

          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Total boosts</span>
              <span className="text-white font-medium">{boostCount}</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-gray-400 text-sm">Apps optimized</span>
              <span className="text-white font-medium">{appsOptimized}</span>
            </div>
          </div>

          <button
            onClick={startScan}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all"
          >
            Start Speed Boost
          </button>
        </>
      )}
    </div>
  );
}
