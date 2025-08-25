import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Megaphone, Truck, Cctv, X, ArrowRightCircle, Hand, AlertTriangle } from 'lucide-react';
import { PiTrafficSignal } from "react-icons/pi";


const SIZES = {
  sm: {           // compact
    cardP: 'p-4',
    headerText: 'text-base',
    icon: 14,
    lightDot: 'w-2 h-2',
    progressH: 'h-1.5',
    sectionMb: 'mb-2',
    railGap: 'gap-2',
    railH: 'h-16',
    rowText: 'text-[10px]',
    gridGap: 'gap-4',
    tileH: 'h-16',
    truck: 16,
    label: 'text-[9px]',
  },
  xs: {           // extra-compact (shorter height, but increased to fit text)
    cardP: 'p-2.5',
    headerText: 'text-sm',
    icon: 14,
    lightDot: 'w-1.5 h-1.5',
    progressH: 'h-2',
    sectionMb: 'mb-1.5',
    railGap: 'gap-1',
    railH: 'h-16',
    rowText: 'text-[9px]',
    gridGap: 'gap-2',
    tileH: 'h-13',
    truck: 14,
    label: 'text-[7px]',
  },
};


// Traffic Signal Component
const LaneSignal = ({ status, size = 'sm' }) => {
  const signalSize = size === 'sm' ? 'w-3 h-3' : 'w-2.5 h-2.5';


  const getSignalColor = () => {
    switch (status) {
      case 'go': return 'bg-green-500';
      case 'stop': return 'bg-red-500';
      case 'blink': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
  };


  return (
    <div className="flex items-center justify-center bg-gray-900 p-1 rounded-md min-w-[20px]">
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


// Traffic Signal Modal - Updated to match the image
const TrafficSignalModal = ({ isOpen, onClose, padName, laneSignals, onSignalChange }) => {
  if (!isOpen) return null;


  const modalContent = (
    <div
      className="fixed inset-0 flex items-center justify-center z-[9999]"
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      {/* Modal */}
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


const themes = {
  completed: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', icon: 'text-green-700', label: 'Completed' },
  error:     { bg: 'bg-red-50',   border: 'border-red-200',   text: 'text-red-800',   icon: 'text-red-700',   label: 'Error' },
  unloading: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', icon: 'text-amber-700', label: 'Unloading' },
  empty:     { bg: 'bg-gray-50',  border: 'border-gray-200',  text: 'text-gray-500',  icon: 'text-gray-400',  label: 'Empty' },
};
const getTheme = (slot) => themes[slot.status] || themes.completed;


const LaunchPad = ({ pad, size = 'xs' }) => {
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
      <div className={`bg-white rounded-xl ${sz.cardP} shadow-sm border`}>
        {/* Header */}
        <div className={`flex items-center justify-between ${sz.sectionMb}`}>
          <h3 className={`font-semibold ${sz.headerText} text-gray-800`}>{pad.name}</h3>
          <div className="flex items-center space-x-1.5">
            <button className="p-1 hover:bg-gray-100 rounded" title="Announcements">
              <Megaphone size={sz.icon} className="text-gray-700" />
            </button>
            <button className="p-1 hover:bg-gray-100 rounded" title="CCTV">
              <Cctv size={sz.icon} />
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="p-1 hover:bg-gray-100 rounded"
              title="Traffic Signals"
            >
              <PiTrafficSignal size={sz.icon} />
            </button>
          </div>
        </div>


        {/* Progress */}
        <div className={sz.sectionMb}>
          <div className="flex justify-between items-center mb-0.5">
            <span className="text-[11px] text-gray-600">Loadout Completion:</span>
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


          {/* Row Numbers (on the left) */}
          <div className={`mr-3 flex flex-col ${sz.railGap}`}>
            {Array.from({ length: rowsCount }).map((_, i) => (
              <div key={i} className={`${sz.railH} flex items-center justify-center ${sz.rowText} text-gray-500 font-medium`}>
                <span>{i + 1}</span>
              </div>
            ))}
          </div>


          {/* Slots */}
          <div className={`grid grid-cols-4 ${sz.gridGap} flex-1`}>
            {sorted.map((slot) => {
              const t = getTheme(slot);
              return (
                <div key={slot.id}
                  className={`${sz.tileH} rounded-lg border ${t.bg} ${t.border} shadow-sm flex flex-col items-center justify-center`}
                  title={`Row ${slot.row}, Col ${slot.col} - ${t.label}`}>
                  <Truck size={sz.truck} className={t.icon} />
                  <span className={`${sz.label} leading-tight mt-0.5 ${t.text}`}>{t.label}</span>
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