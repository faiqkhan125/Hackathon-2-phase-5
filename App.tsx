
import React, { useState, useEffect } from 'react';
import { Layout, CheckSquare, Settings, Terminal, Shield, Cpu, Activity, Database, Share2 } from 'lucide-react';
import Dashboard from './components/Dashboard';
import SpecsViewer from './components/SpecsViewer';
import CodeExplorer from './components/CodeExplorer';
import InfrastructureView from './components/InfrastructureView';
import { AppTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <nav className="w-full lg:w-64 bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-800 p-4 flex lg:flex-col gap-4">
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <CheckSquare className="text-white" size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight hidden lg:block">Todo Evolution</span>
        </div>
        
        <div className="flex lg:flex-col flex-1 gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
          <TabButton 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
            icon={<Activity size={20} />}
            label="Live Dashboard"
          />
          <TabButton 
            active={activeTab === 'specs'} 
            onClick={() => setActiveTab('specs')}
            icon={<Layout size={20} />}
            label="Phase 5 Specs"
          />
          <TabButton 
            active={activeTab === 'code'} 
            onClick={() => setActiveTab('code')}
            icon={<Terminal size={20} />}
            label="Backend & Services"
          />
          <TabButton 
            active={activeTab === 'infra'} 
            onClick={() => setActiveTab('infra')}
            icon={<Cpu size={20} />}
            label="Cloud Infrastructure"
          />
        </div>

        <div className="mt-auto hidden lg:block border-t border-slate-800 pt-4">
          <div className="bg-slate-800/50 rounded-xl p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
              <Shield size={12} /> System Status
            </div>
            <div className="space-y-2">
              <StatusItem label="Dapr Runtime" active />
              <StatusItem label="Kafka Cluster" active />
              <StatusItem label="Neon DB" active />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-slate-950 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto h-full">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'specs' && <SpecsViewer />}
          {activeTab === 'code' && <CodeExplorer />}
          {activeTab === 'infra' && <InfrastructureView />}
        </div>
      </main>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 whitespace-nowrap ${
      active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
    }`}
  >
    {icon}
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const StatusItem: React.FC<{ label: string; active: boolean }> = ({ label, active }) => (
  <div className="flex items-center justify-between text-sm">
    <span className="text-slate-300">{label}</span>
    <span className={`w-2 h-2 rounded-full ${active ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`}></span>
  </div>
);

export default App;
