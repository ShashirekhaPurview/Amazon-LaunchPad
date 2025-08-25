import React from 'react';
import { 
  LayoutDashboard, 
  Monitor, 
  Smartphone, 
  FileText, 
  AlertTriangle, 
  Users,
  ChevronLeft,
  LogOut
} from 'lucide-react';

const Sidebar = ({ activeItem, onItemClick, isOpen, onToggle, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'monitoring', label: 'Monitoring', icon: Monitor },
    { id: 'devices', label: 'Devices', icon: Smartphone },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'incidents', label: 'Incidents', icon: AlertTriangle },
    { id: 'user-management', label: 'User Management', icon: Users },
  ];

  return (
    <div className="w-64 bg-gray-900 h-screen flex flex-col">
      {/* Logo Section */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">AL</span>
            </div>
            <div>
              <h1 className="text-white font-semibold text-sm">Amazon Launchpad</h1>
              <p className="text-gray-400 text-xs">Automation</p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="p-1.5 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            title="Hide Sidebar"
          >
            <ChevronLeft size={18} />
          </button>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onItemClick(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-green-600 text-white' 
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer: Logout */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 rounded-lg bg-gray-800 text-gray-200 hover:bg-red-600 hover:text-white transition-colors"
          title="Logout"
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;