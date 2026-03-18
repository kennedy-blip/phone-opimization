import { useState } from 'react';
import { Trash2, Sparkles, Loader2, Check, FileX, Image, Film, Archive } from 'lucide-react';

interface CleaningItem {
  name: string;
  type: 'cache' | 'temp' | 'thumb' | 'log';
  size: number;
  selected: boolean;
  icon: typeof Trash2;
}

interface Props {
  onComplete: (cacheSize: number) => void;
  lastClean: string | null;
  totalCacheCleared: number;
}

export default function DeepCleaner({ onComplete, lastClean, totalCacheCleared }: Props) {
  const [scanning, setScanning] = useState(false);
  const [cleaning, setCleaning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [items, setItems] = useState<CleaningItem[]>([]);
  const [scanned, setScanned] = useState(false);

  const generateItems = (): CleaningItem[] => [
    { name: 'App Cache', type: 'cache', size: Math.floor(Math.random() * 500 + 200), selected: true, icon: Archive },
    { name: 'Temporary Files', type: 'temp', size: Math.floor(Math.random() * 300 + 100), selected: true, icon: FileX },
    { name: 'Thumbnails', type: 'thumb', size: Math.floor(Math.random() * 150 + 50), selected: true, icon: Image },
    { name: 'Log Files', type: 'log', size: Math.floor(Math.random() * 100 + 20), selected: true, icon: FileX },
    { name: 'Downloaded Files', type: 'temp', size: Math.floor(Math.random() * 400 + 100), selected: false, icon: Film },
    { name: 'Residual Files', type: 'cache', size: Math.floor(Math.random() * 200 + 50), selected: true, icon: Trash2 },
  ];

  const startScan = () => {
    setScanning(true);
    setProgress(0);
    setScanned(false);

    const scanDuration = 3000;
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
        setItems(generateItems());
        setScanned(true);
      }
    }, interval);
  };

  const toggleItem = (index: number) => {
    setItems(items.map((item, i) => 
      i === index ? { ...item, selected: !item.selected } : item
    ));
  };

  const toggleAll = () => {
    const allSelected = items.every(i => i.selected);
    setItems(items.map(item => ({ ...item, selected: !allSelected })));
  };

  const startCleaning = () => {
    setCleaning(true);
    setProgress(0);

    const cleanDuration = 2500;
    const interval = 50;
    const steps = cleanDuration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setCleaning(false);
        const totalCleaned = items.filter(i => i.selected).reduce((acc, i) => acc + i.size, 0);
        onComplete(totalCleaned);
        setScanned(false);
        setItems([]);
      }
    }, interval);
  };

  const totalSize = items.filter(i => i.selected).reduce((acc, i) => acc + i.size, 0);

  const formatSize = (mb: number) => {
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(1)} GB`;
    }
    return `${mb} MB`;
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center ${
          scanning || cleaning ? 'bg-cyan-500/20 animate-pulse' : scanned ? 'bg-orange-500/20' : 'bg-cyan-500/20'
        }`}>
          {scanning || cleaning ? (
            <Loader2 className="w-12 h-12 text-cyan-500 animate-spin" />
          ) : scanned ? (
            <Trash2 className="w-12 h-12 text-orange-500" />
          ) : (
            <Sparkles className="w-12 h-12 text-cyan-500" />
          )}
        </div>

        {(scanning || cleaning) ? (
          <div className="mt-4 space-y-2">
            <p className="text-white font-medium">
              {scanning ? 'Analyzing storage...' : 'Cleaning...'}
            </p>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-cyan-500 h-2 rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-gray-500 text-xs">{Math.round(progress)}% complete</p>
          </div>
        ) : scanned ? (
          <div className="mt-4">
            <p className="text-white font-medium">Junk files found</p>
            <p className="text-cyan-400 text-2xl font-bold mt-1">{formatSize(totalSize)}</p>
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-white font-medium">Deep Clean</p>
            <p className="text-gray-500 text-sm mt-1">
              Total cleared: {formatSize(totalCacheCleared)}
            </p>
            {lastClean && (
              <p className="text-gray-500 text-xs mt-1">
                Last clean: {new Date(lastClean).toLocaleDateString()}
              </p>
            )}
          </div>
        )}
      </div>

      {scanned && !cleaning && (
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-gray-400 text-sm">Select items to clean</span>
            <button
              onClick={toggleAll}
              className="text-cyan-400 text-sm hover:text-cyan-300"
            >
              {items.every(i => i.selected) ? 'Deselect All' : 'Select All'}
            </button>
          </div>

          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => toggleItem(index)}
              className={`w-full bg-gray-800/50 rounded-xl p-3 flex items-center justify-between transition-all ${
                item.selected ? 'ring-1 ring-cyan-500/50' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${item.selected ? 'bg-cyan-500/20' : 'bg-gray-700'}`}>
                  <item.icon className={`w-4 h-4 ${item.selected ? 'text-cyan-400' : 'text-gray-400'}`} />
                </div>
                <div className="text-left">
                  <p className="text-white text-sm font-medium">{item.name}</p>
                  <p className="text-gray-500 text-xs">{item.size} MB</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                item.selected ? 'bg-cyan-500 border-cyan-500' : 'border-gray-600'
              }`}>
                {item.selected && <Check className="w-3 h-3 text-white" />}
              </div>
            </button>
          ))}

          <button
            onClick={startCleaning}
            disabled={totalSize === 0}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl font-medium hover:from-cyan-600 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clean {formatSize(totalSize)}
          </button>
        </div>
      )}

      {!scanning && !cleaning && !scanned && (
        <button
          onClick={startScan}
          className="w-full py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl font-medium hover:from-cyan-600 hover:to-cyan-700 transition-all"
        >
          Start Deep Clean
        </button>
      )}
    </div>
  );
}
