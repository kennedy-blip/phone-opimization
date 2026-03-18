import { useState } from 'react';
import { Shield, BatteryCharging, Zap, Moon, Sun, Wifi, Bluetooth, MapPin, Volume2, Check } from 'lucide-react';

interface OptimizationOption {
  id: string;
  name: string;
  description: string;
  icon: typeof Shield;
  enabled: boolean;
  impact: 'high' | 'medium' | 'low';
}

interface Props {
  isEnabled: boolean;
  onToggle: () => void;
}

export default function BatteryProtection({ isEnabled, onToggle }: Props) {
  const [options, setOptions] = useState<OptimizationOption[]>([
    {
      id: 'smart-charging',
      name: 'Smart Charging',
      description: 'Optimize charging speed to extend battery life',
      icon: BatteryCharging,
      enabled: true,
      impact: 'high',
    },
    {
      id: 'power-save',
      name: 'Power Saving Mode',
      description: 'Reduce background activity and animations',
      icon: Zap,
      enabled: true,
      impact: 'high',
    },
    {
      id: 'dark-mode',
      name: 'Dark Mode',
      description: 'Use dark theme to save OLED battery',
      icon: Moon,
      enabled: true,
      impact: 'medium',
    },
    {
      id: 'auto-brightness',
      name: 'Auto Brightness',
      description: 'Adjust brightness based on environment',
      icon: Sun,
      enabled: true,
      impact: 'medium',
    },
    {
      id: 'wifi-optimize',
      name: 'Wi-Fi Optimization',
      description: 'Disconnect from weak networks',
      icon: Wifi,
      enabled: false,
      impact: 'low',
    },
    {
      id: 'bluetooth-manage',
      name: 'Bluetooth Manager',
      description: 'Turn off when not in use',
      icon: Bluetooth,
      enabled: false,
      impact: 'low',
    },
    {
      id: 'location-optimize',
      name: 'Location Services',
      description: 'Use battery-efficient location mode',
      icon: MapPin,
      enabled: true,
      impact: 'medium',
    },
    {
      id: 'media-optimize',
      name: 'Media Optimization',
      description: 'Reduce volume and vibration',
      icon: Volume2,
      enabled: false,
      impact: 'low',
    },
  ]);

  const toggleOption = (id: string) => {
    setOptions(options.map(opt =>
      opt.id === id ? { ...opt, enabled: !opt.enabled } : opt
    ));
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-green-500/20 text-green-400';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const enabledCount = options.filter(o => o.enabled).length;
  const estimatedSaving = options
    .filter(o => o.enabled)
    .reduce((acc, o) => acc + (o.impact === 'high' ? 15 : o.impact === 'medium' ? 8 : 3), 0);

  return (
    <div className="space-y-4">
      {/* Main Toggle */}
      <div className={`rounded-2xl p-4 transition-all ${
        isEnabled 
          ? 'bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-500/30' 
          : 'bg-gray-800/50'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl ${isEnabled ? 'bg-green-500/20' : 'bg-gray-700'}`}>
              <Shield className={`w-6 h-6 ${isEnabled ? 'text-green-500' : 'text-gray-400'}`} />
            </div>
            <div>
              <h3 className="text-white font-medium">Battery Protection</h3>
              <p className="text-gray-400 text-sm">
                {isEnabled ? 'Active & protecting' : 'Tap to enable'}
              </p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className={`w-14 h-8 rounded-full transition-all relative ${
              isEnabled ? 'bg-green-500' : 'bg-gray-600'
            }`}
          >
            <div className={`absolute w-6 h-6 bg-white rounded-full top-1 transition-all ${
              isEnabled ? 'right-1' : 'left-1'
            }`} />
          </button>
        </div>

        {isEnabled && (
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">{enabledCount} optimizations active</span>
              <span className="text-green-400">~{estimatedSaving}% battery saved</span>
            </div>
          </div>
        )}
      </div>

      {/* Optimization Options */}
      <div className="space-y-2">
        <h4 className="text-gray-400 text-sm px-1">Optimization Settings</h4>
        
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => toggleOption(option.id)}
            disabled={!isEnabled}
            className={`w-full bg-gray-800/50 rounded-xl p-3 flex items-center justify-between transition-all ${
              !isEnabled ? 'opacity-50 cursor-not-allowed' : ''
            } ${option.enabled && isEnabled ? 'ring-1 ring-green-500/30' : ''}`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${
                option.enabled && isEnabled ? 'bg-green-500/20' : 'bg-gray-700'
              }`}>
                <option.icon className={`w-4 h-4 ${
                  option.enabled && isEnabled ? 'text-green-400' : 'text-gray-400'
                }`} />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <p className="text-white text-sm font-medium">{option.name}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getImpactColor(option.impact)}`}>
                    {option.impact}
                  </span>
                </div>
                <p className="text-gray-500 text-xs">{option.description}</p>
              </div>
            </div>
            <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
              option.enabled && isEnabled ? 'bg-green-500' : 'border-2 border-gray-600'
            }`}>
              {option.enabled && isEnabled && <Check className="w-3 h-3 text-white" />}
            </div>
          </button>
        ))}
      </div>

      {/* Quick Tips */}
      <div className="bg-gray-800/50 rounded-xl p-4">
        <h4 className="text-white text-sm font-medium mb-2">Battery Tips</h4>
        <ul className="space-y-1 text-gray-400 text-xs">
          <li>• Keep battery between 20-80% for optimal health</li>
          <li>• Avoid extreme temperatures</li>
          <li>• Use original charger when possible</li>
          <li>• Reduce screen brightness in low light</li>
        </ul>
      </div>
    </div>
  );
}
