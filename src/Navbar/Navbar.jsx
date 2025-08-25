// Navbar/Navbar.jsx
import React from 'react';
import { Menu, Bell, User, AlertTriangle } from 'lucide-react';

const Navbar = ({ 
  activeMenuItem, 
  sidebarOpen, 
  onToggleSidebar, 
  showAutoManual = false, 
  showLiveRecorded = false, 
  showHighPriorityAlert = false,
  // NEW:
  liveOrRecorded = 'live',
  onChangeLiveRecorded = () => {},
}) => {
  const getPageTitle = () => {
    switch (activeMenuItem) {
      case 'dashboard': return 'Dashboard';
      case 'monitoring': return 'Monitoring';
      case 'devices': return 'Devices';
      case 'reports': return 'Reports';
      case 'incidents': return 'Incidents';
      case 'user-management': return 'User Management';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-4">
        {!sidebarOpen && (
          <button
            onClick={onToggleSidebar}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Open Sidebar"
          >
            <Menu size={20} className="text-gray-600" />
          </button>
        )}
        <h1 className="text-xl font-semibold text-gray-800">{getPageTitle()}</h1>
        
        {showAutoManual && (
          <div className="flex rounded-lg border overflow-hidden">
            <button className="px-4 py-2 bg-gray-100 text-sm font-medium text-gray-700">Auto</button>
            <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Manual</button>
          </div>
        )}
        
        {showLiveRecorded && (
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => onChangeLiveRecorded('live')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                liveOrRecorded === 'live'
                  ? 'bg-red-500 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Live
            </button>
            <button
              onClick={() => onChangeLiveRecorded('recorded')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                liveOrRecorded === 'recorded'
                  ? 'bg-red-500 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Recorded
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-4">
        {showHighPriorityAlert && (
          <div className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center shadow-sm">
            <AlertTriangle size={16} className="mr-2" />
            High Priority Alerts (5)
            <button className="ml-4 text-sm underline hover:no-underline transition-all">View all</button>
          </div>
        )}
        
        <div className="relative">
          <Bell size={20} className="text-gray-600 hover:text-gray-800 cursor-pointer transition-colors" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className="text-gray-700 font-medium">John</span>
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User size={16} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;