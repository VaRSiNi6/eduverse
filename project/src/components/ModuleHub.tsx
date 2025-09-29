import React, { useState } from 'react';
import { Globe, Factory, Car, Cpu, ArrowRight, BookOpen } from 'lucide-react';
import EnvironmentModule from './modules/EnvironmentModule';
import EngineeringModule from './modules/EngineeringModule';
import TechnologyModule from './modules/TechnologyModule';

const ModuleHub: React.FC = () => {
  const [activeModule, setActiveModule] = useState<string | null>(null);

  const modules = [
    {
      id: 'environment',
      title: 'Environmental Science',
      description: 'Explore climate change, renewable energy, and sustainability',
      icon: Globe,
      color: 'from-green-500 to-blue-500',
      realWorldApps: ['Solar Panel Efficiency', 'Carbon Footprint Calculator', 'Water Quality Analysis', 'Renewable Energy Planning']
    },
    {
      id: 'engineering',
      title: 'Engineering Applications',
      description: 'Bridge design, mechanical systems, and structural analysis',
      icon: Factory,
      color: 'from-orange-500 to-red-500',
      realWorldApps: ['Bridge Load Calculator', 'Gear Ratio Designer', 'Structural Stress Analysis', 'Mechanical Advantage']
    },
    {
      id: 'technology',
      title: 'Modern Technology',
      description: 'Programming basics, AI concepts, and digital systems',
      icon: Cpu,
      color: 'from-purple-500 to-indigo-500',
      realWorldApps: ['Algorithm Visualizer', 'Binary Calculator', 'Data Encryption', 'AI Decision Trees']
    }
  ];

  if (activeModule) {
    const renderModule = () => {
      switch (activeModule) {
        case 'environment':
          return <EnvironmentModule onBack={() => setActiveModule(null)} />;
        case 'engineering':
          return <EngineeringModule onBack={() => setActiveModule(null)} />;
        case 'technology':
          return <TechnologyModule onBack={() => setActiveModule(null)} />;
        default:
          return null;
      }
    };
    
    return renderModule();
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Real-World Applications</h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Discover how STEM concepts apply to real-world problems and modern careers
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <div key={module.id} className="group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${module.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{module.title}</h3>
                <p className="text-gray-600 mb-6">{module.description}</p>
                
                <div className="space-y-2 mb-8">
                  <h4 className="font-semibold text-gray-900 text-sm">Real-World Tools:</h4>
                  <div className="space-y-1">
                    {module.realWorldApps.map((app, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 mr-3"></div>
                        {app}
                      </div>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={() => setActiveModule(module.id)}
                  className={`w-full bg-gradient-to-r ${module.color} text-white py-4 px-6 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold flex items-center justify-center group`}
                >
                  <BookOpen className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                  Explore Module
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ModuleHub;