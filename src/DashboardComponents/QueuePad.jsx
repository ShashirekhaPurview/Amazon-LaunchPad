// src/DashboardComponents/QueuePad.jsx
import React from 'react';
import { Megaphone, Cctv, Truck } from 'lucide-react';

// small horizontal traffic light for header
const TrafficLight = () => (
  <div className="ml-1 flex space-x-1 px-1 py-[2px] bg-gray-900 rounded-full">
    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '600ms' }} />
  </div>
);

const QueuePad = ({ pad }) => {
  const cells = pad?.vehicles ?? 20;

  return (
    <div className="relative bg-white rounded-xl p-3 shadow-sm border">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-base text-gray-900">{pad.name}</h3>
        <div className="flex items-center space-x-1.5">
          <button className="p-1 hover:bg-gray-100 rounded" title="Announcements">
            <Megaphone size={14} className="text-gray-700" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded" title="CCTV">
            <Cctv size={14} />
          </button>
          <TrafficLight />
        </div>
      </div>

      <div className="border-t border-gray-200 mt-2 mb-3" />

      {/* Grid */}
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: cells }).map((_, i) => (
          <div
            key={i}
            className="h-12 rounded-lg border border-gray-200 bg-gray-100 flex items-center justify-center hover:shadow-sm transition"
            title={`Queue Position ${i + 1}`}
          >
            <Truck size={14} className="text-gray-500" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default QueuePad;
