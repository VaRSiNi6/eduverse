import React, { useState } from 'react';
import { ArrowLeft, Settings, Wrench, Zap, Calculator } from 'lucide-react';

interface EngineeringModuleProps {
  onBack: () => void;
}

const EngineeringModule: React.FC<EngineeringModuleProps> = ({ onBack }) => {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);
  const [bridgeLength, setBridgeLength] = useState(20);
  const [bridgeLoad, setBridgeLoad] = useState(1000);
  const [gearInput, setGearInput] = useState(10);
  const [gearOutput, setGearOutput] = useState(30);

  const calculateBridgeStress = () => {
    // Simplified stress calculation for demonstration
    const stress = (bridgeLoad * bridgeLength) / 1000;
    return Math.round(stress * 100) / 100;
  };

  const calculateGearRatio = () => {
    return Math.round((gearOutput / gearInput) * 100) / 100;
  };

  const calculateMechanicalAdvantage = () => {
    return calculateGearRatio();
  };

  const demos = [
    {
      id: 'bridge',
      title: 'Bridge Load Calculator',
      description: 'Analyze structural stress and load distribution',
      icon: Settings,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'gears',
      title: 'Gear Ratio Designer',
      description: 'Design mechanical systems with gear trains',
      icon: Wrench,
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'circuits',
      title: 'Circuit Analysis',
      description: 'Calculate voltage, current, and resistance',
      icon: Zap,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  if (activeDemo === 'bridge') {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setActiveDemo(null)}
            className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Modules
          </button>
          <h2 className="text-3xl font-bold text-white">Bridge Engineering</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Calculator className="h-5 w-5 mr-2 text-blue-500" />
              Bridge Calculator
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bridge Length: {bridgeLength} meters
                </label>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={bridgeLength}
                  onChange={(e) => setBridgeLength(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Load: {bridgeLoad} kg
                </label>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  value={bridgeLoad}
                  onChange={(e) => setBridgeLoad(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Maximum Stress</h4>
                <div className="text-3xl font-bold text-blue-600">
                  {calculateBridgeStress()} MPa
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Steel yield strength: ~250 MPa
                </p>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Safety Factor:</strong> {Math.round((250 / calculateBridgeStress()) * 100) / 100}</p>
                <p><strong>Material Needed:</strong> {Math.round(bridgeLength * 2.5)} tons steel</p>
                <p><strong>Status:</strong> {calculateBridgeStress() < 200 ? '✅ Safe' : '⚠️ Needs reinforcement'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Bridge Design Principles</h3>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Tension & Compression</h4>
                <p className="text-sm text-gray-600">
                  Bridges experience both pulling (tension) and pushing (compression) forces
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Load Distribution</h4>
                <p className="text-sm text-gray-600">
                  Weight is spread across the structure to prevent failure points
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Safety Factors</h4>
                <p className="text-sm text-gray-600">
                  Engineers design bridges to handle much more than expected loads
                </p>
              </div>
            </div>

            <div className="mt-6">
              <svg width="100%" height="200" viewBox="0 0 300 150" className="border border-gray-200 rounded-lg bg-gradient-to-b from-blue-50 to-white">
                {/* Bridge deck */}
                <rect x="50" y="120" width={bridgeLength * 8} height="10" fill="#8B5A2B" />
                
                {/* Support pillars */}
                <rect x="45" y="120" width="10" height="30" fill="#666" />
                <rect x={55 + bridgeLength * 8} y="120" width="10" height="30" fill="#666" />
                
                {/* Load representation */}
                <rect x={100 + bridgeLength * 2} y="110" width="20" height="10" fill="#ef4444" />
                <text x={110 + bridgeLength * 2} y="105" textAnchor="middle" className="text-xs fill-red-600">
                  {bridgeLoad}kg
                </text>
                
                {/* Stress visualization */}
                <path
                  d={`M 60 120 Q ${60 + bridgeLength * 4} ${120 + Math.min(calculateBridgeStress() * 2, 30)} ${60 + bridgeLength * 8} 120`}
                  stroke="#ef4444"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="2,2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeDemo === 'gears') {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setActiveDemo(null)}
            className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Modules
          </button>
          <h2 className="text-3xl font-bold text-white">Gear Systems</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Wrench className="h-5 w-5 mr-2 text-orange-500" />
              Gear Ratio Calculator
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Input Gear Teeth: {gearInput}
                </label>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={gearInput}
                  onChange={(e) => setGearInput(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Output Gear Teeth: {gearOutput}
                </label>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={gearOutput}
                  onChange={(e) => setGearOutput(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-orange-50 rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">Gear Ratio</h4>
                  <div className="text-2xl font-bold text-orange-600">
                    {calculateGearRatio()}:1
                  </div>
                </div>
                
                <div className="bg-red-50 rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">Mechanical Advantage</h4>
                  <div className="text-2xl font-bold text-red-600">
                    {calculateMechanicalAdvantage()}x
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Speed Ratio:</strong> Output speed = Input speed ÷ {calculateGearRatio()}</p>
                <p><strong>Torque Ratio:</strong> Output torque = Input torque × {calculateGearRatio()}</p>
                <p><strong>Application:</strong> {calculateGearRatio() > 1 ? 'Speed reduction, torque increase' : 'Speed increase, torque reduction'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Gear Applications</h3>
            
            <div className="space-y-4">
              <div className="border border-orange-200 rounded-lg p-4">
                <h4 className="font-bold text-orange-800 mb-2">🚗 Automotive</h4>
                <p className="text-sm text-gray-600 mb-2">
                  Transmissions use gears to match engine speed to wheel speed
                </p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Low gear: High torque for starting</li>
                  <li>• High gear: High speed for highway</li>
                </ul>
              </div>
              
              <div className="border border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-2">🏭 Manufacturing</h4>
                <p className="text-sm text-gray-600 mb-2">
                  Precise speed and force control for machinery
                </p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• CNC machines</li>
                  <li>• Assembly line conveyors</li>
                </ul>
              </div>
              
              <div className="border border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">🔧 Hand Tools</h4>
                <p className="text-sm text-gray-600 mb-2">
                  Mechanical advantage for manual operations
                </p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Hand drills</li>
                  <li>• Wrenches and ratchets</li>
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <svg width="100%" height="200" viewBox="0 0 300 200" className="border border-gray-200 rounded-lg bg-gray-50">
                {/* Input gear */}
                <circle cx="100" cy="100" r={gearInput * 1.5} fill="#f97316" stroke="#ea580c" strokeWidth="2" />
                <text x="100" y="105" textAnchor="middle" className="text-xs fill-white font-bold">
                  {gearInput}
                </text>
                
                {/* Output gear */}
                <circle cx={200} cy="100" r={gearOutput * 1.5} fill="#ef4444" stroke="#dc2626" strokeWidth="2" />
                <text x="200" y="105" textAnchor="middle" className="text-xs fill-white font-bold">
                  {gearOutput}
                </text>
                
                {/* Connection line */}
                <line x1={100 + gearInput * 1.5} y1="100" x2={200 - gearOutput * 1.5} y2="100" stroke="#666" strokeWidth="1" strokeDasharray="2,2" />
                
                {/* Labels */}
                <text x="100" y="170" textAnchor="middle" className="text-sm fill-gray-600">Input</text>
                <text x="200" y="170" textAnchor="middle" className="text-sm fill-gray-600">Output</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Modules
        </button>
        <h2 className="text-3xl font-bold text-white">Engineering Applications</h2>
      </div>

      <div className="text-center mb-8">
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Explore engineering principles through practical calculations and real-world design challenges
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {demos.map((demo) => {
          const Icon = demo.icon;
          return (
            <div key={demo.id} className="group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${demo.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{demo.title}</h3>
                <p className="text-gray-600 mb-6">{demo.description}</p>
                
                <button
                  onClick={() => setActiveDemo(demo.id)}
                  className={`w-full bg-gradient-to-r ${demo.color} text-white py-4 px-6 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold`}
                >
                  Open Calculator
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        <h3 className="text-2xl font-bold text-white mb-4">Engineering in Everyday Life</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white/80">
          <div>
            <h4 className="font-bold mb-2">🏗️ Civil Engineering</h4>
            <p className="text-sm">Building safe structures like bridges, roads, and skyscrapers</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">⚙️ Mechanical Engineering</h4>
            <p className="text-sm">Designing machines, engines, and mechanical systems</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">🔌 Electrical Engineering</h4>
            <p className="text-sm">Creating circuits, electronics, and power systems</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EngineeringModule;