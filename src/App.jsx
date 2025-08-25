// App.jsx
import { useState } from 'react';
import Sidebar from './Sidebar/Sidebar';
import Navbar from './Navbar/Navbar';
import Dashboard from './DashboardPage/Dashboard';
import MonitoringPage from './MonitoringPage/MonitoringPage';
import LoginPage from './LoginPage/LoginPage';
import LoadingSpinner from './LoadingDialogs/LoadingSpinner';
import DevicesPage from './DevicesPage/DevicesPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeMenuItem, setActiveMenuItem] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // NEW: live/recorded mode for Monitoring
  const [monitorMode, setMonitorMode] = useState('live'); // 'live' | 'recorded'

  const handleLogin = (email, password) => {
    setIsLoading(true);
    setError('');
    setTimeout(() => {
      if (email === 'admin@gmail.com' && password === 'admin') {
        setIsAuthenticated(true);
      } else {
        setError('Invalid email or password.');
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleMenuClick = (menuId) => {
    setActiveMenuItem(menuId);
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const renderMainContent = () => {
    switch (activeMenuItem) {
      case 'dashboard':
        return <Dashboard />;
      case 'monitoring':
        // Pass the mode to the page (NO navbar inside MonitoringPage)
        return <MonitoringPage mode={monitorMode} />;
      case 'devices':
        return <DevicesPage /> ;
      case 'reports':
        return <div className="p-6"><h1 className="text-2xl font-semibold">Reports</h1></div>;
      case 'incidents':
        return <div className="p-6"><h1 className="text-2xl font-semibold">Incidents</h1></div>;
      case 'user-management':
        return <div className="p-6"><h1 className="text-2xl font-semibold">User Management</h1></div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      {isLoading && <LoadingSpinner />}
      {!isAuthenticated ? (
        <LoginPage onLogin={handleLogin} error={error} />
      ) : (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
          {/* Sidebar */}
          <div className={`transition-all duration-300 ease-in-out ${sidebarOpen ? 'w-64' : 'w-0'} overflow-hidden`}>
            <Sidebar 
              activeItem={activeMenuItem} 
              onItemClick={handleMenuClick}
              isOpen={sidebarOpen}
              onToggle={toggleSidebar}
              onLogout={() => {
                // optional: reset any other app state here
                // e.g., setActiveMenuItem('dashboard');
                setIsAuthenticated(false); // this will show <LoginPage />
              }}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Global Navbar (only one!) */}
            <Navbar 
              activeMenuItem={activeMenuItem}
              sidebarOpen={sidebarOpen}
              onToggleSidebar={toggleSidebar}
              showAutoManual={activeMenuItem === 'dashboard'}
              showLiveRecorded={activeMenuItem === 'monitoring'}
              showHighPriorityAlert={activeMenuItem === 'dashboard'}

              // NEW: wire the live/recorded toggle in the global navbar
              liveOrRecorded={monitorMode}
              onChangeLiveRecorded={setMonitorMode}
            />

            {/* Page Content */}
            <main className="flex-1 overflow-auto">
              {renderMainContent()}
            </main>
          </div>
        </div>
      )}
    </>
  );
}

export default App;