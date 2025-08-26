import React from 'react';

// Import your custom SVG icons
import ClockIcon from '../assets/Icons/clock.svg';
import ReplayIcon from '../assets/Icons/replay.svg';
import PlayIcon from '../assets/Icons/play.svg';
import PauseIcon from '../assets/Icons/pause.svg'; // This is actually the stop icon

// Define the exact color schemes from UI/UX team
const waveColorSchemes = {
  1: {
    background: '#FFF6ED',
    border: '#FF9C72'
  },
  2: {
    background: '#EEFAFF',
    border: '#6DD8FF'
  },
  3: {
    background: '#F8E9FF',
    border: '#DD99FE'
  },
  4: {
    background: '#F5FFE9',
    border: '#C0FF6D'
  }
};

const WaveCard = ({ wave, activeWave, onControl }) => {
  const colorScheme = waveColorSchemes[wave.id] || waveColorSchemes[1];
  
  return (
    <div 
      className="rounded-lg p-3 shadow-sm border transition-all duration-300 hover:shadow-md"
      style={{
        width: '280px',  // Reduced from 358px
        height: '95px',   // Reduced from 122px
        background: colorScheme.background,
        border: `1px solid ${colorScheme.border}`,
        opacity: 1
      }}
    >
      {/* Header Row */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center">
          {/* Clock icon - reduced size */}
          <img 
            src={ClockIcon} 
            alt="Clock" 
            className="w-4 h-4 mr-2"  // Reduced from w-6 h-6 mr-3
          />
          <span className="text-xs font-medium text-gray-800">{wave.name}</span> {/* Reduced from text-sm */}
        </div>
        <button className="px-2 py-1 bg-white text-gray-700 text-xs font-medium rounded border border-gray-300 hover:bg-gray-50 transition-colors shadow-sm">
          View
        </button>
      </div>

      {/* Bottom Row */}
      <div className="flex items-center justify-between">
        <div className="text-xl font-bold text-gray-800"> {/* Reduced from text-2xl */}
          {wave.time}
        </div>
        
        {wave.status === 'upcoming' ? (
          <div className="text-right">
            <div className="text-xs font-medium text-gray-700 mb-1">Upcoming</div> {/* Reduced from text-sm */}
            <div className="text-[10px] text-gray-600 flex items-center justify-end"> {/* Reduced from text-xs */}
              <img 
                src={ClockIcon} 
                alt="Clock" 
                className="w-2 h-2 mr-1"  // Reduced from w-3 h-3
              />
              Planned Arrival time: {wave.time}
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-1"> {/* Reduced space from space-x-2 */}
            <button
              onClick={() => onControl(wave.id, 'refresh')}
              className="p-1.5 hover:bg-white hover:bg-opacity-70 rounded-full transition-colors" // Reduced padding from p-2
              title="Refresh"
            >
              <img 
                src={ReplayIcon} 
                alt="Replay" 
                className="w-3 h-3"  // Reduced from w-4 h-4
              />
            </button>
            <button
              onClick={() => onControl(wave.id, activeWave === wave.id ? 'pause' : 'play')}
              className="p-1.5 hover:bg-white hover:bg-opacity-70 rounded-full transition-colors"
              title={activeWave === wave.id ? 'Pause' : 'Play'}
            >
              {activeWave === wave.id ? (
                <img 
                  src={PlayIcon} 
                  alt="Pause" 
                  className="w-3 h-3"
                />
              ) : (
                <img 
                  src={PlayIcon} 
                  alt="Play" 
                  className="w-3 h-3"
                />
              )}
            </button>
            <button
              onClick={() => onControl(wave.id, 'stop')}
              className="p-1.5 hover:bg-white hover:bg-opacity-70 rounded-full transition-colors"
              title="Stop"
            >
              <img 
                src={PauseIcon} 
                alt="Stop" 
                className="w-3 h-3"
              />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WaveCard;
