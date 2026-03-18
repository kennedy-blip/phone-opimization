import { useState, useEffect } from 'react';
import { Battery, BatteryCharging, BatteryFull, BatteryLow, BatteryMedium, BatteryWarning, Zap, Clock, ThermometerSun } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { BatteryData } from '../types';

interface Props {
  batteryHistory: BatteryData[];
  onBatteryUpdate: (data: BatteryData) => void;
  batteryProtection: boolean;
}

export default function BatteryMonitor({ batteryHistory, onBatteryUpdate, batteryProtection }: Props) {
  const [currentBattery, setCurrentBattery] = useState({
    level: 75,
    charging: false,
    health: 'Good',
    temperature: 28,
    voltage: 4.2,
    capacity: 4500,
    currentCapacity: 3825,
  });

  useEffect(() => {
    // Simulate battery updates
    const updateBattery = () => {
      const newLevel = Math.max(5, Math.min(100, currentBattery.level + (Math.random() > 0.5 ? 1 : -1)));
      const newData: BatteryData = {
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        level: newLevel,
        charging: Math.random() > 0.7,
      };
      
      setCurrentBattery(prev => ({
        ...prev,
        level: newLevel,
        charging: newData.charging,
        temperature: Math.floor(25 + Math.random() * 10),
      }));
      
      onBatteryUpdate(newData);
    };

    // Initial update if no history
    if (batteryHistory.length === 0) {
      for (let i = 0; i < 12; i++) {
        const level = Math.floor(60 + Math.random() * 30);
        onBatteryUpdate({
          time: `${(8 + i).toString().padStart(2, '0')}:00`,
          level,
          charging: false,
        });
      }
    }

    const interval = setInterval(updateBattery, 30000);
    return () => clearInterval(interval);
  }, []);

  const getBatteryIcon = () => {
    if (currentBattery.charging) return BatteryCharging;
    if (currentBattery.level >= 80) return BatteryFull;
    if (currentBattery.level >= 50) return BatteryMedium;
    if (currentBattery.level >= 20) return BatteryLow;
    return BatteryWarning;
  };

  const getBatteryColor = () => {
    if (currentBattery.level >= 60) return 'text-green-500';
    if (currentBattery.level >= 30) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'Good':
      case 'Excellent':
        return 'text-green-400 bg-green-500/10';
      case 'Fair':
        return 'text-yellow-400 bg-yellow-500/10';
      default:
        return 'text-red-400 bg-red-500/10';
    }
  };

  const BatteryIcon = getBatteryIcon();
  const estimatedTime = currentBattery.charging 
    ? `${Math.floor((100 - currentBattery.level) * 1.5)} min to full`
    : `${Math.floor(currentBattery.level * 0.1)} hours remaining`;

  return (
    <div className="space-y-4">
      {/* Battery Level Circle */}
      <div className="text-center">
        <div className="relative mx-auto w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-gray-700"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${currentBattery.level * 3.52} 352`}
              className={getBatteryColor()}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <BatteryIcon className={`w-8 h-8 ${getBatteryColor()}`} />
            <span className="text-2xl font-bold text-white mt-1">{currentBattery.level}%</span>
          </div>
        </div>
        
        <p className="text-gray-400 text-sm mt-2 flex items-center justify-center gap-1">
          <Clock className="w-4 h-4" />
          {estimatedTime}
        </p>
      </div>

      {/* Battery Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-800/50 rounded-xl p-3">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Zap className="w-4 h-4" />
            <span>Health</span>
          </div>
          <p className={`mt-1 px-2 py-0.5 rounded-full text-sm inline-block ${getHealthColor(currentBattery.health)}`}>
            {currentBattery.health}
          </p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-3">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <ThermometerSun className="w-4 h-4" />
            <span>Temperature</span>
          </div>
          <p className="text-white font-medium mt-1">{currentBattery.temperature}°C</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-3">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Battery className="w-4 h-4" />
            <span>Capacity</span>
          </div>
          <p className="text-white font-medium mt-1">{currentBattery.capacity} mAh</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-3">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Zap className="w-4 h-4" />
            <span>Voltage</span>
          </div>
          <p className="text-white font-medium mt-1">{currentBattery.voltage}V</p>
        </div>
      </div>

      {/* Battery History Chart */}
      {batteryHistory.length > 0 && (
        <div className="bg-gray-800/50 rounded-xl p-4">
          <h4 className="text-gray-400 text-sm mb-3">Battery History</h4>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={batteryHistory}>
                <defs>
                  <linearGradient id="batteryGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="time" 
                  stroke="#6b7280" 
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#6b7280" 
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  formatter={(value) => [`${value}%`, 'Battery']}
                />
                <Area
                  type="monotone"
                  dataKey="level"
                  stroke="#22c55e"
                  strokeWidth={2}
                  fill="url(#batteryGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Battery Protection Status */}
      <div className={`rounded-xl p-4 ${batteryProtection ? 'bg-green-500/10 border border-green-500/30' : 'bg-gray-800/50'}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-medium">Battery Protection</p>
            <p className="text-gray-400 text-sm">
              {batteryProtection ? 'Optimizing charging patterns' : 'Enable to extend battery life'}
            </p>
          </div>
          <div className={`w-3 h-3 rounded-full ${batteryProtection ? 'bg-green-500' : 'bg-gray-600'}`} />
        </div>
      </div>
    </div>
  );
}
