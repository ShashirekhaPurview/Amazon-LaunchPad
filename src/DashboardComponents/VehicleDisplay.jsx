// src/DashboardComponents/VehicleDisplay.jsx
import React from 'react';
import { Truck } from 'lucide-react';

// Import your custom mic SVG icon
import VehDisplayMicIcon from '../assets/Icons/veh_display_mic.svg';

const VehicleDisplay = ({
  vehicleSpeed,
  compact = true,
  plate = 'MH 02 AB 1234',
  status = 'Slow Down',
  onMicClick,
  className = '',
  vertical = false,  // New prop to control layout direction
}) => {
  if (vertical) {
    // Ultra-narrow vertical layout
    const wrapW = compact ? 'w-12' : 'w-14';  // Much narrower - 48px vs 56px
    const padding = compact ? 'p-1.5' : 'p-2';
    const speedTx = compact ? 'text-sm' : 'text-base';  // Smaller text
    const plateTx = compact ? 'text-[7px]' : 'text-[8px]';  // Tiny text
    const statusTx = compact ? 'text-[6px]' : 'text-[7px]';  // Even smaller
    
    return (
      <div className={`flex flex-col items-center ${className}`}>
        {/* Main Card - Ultra Narrow */}
        <div className={`bg-gray-900 text-white rounded-lg ${wrapW} ${padding} shadow-lg border border-gray-800 flex flex-col items-center mb-2`}>
          {/* Truck Icon Only - No text initially */}
          <div className="flex justify-center mb-1">
            <Truck size={compact ? 10 : 12} className="text-gray-300" />
          </div>
          
          {/* License Plate - Rotated or abbreviated */}
          <div className={`font-bold tracking-tight ${plateTx} leading-none text-center mb-1`}>
            <div className="break-all">{plate.replace(/\s+/g, '')}</div>
          </div>

          {/* Speed Circle - Smaller */}
          <div className={`bg-gray-800 rounded-full ${compact ? 'w-8 h-8' : 'w-9 h-9'} flex flex-col items-center justify-center mb-1`}>
            <span className={`${speedTx} font-extrabold text-green-400 leading-none`}>
              {Math.round(vehicleSpeed)}
            </span>
            <span className="text-[6px] text-gray-300 leading-none">kmh</span>
          </div>

          {/* Status - Abbreviated */}
          <div className={`px-0.5 py-0.5 rounded ${statusTx} font-bold bg-red-100 text-red-700 text-center w-full`}>
            <div className="truncate">{status.split(' ')[0]}</div>
          </div>
        </div>

        {/* Mic Button - Outside container at bottom */}
        <button
          type="button"
          onClick={onMicClick}
          className="w-6 h-6 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center shadow-md border border-gray-600"
          title="Vehicle Announcements"
        >
          <img 
            src={VehDisplayMicIcon} 
            alt="Mic" 
            style={{ width: '12px', height: '12px' }}
          />
        </button>
      </div>
    );
  }

  // Original horizontal layout - REDUCED WIDTH and mic outside
  const wrapW   = compact ? 'w-32' : 'w-44';  // Reduced from w-40/w-56 to w-32/w-44
  const padding = compact ? 'p-2.5' : 'p-3';
  const speedTx = compact ? 'text-xl' : 'text-2xl';  // Slightly reduced text sizes
  const plateTx = compact ? 'text-[10px]' : 'text-sm';

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Main Container - Reduced width */}
      <div className={`bg-gray-900 text-white rounded-xl ${wrapW} ${padding} shadow-lg border border-gray-800 mb-2`}>
        {/* Plate */}
        <div className="flex items-center gap-2">
          <Truck size={14} className="text-gray-300" /> {/* Slightly smaller truck icon */}
          <span className={`font-semibold tracking-wide ${plateTx}`}>{plate}</span>
        </div>

        {/* Speed */}
        <div className="mt-2 flex items-baseline gap-1">
          <span className={`${speedTx} font-extrabold text-green-400 leading-none`}>
            {Math.round(vehicleSpeed)}
          </span>
          <span className="text-[9px] text-gray-300">km/h</span>
        </div>

        {/* Status - Full width without button */}
        <div className="mt-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-medium bg-red-100 text-red-700">
            {status}
          </span>
        </div>
      </div>

      {/* Mic Button - Outside container at bottom */}
      <button
        type="button"
        onClick={onMicClick}
        className=" flex items-right justify-center"
        title="Vehicle Announcements"
      >
        <img 
          src={VehDisplayMicIcon} 
          alt="Mic" 
          style={{ width: '36px', height: '66px' }}
        />
      </button>
    </div>
  );
};

export default VehicleDisplay;
