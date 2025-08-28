// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Import your pages
import LoginPage from './LoginPage/LoginPage';
import Sidebar from './Sidebar/Sidebar';
import Navbar from './Navbar/Navbar';
import Dashboard from './DashboardPage/Dashboard';
import MonitoringPage from './MonitoringPage/MonitoringPage';
import DevicesPage from './DevicesPage/DevicesPage';
import LoadingSpinner from './LoadingDialogs/LoadingSpinner';

// Enhanced Navigation handler component
const NavigationHandler = ({ children }) => {
  const { shouldRedirect, setShouldRedirect } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    if (shouldRedirect && location.pathname === '/login') {
      console.log('🚀 Redirecting from login to dashboard...');
      
      // Get intended route from session storage or default to dashboard
      const intendedRoute = sessionStorage.getItem('intendedRoute') || '/';
      sessionStorage.removeItem('intendedRoute');
      
      // Clear redirect flag
      setShouldRedirect(false);
      
      // Add a small delay for better UX (optional)
      setTimeout(() => {
        navigate(intendedRoute, { replace: true });
        console.log('✅ Navigation completed to:', intendedRoute);
      }, 1000); // 1 second delay to show success message
    }
  }, [shouldRedirect, navigate, location.pathname, setShouldRedirect]);

  return children;
};

// Main App Content (after authentication)
const AuthenticatedApp = () => {
  const { user, logout } = useAuth();
  const [activeMenuItem, setActiveMenuItem] = React.useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [monitorMode, setMonitorMode] = React.useState('live');
  const navigate = useNavigate();
  const location = useLocation();

  // Update active menu item based on current route
  React.useEffect(() => {
    const path = location.pathname;
    if (path === '/' || path === '/dashboard') {
      setActiveMenuItem('dashboard');
    } else if (path === '/monitoring') {
      setActiveMenuItem('monitoring');
    } else if (path === '/devices') {
      setActiveMenuItem('devices');
    } else if (path === '/reports') {
      setActiveMenuItem('reports');
    } else if (path === '/incidents') {
      setActiveMenuItem('incidents');
    } else if (path === '/user-management') {
      setActiveMenuItem('user-management');
    }
  }, [location.pathname]);

  const handleMenuClick = (menuId) => {
    setActiveMenuItem(menuId);
    // Navigate to the corresponding route
    switch (menuId) {
      case 'dashboard':
        navigate('/');
        break;
      case 'monitoring':
        navigate('/monitoring');
        break;
      case 'devices':
        navigate('/devices');
        break;
      case 'reports':
        navigate('/reports');
        break;
      case 'incidents':
        navigate('/incidents');
        break;
      case 'user-management':
        navigate('/user-management');
        break;
      default:
        navigate('/');
    }
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <div className={`transition-all duration-300 ease-in-out ${sidebarOpen ? 'w-64' : 'w-0'} overflow-hidden`}>
        <Sidebar 
          activeItem={activeMenuItem} 
          onItemClick={handleMenuClick}
          isOpen={sidebarOpen}
          onToggle={toggleSidebar}
          onLogout={logout}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Global Navbar */}
        <Navbar 
          activeMenuItem={activeMenuItem}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={toggleSidebar}
          showAutoManual={activeMenuItem === 'dashboard'}
          showLiveRecorded={activeMenuItem === 'monitoring'}
          showHighPriorityAlert={activeMenuItem === 'dashboard'}
          liveOrRecorded={monitorMode}
          onChangeLiveRecorded={setMonitorMode}
          user={user}
        />

        {/* Page Content with Routes */}
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Navigate to="/" replace />} />
            <Route path="/monitoring" element={<MonitoringPage mode={monitorMode} />} />
            <Route path="/devices" element={<DevicesPage />} />
            <Route path="/reports" element={
              <div className="p-6">
                <h1 className="text-2xl font-semibold">Reports</h1>
                <p className="mt-2 text-gray-600">Reports functionality coming soon...</p>
              </div>
            } />
            <Route path="/incidents" element={
              <div className="p-6">
                <h1 className="text-2xl font-semibold">Incidents</h1>
                <p className="mt-2 text-gray-600">Incident management functionality coming soon...</p>
              </div>
            } />
            <Route path="/user-management" element={
              <div className="p-6">
                <h1 className="text-2xl font-semibold">User Management</h1>
                <p className="mt-2 text-gray-600">User management functionality coming soon...</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </div>
  );
};

// App Routes Component
const AppRoutes = () => {
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <NavigationHandler>
      <Routes>
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
            <Navigate to="/" replace /> : 
            <LoginPage />
          } 
        />
        <Route 
          path="/*" 
          element={
            <ProtectedRoute>
              <AuthenticatedApp />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </NavigationHandler>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
