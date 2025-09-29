import React, { useState } from 'react';
import { Play, BookOpen, Trophy, Target, Calculator, Atom, Zap, Home, Settings, User } from 'lucide-react';
import Dashboard from './components/Dashboard';
import SimulationHub from './components/SimulationHub';
import MiniGameHub from './components/MiniGameHub';
import ModuleHub from './components/ModuleHub';
import Navigation from './components/Navigation';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'simulations':
        return <SimulationHub />;
      case 'games':
        return <MiniGameHub />;
      case 'modules':
        return <ModuleHub />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderActiveTab()}
      </main>
    </div>
  );
}

export default App;