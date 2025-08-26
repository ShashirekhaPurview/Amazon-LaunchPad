import React, { useEffect, useState, useRef } from 'react';
import { AlertTriangle, Megaphone } from 'lucide-react';
import { generateSlotData } from '../Utils/GenerateSlotData';
import WaveCard from '../DashboardComponents/WaveCard';
import LaunchPad from '../DashboardComponents/LaunchPad';
import VehicleDisplay from '../DashboardComponents/VehicleDisplay';
import QueuePad from '../DashboardComponents/QueuePad';
import RoadWithSignals from '../DashboardComponents/RoadWithSignals';
import EntryGate from '../DashboardComponents/EntryGate';

const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeWave, setActiveWave] = useState(null);
  const [alertMuted, setAlertMuted] = useState(false);
  const [vehicleSpeed, setVehicleSpeed] = useState(30);

  const lastQueuePadRef = useRef(null);

  const [waves, setWaves] = useState([
    { id: 1, name: 'Wave 1 in Launch Pad 1', time: '05:40', status: 'active', color: 'bg-orange-100 border-orange-200' },
    { id: 2, name: 'Wave 2 in Launch Pad 2', time: '05:40', status: 'active', color: 'bg-blue-100 border-blue-200' },
    { id: 3, name: 'Wave 3 in Launch Pad 3', time: '05:40', status: 'active', color: 'bg-purple-100 border-purple-200' },
    { id: 4, name: 'Wave 4 in Launch Pad 1', time: '7:30 AM', status: 'upcoming', color: 'bg-gray-100 border-gray-200' }
  ]);

  const [launchPads] = useState([
    {
      id: 'A',
      name: 'Launch Pad A',
      completion: 65,
      slots: generateSlotData('A')
    },
    {
      id: 'B',
      name: 'Launch Pad B',
      completion: 65,
      slots: generateSlotData('B')
    },
    {
      id: 'C',
      name: 'Launch Pad C',
      completion: 65,
      slots: generateSlotData('C')
    }
  ]);

  const [queuePads] = useState([
    { id: 'A', name: 'Queue Pad A', vehicles: 20 },
    { id: 'B', name: 'Queue Pad B', vehicles: 20 },
    { id: 'C', name: 'Queue Pad C', vehicles: 20 }
  ]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const speedTimer = setInterval(() => {
      setVehicleSpeed(prev => Math.max(15, Math.min(45, prev + (Math.random() - 0.5) * 8)));
    }, 3000);
    return () => {
      clearInterval(timer);
      clearInterval(speedTimer);
    };
  }, []);

  const handleWaveControl = (waveId, action) => {
    setWaves(prev =>
      prev.map(wave => (wave.id === waveId ? { ...wave, status: action } : wave))
    );
    setActiveWave(action === 'play' ? waveId : null);
  };

  return (
    <div className="p-4 bg-gray-100 min-h-full">
      {/* Wave Controls */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {waves.map(wave => (
          <WaveCard
            key={wave.id}
            wave={wave}
            activeWave={activeWave}
            onControl={handleWaveControl}
          />
        ))}
      </div>

      {/* Live Status */}
      <div className="mb-6">
        <div className="bg-white rounded-lg p-3 shadow-sm border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-800">Live Status</h2>
            <button
              onClick={() => setAlertMuted(!alertMuted)}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
              title={alertMuted ? 'Unmute Alerts' : 'Mute Alerts'}
            >
              <Megaphone size={18}/>
            </button>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg flex items-center">
            <AlertTriangle className="text-orange-500 mr-3 animate-pulse" size={20} />
            <span className="text-gray-800">Alert: Vehicle has Crossed the lane</span>
          </div>
        </div>
      </div>

      {/* Main Operations Area with horizontal scroll and proper minimum width */}
      <div className="overflow-x-auto overflow-y-hidden">
        <div className="min-w-[1400px] w-full">
          <div className="grid grid-cols-[180px_1fr_140px] grid-rows-[auto_36px_auto] gap-6 items-start">
            {/* LEFT: vehicle (row 2) */}
            <aside className="col-start-1 row-start-2 relative">
              <div className="absolute top-[30%] left-0 [transform:translateY(calc(-50%_-_250px))]">
                <VehicleDisplay vehicleSpeed={vehicleSpeed} compact />
              </div>
            </aside>

            {/* CENTER: stage */}
            <section className="col-start-2 row-start-1 row-span-3">
              <div className="scale-[0.95] xl:scale-100 origin-top-left">
                {/* Launch Pads with MINIMAL spacing */}
                <div className="flex justify-between gap-0 mb-4 space-x-0"> {/* Changed from gap-6 to gap-0 and added space-x-0 */}
                  {launchPads.map((pad, index) => (
                    <div key={pad.id} className={`flex-shrink-0 ${index > 0 ? '-ml-1' : ''}`}> {/* Added negative margin for overlapping */}
                      <LaunchPad 
                        pad={pad} 
                        alertMuted={alertMuted} 
                        setAlertMuted={setAlertMuted} 
                      />
                    </div>
                  ))}
                </div>
                
                {/* Road */}
                <RoadWithSignals standalone className="my-0" />
                
                {/* Queue Pads with MINIMAL spacing */}
                <div className="flex justify-between gap-4 space-x-4"> 
                  {queuePads.map((pad, idx) => {
                    const isLast = idx === queuePads.length - 1;
                    return isLast ? (
                      <div 
                        ref={lastQueuePadRef} 
                        key={pad.id} 
                        className={`flex-shrink-0 ${idx > 0 ? '-ml-1' : ''}`} 
                      >
                        <QueuePad pad={pad} />
                      </div>
                    ) : (
                      <div key={pad.id} className={`flex-shrink-0 ${idx > 0 ? '-ml-1' : ''}`}>
                        <QueuePad pad={pad} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* RIGHT: vertical entry gate beside the last queue pad */}
            <div className="col-start-3 row-start-3">
              <EntryGate targetRef={lastQueuePadRef} roadWidthPx={20} gapPx={8}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
