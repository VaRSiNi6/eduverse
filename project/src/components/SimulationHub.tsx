import React, { useState } from 'react';
import { Atom, Zap, Calculator, Play, ArrowRight } from 'lucide-react';
import PhysicsSimulation from './simulations/PhysicsSimulation';
import ChemistrySimulation from './simulations/ChemistrySimulation';
import MathSimulation from './simulations/MathSimulation';

const SimulationHub: React.FC = () => {
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);

  const simulations = [
    {
      id: 'physics',
      title: 'Physics Lab',
      description: 'Interactive simulations for motion, forces, and energy',
      icon: Zap,
      color: 'from-blue-500 to-purple-600',
      topics: ['Projectile Motion', 'Pendulum Waves', 'Collision Physics', 'Energy Conservation']
    },
    {
      id: 'chemistry',
      title: 'Chemistry Lab',
      description: 'Build molecules and simulate chemical reactions',
      icon: Atom,
      color: 'from-green-500 to-blue-500',
      topics: ['Molecular Builder', 'Reaction Simulator', 'pH Calculator', 'Gas Laws']
    },
    {
      id: 'math',
      title: 'Math Visualizer',
      description: 'Interactive graphs and equation solving',
      icon: Calculator,
      color: 'from-purple-500 to-pink-500',
      topics: ['Function Grapher', 'Equation Solver', 'Geometry Tools', 'Statistics']
    }
  ];

  if (activeSimulation) {
    const renderSimulation = () => {
      switch (activeSimulation) {
        case 'physics':
          return <PhysicsSimulation onBack={() => setActiveSimulation(null)} />;
        case 'chemistry':
          return <ChemistrySimulation onBack={() => setActiveSimulation(null)} />;
        case 'math':
          return <MathSimulation onBack={() => setActiveSimulation(null)} />;
        default:
          return null;
      }
    };
    
    return renderSimulation();
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Interactive Simulations</h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Explore scientific concepts through hands-on simulations and experiments
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {simulations.map((simulation) => {
          const Icon = simulation.icon;
          return (
            <div key={simulation.id} className="group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${simulation.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{simulation.title}</h3>
                <p className="text-gray-600 mb-6">{simulation.description}</p>
                
                <div className="space-y-2 mb-8">
                  <h4 className="font-semibold text-gray-900 text-sm">Available Simulations:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {simulation.topics.map((topic, index) => (
                      <div key={index} className="text-xs text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={() => setActiveSimulation(simulation.id)}
                  className={`w-full bg-gradient-to-r ${simulation.color} text-white py-4 px-6 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold flex items-center justify-center group`}
                >
                  <Play className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                  Start Simulation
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

export default SimulationHub;