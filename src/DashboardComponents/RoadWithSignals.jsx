// src/DashboardComponents/RoadWithSignals.jsx
import React from "react";

const TrafficLightPill = () => (
  <div className="bg-gray-900 rounded-full px-2 py-1 flex items-center space-x-1 shadow">
    <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
    <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "600ms" }} />
  </div>
);

/** When `standalone` is true, render only the road strip + signals.
 *  (Vehicle card now lives in the left sidebar in Dashboard.jsx)
 */
const RoadWithSignals = ({ standalone = false }) => {
  if (standalone) {
    return (
      <div className="relative my-6">
        <div className="h-5 bg-gray-400 border-t-4 border-b-4 border-dashed border-gray-600 rounded-sm" />
        <div className="absolute top-1/2 left-[33%] -translate-x-1/2 -translate-y-1/2 z-10">
          <TrafficLightPill />
        </div>
        <div className="absolute top-1/2 left-[66%] -translate-x-1/2 -translate-y-1/2 z-10">
          <TrafficLightPill />
        </div>
      </div>
    );
  }

  // (If you still want the old version somewhere else, keep it here)
  return (
    <div className="my-6">
      <div className="relative">
        <div className="h-5 bg-gray-400 border-t-4 border-b-4 border-dashed border-gray-600 rounded-sm" />
        <div className="absolute top-1/2 left-[33%] -translate-x-1/2 -translate-y-1/2 z-10">
          <TrafficLightPill />
        </div>
        <div className="absolute top-1/2 left-[66%] -translate-x-1/2 -translate-y-1/2 z-10">
          <TrafficLightPill />
        </div>
      </div>
    </div>
  );
};

export default RoadWithSignals;
