import { Shield, Package, Sparkles, Battery, FolderLock, Rocket, Zap, TrendingUp, AlertTriangle } from 'lucide-react';
import { AppState, FeatureType } from '../types';

interface Props {
  state: AppState;
  onFeatureSelect: (feature: FeatureType) => void;
}

const features = [
  {
    id: 'virus-scan' as FeatureType,
    name: 'Virus Scan',
    description: 'Detect & remove threats',
    icon: Shield,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-500/10',
    iconColor: 'text-blue-500',
  },
  {
    id: 'crash-scan' as FeatureType,
    name: 'App Scanner',
    description: 'Fix crashed apps',
    icon: Package,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-500/10',
    iconColor: 'text-purple-500',
  },
  {
    id: 'deep-clean' as FeatureType,
    name: 'Deep Clean',
    description: 'Clear all cache',
    icon: Sparkles,
    color: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-cyan-500/10',
    iconColor: 'text-cyan-500',
  },
  {
    id: 'battery' as FeatureType,
    name: 'Battery',
    description: 'Monitor health',
    icon: Battery,
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-500/10',
    iconColor: 'text-green-500',
  },
  {
    id: 'safe-folder' as FeatureType,
    name: 'Safe Folder',
    description: 'Secure your files',
    icon: FolderLock,
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-amber-500/10',
    iconColor: 'text-amber-500',
  },
  {
    id: 'boost' as FeatureType,
    name: 'Speed Boost',
    description: 'Close background apps',
    icon: Rocket,
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-500/10',
    iconColor: 'text-emerald-500',
  },
  {
    id: 'battery-protection' as FeatureType,
    name: 'Battery Shield',
    description: 'Extend battery life',
    icon: Zap,
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-500/10',
    iconColor: 'text-orange-500',
  },
];

export default function Dashboard({ state, onFeatureSelect }: Props) {
  const unfixedThreats = state.scanResults.filter(r => !r.fixed);
  const deviceScore = Math.max(0, 100 - unfixedThreats.length * 15);

  return (
    <div className="space-y-6">
      {/* Health Score Card */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-400 text-sm">Device Health</h2>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-bold text-white">{deviceScore}</span>
                <span className="text-gray-400 text-sm">/100</span>
              </div>
              <p className={`text-sm mt-1 ${
                deviceScore >= 80 ? 'text-green-400' : 
                deviceScore >= 50 ? 'text-yellow-400' : 'text-red-400'
              }`}>
                {deviceScore >= 80 ? 'Excellent' : 
                 deviceScore >= 50 ? 'Needs Attention' : 'Critical'}
              </p>
            </div>
            
            {/* Circular Progress */}
            <div className="relative w-24 h-24">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-gray-700"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${deviceScore * 2.51} 251`}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <TrendingUp className={`w-8 h-8 ${
                  deviceScore >= 80 ? 'text-green-500' : 
                  deviceScore >= 50 ? 'text-yellow-500' : 'text-red-500'
                }`} />
              </div>
            </div>
          </div>

          {unfixedThreats.length > 0 && (
            <div className="mt-4 flex items-center gap-2 bg-red-500/10 rounded-xl p-3">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <span className="text-red-400 text-sm">
                {unfixedThreats.length} issue{unfixedThreats.length > 1 ? 's' : ''} detected - tap to fix
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gray-800/50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-white">{state.threatsFixed}</p>
          <p className="text-gray-500 text-xs">Threats Fixed</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-white">{(state.cacheCleared / 1024).toFixed(1)}GB</p>
          <p className="text-gray-500 text-xs">Cache Cleared</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-white">{state.boostCount}</p>
          <p className="text-gray-500 text-xs">Boosts</p>
        </div>
      </div>

      {/* Features Grid */}
      <div>
        <h3 className="text-white font-medium mb-3 px-1">Optimization Tools</h3>
        <div className="grid grid-cols-2 gap-3">
          {features.map((feature) => (
            <button
              key={feature.id}
              onClick={() => onFeatureSelect(feature.id)}
              className={`${feature.bgColor} rounded-2xl p-4 text-left transition-all hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              <feature.icon className={`w-8 h-8 ${feature.iconColor}`} />
              <h4 className="text-white font-medium mt-3">{feature.name}</h4>
              <p className="text-gray-400 text-xs mt-0.5">{feature.description}</p>
              
              {/* Badge for active protection */}
              {feature.id === 'battery-protection' && state.batteryProtection && (
                <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full" />
              )}
              {feature.id === 'safe-folder' && state.safeFiles.length > 0 && (
                <div className="absolute top-2 right-2 bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded-full">
                  {state.safeFiles.length}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Battery Protection Quick Toggle */}
      <div className={`rounded-2xl p-4 flex items-center justify-between ${
        state.batteryProtection 
          ? 'bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20' 
          : 'bg-gray-800/50'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${state.batteryProtection ? 'bg-green-500/20' : 'bg-gray-700'}`}>
            <Zap className={`w-5 h-5 ${state.batteryProtection ? 'text-green-500' : 'text-gray-400'}`} />
          </div>
          <div>
            <p className="text-white font-medium">Battery Protection</p>
            <p className="text-gray-500 text-xs">
              {state.batteryProtection ? 'Active & optimizing' : 'Tap to enable'}
            </p>
          </div>
        </div>
        <div className={`w-3 h-3 rounded-full ${state.batteryProtection ? 'bg-green-500' : 'bg-gray-600'}`} />
      </div>
    </div>
  );
}
