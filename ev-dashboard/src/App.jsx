import React, { Suspense, lazy, useState } from 'react';
import './App.css';
import MainLayout from './components/layout/MainLayout';
import { useEVData } from './hooks/useEVData';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const DataTable = lazy(() => import('./components/common/DataTable'));

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <div className="App">
      <Suspense fallback={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)' }}>
          Loading Application...
        </div>
      }>
        <MainLayout currentView={currentView} onNavigate={setCurrentView}>
          {currentView === 'dashboard' && <Dashboard onNavigate={setCurrentView} />}
          {currentView === 'vehicles' && (
            <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
              <h2 style={{ marginBottom: '24px', color: 'var(--text-main)' }}>All Vehicles</h2>
              <DashboardComponentWrapper type="datatable" />
            </div>
          )}
          {currentView === 'analytics' && (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <h2>Analytics Views Coming Soon</h2>
            </div>
          )}
          {currentView === 'reports' && (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <h2>Reports Module Coming Soon</h2>
            </div>
          )}
        </MainLayout>
      </Suspense>
    </div>
  )
}

const DashboardComponentWrapper = ({ type }) => {
  const { data, loading, error } = useEVData('/data/Electric_Vehicle_Population_Data.csv');

  if (loading) return <div>Loading Data...</div>;
  if (error) return <div>Error loading data</div>;

  if (type === 'datatable') return <DataTable data={data} />;
  return null;
};

export default App;
