import React from 'react';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';

const WaveCard = ({ wave, activeWave, onControl }) => (
  <div className={`rounded-lg p-3 shadow-sm border-2 ${wave.color} transition-all duration-300 hover:shadow-md`}>
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center">
        <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center text-white text-xs mr-2">
          {wave.id}
        </div>
        <span className="text-xs font-medium text-gray-700">{wave.name}</span>
      </div>
      <button className="px-2 py-1 bg-white text-gray-600 text-xs rounded border hover:bg-gray-50 transition-colors">
        View
      </button>
    </div>

    <div className="flex items-center justify-between">
      <div className="text-xl font-bold text-gray-800">
        {wave.time}
      </div>
      {wave.status === 'upcoming' ? (
        <div className="text-xs text-gray-600">
          <div className="font-medium">Upcoming</div>
          <div>Planned Arrival time: {wave.time}</div>
        </div>
      ) : (
        <div className="flex items-center space-x-1">
          <button
            onClick={() => onControl(wave.id, 'refresh')}
            className="p-1 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
            title="Refresh"
          >
            <RotateCcw size={12} />
          </button>
          <button
            onClick={() => onControl(wave.id, activeWave === wave.id ? 'pause' : 'play')}
            className="p-1 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
            title={activeWave === wave.id ? 'Pause' : 'Play'}
          >
            {activeWave === wave.id ? <Pause size={12} /> : <Play size={12} />}
          </button>
          <button
            onClick={() => onControl(wave.id, 'stop')}
            className="p-1 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
            title="Stop"
          >
            <Square size={12} />
          </button>
        </div>
      )}
    </div>
  </div>
);

export default WaveCard;