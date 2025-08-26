import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowRightCircle, Hand, AlertTriangle } from 'lucide-react';

// Import your SVG icons
import GreenVehIcon from '../assets/Icons/green_veh.svg';
import YellowVehIcon from '../assets/Icons/yellow_veh.svg';
import RedVehIcon from '../assets/Icons/red_veh.svg';
import EmptyIcon from '../assets/Icons/empty.svg';
import MicAnnounceIcon from '../assets/Icons/mic_anounce.svg';
import CameraIcon from '../assets/Icons/camera.svg';
import SignalsIcon from '../assets/Icons/signals.svg';

const SIZES = {
  sm: {
    cardP: 'p-5',            // Increased from p-4
    headerText: 'text-base', // Increased from text-sm
    toolbarIcon: 22,         // Increased from 20
    lightDot: 'w-2 h-2',     // Increased from w-1.5 h-1.5
    progressH: 'h-2',        // Increased from h-1.5
    sectionMb: 'mb-4',       // Increased from mb-3
    progressMb: 'mb-5',      // Increased from mb-4
    railGap: 'gap-3.5',      // Increased from gap-3
    railH: 'h-12',           // Increased from h-11
    rowText: 'text-[11px]',  // Increased from text-[10px]
    gridGap: 'gap-3.5',      
    tileSize: 'h-12 w-16',   // Increased from h-11 w-15
    vehicleIcon: 22,         // Increased from 20
    label: 'text-[9px]',     // Increased from text-[8px]
  },
  xs: {
    cardP: 'p-4',            // Increased from p-3
    headerText: 'text-sm',   // Increased from text-xs
    toolbarIcon: 22,         // Increased from 20
    lightDot: 'w-1.5 h-1.5', 
    progressH: 'h-2',        // Increased from h-1.5
    sectionMb: 'mb-3',       // Increased from mb-2.5
    progressMb: 'mb-5',      // Increased from mb-4
    railGap: 'gap-3.5',      // Increased from gap-3
    railH: 'h-11',           // Increased from h-10
    rowText: 'text-[10px]',  // Increased from text-[9px]
    gridGap: 'gap-3.5',      // Increased from gap-3
    tileSize: 'h-11 w-14',   // Increased from h-10 w-13
    vehicleIcon: 20,         // Increased from 18
    label: 'text-[9px]',     // Increased from text-[8px]
  },
};

// Traffic Signal Component
const LaneSignal = ({ status, size = 'sm' }) => {
  const signalSize = size === 'sm' ? 'w-4 h-4' : 'w-3.5 h-3.5'; // Increased sizes

  const getSignalColor = () => {
    switch (status) {
      case 'go': return 'bg-green-500';
      case 'stop': return 'bg-red-500';
      case 'blink': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
  };

  return (
    <div className="flex items-center justify-center bg-gray-900 p-2 rounded-md min-w-[22px]"> {/* Increased min-width */}
      <div
        className={`${signalSize} rounded-full ${getSignalColor()}`}
        style={{ animation: 'heartbeat 1.5s ease-in-out infinite' }}
      />
      <style jsx>{`
        @keyframes heartbeat {
          0% { transform: scale(1); opacity: 1; }
          25% { transform: scale(1.1); opacity: 0.8; }
          50% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

// Traffic Signal Modal (unchanged)
const TrafficSignalModal = ({ isOpen, onClose, padName, laneSignals, onSignalChange }) => {
  if (!isOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 flex items-center justify-center z-[9999]"
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <div className="relative bg-white rounded-xl p-6 w-[480px] max-w-[90vw] shadow-2xl mx-4">
        <div className="flex items-center justify-between mb-4 border-b pb-4">
          <h2 className="text-xl font-semibold text-gray-800">{padName}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Close"
          >
            <X size={22} className="text-gray-600" />
          </button>
        </div>

        <div className="w-full">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="p-3 text-left text-sm font-medium text-gray-700 border-b">Lane</th>
                <th className="p-3 text-left text-sm font-medium text-gray-700 border-b">
                  <div className="flex items-center space-x-2">
                    <ArrowRightCircle size={20} className="text-green-600"/>
                    <span>GO</span>
                  </div>
                </th>
                <th className="p-3 text-left text-sm font-medium text-gray-700 border-b">
                  <div className="flex items-center space-x-2">
                    <Hand size={20} className="text-red-600"/>
                    <span>STOP</span>
                  </div>
                </th>
                <th className="p-3 text-left text-sm font-medium text-gray-700 border-b">
                   <div className="flex items-center space-x-2">
                    <AlertTriangle size={20} className="text-yellow-500"/>
                    <span>BLINK</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((lane) => (
                <tr key={lane} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm font-medium text-gray-700 border-b border-r">Lane {lane}</td>
                  <td className="p-4 text-center border-b border-r">
                    <input
                      type="radio"
                      name={`lane-${lane}`}
                      value="go"
                      checked={laneSignals[lane] === 'go'}
                      onChange={() => onSignalChange(lane, 'go')}
                      className="form-radio h-5 w-5 text-gray-600 border-gray-400 focus:ring-gray-500 cursor-pointer"
                    />
                  </td>
                  <td className="p-4 text-center border-b border-r">
                    <input
                      type="radio"
                      name={`lane-${lane}`}
                      value="stop"
                      checked={laneSignals[lane] === 'stop'}
                      onChange={() => onSignalChange(lane, 'stop')}
                      className="form-radio h-5 w-5 text-gray-600 border-gray-400 focus:ring-gray-500 cursor-pointer"
                    />
                  </td>
                  <td className="p-4 text-center border-b">
                    <input
                      type="radio"
                      name={`lane-${lane}`}
                      value="blink"
                      checked={laneSignals[lane] === 'blink'}
                      onChange={() => onSignalChange(lane, 'blink')}
                      className="form-radio h-5 w-5 text-gray-600 border-gray-400 focus:ring-gray-500 cursor-pointer"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body);
  }

  return null;
};

// Updated themes with exact colors and icons
const themes = {
  completed: { 
    bg: '#BBF6D9', 
    border: 'border-green-200', 
    text: '#065E45', 
    icon: GreenVehIcon, 
    label: 'Completed' 
  },
  error: { 
    bg: '#FDCECE', 
    border: 'border-red-200', 
    text: '#A43131', 
    icon: RedVehIcon, 
    label: 'Error' 
  },
  unloading: { 
    bg: '#FEF3C7', 
    border: 'border-amber-200', 
    text: '#D56C00', 
    icon: YellowVehIcon, 
    label: 'Unloading' 
  },
  empty: { 
    bg: '#DADDE2', 
    border: 'border-gray-200', 
    text: '#273243', 
    icon: EmptyIcon, 
    label: 'Empty' 
  },
};

const getTheme = (slot) => themes[slot.status] || themes.completed;

const LaunchPad = ({ pad, size = 'xs', className = '' }) => {
  const sz = SIZES[size] || SIZES.xs;
  const sorted = [...pad.slots].sort((a, b) => a.row - b.row || a.col - b.col);
  const rowsCount = sorted.reduce((m, s) => Math.max(m, s.row), 0);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [laneSignals, setLaneSignals] = useState({
    1:'go',2:'stop',3:'stop',4:'go',5:'go'
  });

  const handleSignalChange = (lane, signal) => {
    setLaneSignals(prev => ({...prev, [lane]: signal}));
  };

  return (
    <>
      {/* LaunchPad Card - Increased dimensions for better visibility */}
      <div 
        className={`rounded-xl shadow-sm border border-[#E0E0E0] w-[340px] h-[420px] ${className}`} // Increased from w-[320px] h-[380px]
        style={{ background: '#F5F5F5' }}
      >
        <div className={sz.cardP}>
          {/* Header */}
          <div className={`flex items-center justify-between ${sz.sectionMb}`}>
            <h3 className={`font-semibold ${sz.headerText} text-gray-800`}>{pad.name}</h3>
            <div className="flex items-center space-x-1">
              <button className="p-2 hover:bg-gray-100 rounded" title="Announcements">
                <img 
                  src={MicAnnounceIcon} 
                  alt="Announcements" 
                  style={{ width: `${sz.toolbarIcon}px`, height: `${sz.toolbarIcon}px` }}
                />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="CCTV">
                <img 
                  src={CameraIcon} 
                  alt="CCTV" 
                  style={{ width: `${sz.toolbarIcon}px`, height: `${sz.toolbarIcon}px` }}
                />
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="p-2 hover:bg-gray-100 rounded"
                title="Traffic Signals"
              >
                <img 
                  src={SignalsIcon} 
                  alt="Signals" 
                  style={{ width: `${sz.toolbarIcon}px`, height: `${sz.toolbarIcon}px` }}
                />
              </button>
            </div>
          </div>

          {/* Progress */}
          <div className={sz.progressMb}>
            <div className="flex justify-between items-center">
              <span className="text-[11px] text-gray-600">Loadout Completion:</span> {/* Increased from text-[10px] */}
              <span className="text-[11px] font-medium">{pad.completion}%</span>
            </div>
            <div className={`w-full bg-gray-200 rounded-full ${sz.progressH}`}>
              <div
                className={`bg-green-500 ${sz.progressH} rounded-full transition-all duration-500`}
                style={{ width: `${pad.completion}%` }}
              />
            </div>
          </div>

          {/* Layout Grid: RowIndex - Slots - Signals */}
          <div className="flex">
            {/* Row Numbers (on the left) with round design */}
            <div className={`mr-3 flex flex-col ${sz.railGap}`}> {/* Increased margin */}
              {Array.from({ length: rowsCount }).map((_, i) => (
                <div 
                  key={i} 
                  className={`${sz.railH} flex items-center justify-center`}
                >
                  <div 
                    className="w-5 h-5 flex items-center justify-center text-white text-[9px] font-medium rounded-full" // Increased from w-4 h-4
                    style={{ background: '#000000' }}
                  >
                    {i + 1}
                  </div>
                </div>
              ))}
            </div>

            {/* Slots - Better spaced rectangular containers */}
            <div className={`grid grid-cols-4 ${sz.gridGap} flex-1`}>
              {sorted.map((slot) => {
                const t = getTheme(slot);
                return (
                  <div 
                    key={slot.id}
                    className={`${sz.tileSize} rounded-lg border ${t.border} shadow-sm flex flex-col items-center justify-center p-2`}
                    style={{ backgroundColor: t.bg }}
                    title={`Row ${slot.row}, Col ${slot.col} - ${t.label}`}
                  >
                    <img 
                      src={t.icon} 
                      alt={t.label} 
                      style={{ width: `${sz.vehicleIcon}px`, height: `${sz.vehicleIcon}px` }}
                    />
                    <span 
                      className={`${sz.label} leading-tight mt-1 font-bold`}
                      style={{ color: t.text }}
                    >
                      {t.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Signals (on the right) */}
            <div className={`ml-3 flex flex-col ${sz.railGap}`}>
              {Array.from({ length: rowsCount }).map((_, i) => (
                <div key={i} className={`${sz.railH} flex items-center justify-center`}>
                  <LaneSignal status={laneSignals[i + 1]} size={size} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Traffic Signal Modal */}
      <TrafficSignalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        padName={pad.name}
        laneSignals={laneSignals}
        onSignalChange={handleSignalChange}
      />
    </>
  );
};

export default LaunchPad;
