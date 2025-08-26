// src/DashboardComponents/QueuePad.jsx
import React from 'react';

// Import the same SVG icons as LaunchPad
import MicAnnounceIcon from '../assets/Icons/mic_anounce.svg';
import CameraIcon from '../assets/Icons/camera.svg';
import SignalsIcon from '../assets/Icons/signals.svg';
import GreyVehIcon from '../assets/Icons/grey_veh.svg'; // Grey vehicle icon

// small horizontal traffic light for header
const TrafficLight = () => (
  <div className="ml-1 flex space-x-1 px-1 py-[2px] bg-gray-900 rounded-full">
    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '600ms' }} />
  </div>
);

const QueuePad = ({ pad, className = '' }) => {
  const cells = pad?.vehicles ?? 20;

  return (
    <div 
      className={`rounded-xl shadow-sm border border-[#E0E0E0] w-[340px] h-[420px] ${className}`} // Match LaunchPad dimensions exactly
      style={{ background: '#F5F5F5' }}
    >
      <div className="p-4"> {/* Match LaunchPad padding */}
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm text-gray-800">{pad.name}</h3>
          <div className="flex items-center space-x-1">
            <button className="p-2 hover:bg-gray-100 rounded" title="Announcements"> {/* Match LaunchPad button padding */}
              <img 
                src={MicAnnounceIcon} 
                alt="Announcements" 
                style={{ width: '22px', height: '22px' }} // Match LaunchPad icon size
              />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded" title="CCTV">
              <img 
                src={CameraIcon} 
                alt="CCTV" 
                style={{ width: '22px', height: '22px' }}
              />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded" title="Traffic Signals">
              <img 
                src={SignalsIcon} 
                alt="Signals" 
                style={{ width: '22px', height: '22px' }}
              />
            </button>
          </div>
        </div>

        {/* Queue Status Info */}
        <div className="mb-5"> {/* Match LaunchPad progress margin */}
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-gray-600">Queue Status:</span> {/* Match LaunchPad text size */}
            <span className="text-[11px] font-medium">{cells} vehicles</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2"> {/* Match LaunchPad progress bar height */}
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((cells / 20) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Layout Grid: RowIndex - Slots */}
        <div className="flex">
          {/* Row Numbers (on the left) with round design - 5 rows */}
          <div className="mr-3 flex flex-col gap-3.5"> {/* Match LaunchPad margins and gaps exactly */}
            {Array.from({ length: 5 }).map((_, i) => (
              <div 
                key={i} 
                className="h-11 flex items-center justify-center" // Match LaunchPad row height exactly
              >
                <div 
                  className="w-5 h-5 flex items-center justify-center text-white text-[9px] font-medium rounded-full" // Match LaunchPad circle size
                  style={{ background: '#000000' }}
                >
                  {i + 1}
                </div>
              </div>
            ))}
          </div>

          {/* Queue Grid - 4 columns x 5 rows - MATCH LAUNCHPAD TILE SIZE EXACTLY */}
          <div className="grid grid-cols-4 gap-3.5 flex-1"> {/* Match LaunchPad gap exactly */}
            {Array.from({ length: 20 }).map((_, i) => {
              const hasVehicle = i < cells;
              return (
                <div
                  key={i}
                  className="h-11 w-14 rounded-lg border shadow-sm flex flex-col items-center justify-center p-2" // EXACT LaunchPad tile size: h-11 w-14
                  style={{
                    backgroundColor: hasVehicle ? '#E5E7EB' : '#E5E7EB', // UI spec background
                    borderColor: hasVehicle ? '#DADDE2' : '#DADDE2', // UI spec border
                  }}
                  title={`Queue Position ${i + 1}${hasVehicle ? ' - Occupied' : ' - Empty'}`}
                >
                  {hasVehicle ? (
                    <>
                      <img 
                        src={GreyVehIcon} 
                        alt="Vehicle" 
                        style={{ width: '20px', height: '20px' }} // Match LaunchPad vehicle icon size
                      />
                      <span className="text-[9px] leading-tight mt-1 font-bold text-gray-700"> {/* Match LaunchPad text size and spacing */}
                        Queue
                      </span>
                    </>
                  ) : (
                    <>
                      <div className="w-4 h-4 border border-dashed border-gray-500 rounded"></div>
                      <span className="text-[9px] leading-tight mt-1 font-bold text-gray-500">
                        Empty
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueuePad;
