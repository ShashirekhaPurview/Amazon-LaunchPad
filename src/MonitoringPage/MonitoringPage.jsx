// MonitoringPage/MonitoringPage.jsx
import React from 'react';
import LiveMonitoringPage from '../MonitoringComponents/LiveMonitoringPage';
import RecordedMonitoringPage from '../MonitoringComponents/RecordedMonitoringPage';


// Receives `mode` from App.jsx
const MonitoringPage = ({ mode = 'live' }) => {
  return mode === 'live' ? <LiveMonitoringPage /> : <RecordedMonitoringPage />;
};

export default MonitoringPage;
