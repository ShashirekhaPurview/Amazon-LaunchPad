// src/DashboardComponents/VehicleDisplay.jsx
import React from 'react';
import { Truck, Megaphone } from 'lucide-react';

const VehicleDisplay = ({
  vehicleSpeed,
  compact = true,
  plate = 'MH 02 AB 1234',
  status = 'Slow Down',
  onMegaphoneClick,          // ⬅️ callback for the button
}) => {
  const wrapW   = compact ? 'w-40' : 'w-56';
  const padding = compact ? 'p-2.5' : 'p-3';
  const speedTx = compact ? 'text-2xl' : 'text-3xl';
  const plateTx = compact ? 'text-[11px]' : 'text-sm';
  const btnSize = compact ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <div className={`bg-gray-900 text-white rounded-xl ${wrapW} ${padding} shadow-lg border border-gray-800`}>
      {/* Plate */}
      <div className="flex items-center gap-2">
        <Truck size={16} className="text-gray-300" />
        <span className={`font-semibold tracking-wide ${plateTx}`}>{plate}</span>
      </div>

      {/* Speed */}
      <div className="mt-2 flex items-baseline gap-1">
        <span className={`${speedTx} font-extrabold text-green-400 leading-none`}>
          {Math.round(vehicleSpeed)}
        </span>
        <span className="text-[10px] text-gray-300">km/h</span>
      </div>

      {/* Status + Megaphone (inside the card) */}
      <div className="mt-2 flex items-center justify-between">
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-red-100 text-red-700">
          {status}
        </span>
        <button
          type="button"
          onClick={onMegaphoneClick}
          className={`${btnSize} rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center shadow`}
          title="Announcements"
        >
          <Megaphone size={14} className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default VehicleDisplay;