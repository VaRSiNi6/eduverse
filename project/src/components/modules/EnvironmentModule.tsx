import React, { useState } from 'react';
import { ArrowLeft, Leaf, Sun, Droplets, Wind, Calculator } from 'lucide-react';

interface EnvironmentModuleProps {
  onBack: () => void;
}

const EnvironmentModule: React.FC<EnvironmentModuleProps> = ({ onBack }) => {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);
  const [solarPanelArea, setSolarPanelArea] = useState(100);
  const [solarEfficiency, setSolarEfficiency] = useState(20);
  const [carbonTransport, setCarbonTransport] = useState(100);
  const [carbonEnergy, setCarbonEnergy] = useState(500);
  const [carbonFood, setCarbonFood] = useState(200);

  const calculateSolarEnergy = () => {
    const sunlightHours = 5; // Average per day
    const solarIrradiance = 1000; // W/m²
    return Math.round(solarPanelArea * (solarEfficiency / 100) * solarIrradiance * sunlightHours / 1000);
  };

  const calculateCarbonFootprint = () => {
    return Math.round(carbonTransport + carbonEnergy + carbonFood);
  };

  const demos = [
    {
      id: 'solar',
      title: 'Solar Panel Efficiency',
      description: 'Calculate energy output based on panel area and efficiency',
      icon: Sun,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 'carbon',
      title: 'Carbon Footprint Calculator',
      description: 'Estimate your environmental impact',
      icon: Leaf,
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 'water',
      title: 'Water Cycle Simulation',
      description: 'Interactive model of Earth\'s water cycle',
      icon: Droplets,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'wind',
      title: 'Wind Energy Calculator',
      description: 'Explore how wind speed affects energy generation',
      icon: Wind,
      color: 'from-gray-500 to-blue-500'
    }
  ];

  if (activeDemo === 'solar') {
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
          <h2 className="text-3xl font-bold text-white">Solar Panel Efficiency</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Sun className="h-5 w-5 mr-2 text-yellow-500" />
              Solar Panel Calculator
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Panel Area: {solarPanelArea} m²
                </label>
                <input
                  type="range"
                  min="10"
                  max="500"
                  value={solarPanelArea}
                  onChange={(e) => setSolarPanelArea(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Efficiency: {solarEfficiency}%
                </label>
                <input
                  type="range"
                  min="10"
                  max="25"
                  value={solarEfficiency}
                  onChange={(e) => setSolarEfficiency(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-yellow-50 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Daily Energy Output</h4>
                <div className="text-3xl font-bold text-yellow-600">
                  {calculateSolarEnergy()} kWh
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Based on 5 hours of peak sunlight
                </p>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Average Home Usage:</strong> 30 kWh/day</p>
                <p><strong>Carbon Offset:</strong> {Math.round(calculateSolarEnergy() * 0.7)} kg CO₂/day</p>
                <p><strong>Annual Savings:</strong> ${Math.round(calculateSolarEnergy() * 365 * 0.12)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">How Solar Panels Work</h3>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">1. Photovoltaic Effect</h4>
                <p className="text-sm text-gray-600">
                  Sunlight hits silicon cells, knocking electrons loose to create electricity
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">2. DC to AC Conversion</h4>
                <p className="text-sm text-gray-600">
                  Inverters convert direct current (DC) to alternating current (AC) for home use
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">3. Grid Integration</h4>
                <p className="text-sm text-gray-600">
                  Excess energy can be stored in batteries or fed back to the power grid
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Factors Affecting Efficiency</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Temperature (cooler is better)</li>
                <li>• Angle and orientation</li>
                <li>• Shading and cleanliness</li>
                <li>• Quality of solar cells</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeDemo === 'carbon') {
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
          <h2 className="text-3xl font-bold text-white">Carbon Footprint Calculator</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Calculator className="h-5 w-5 mr-2 text-green-500" />
              Calculate Your Impact
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Transportation: {carbonTransport} km/month
                </label>
                <input
                  type="range"
                  min="0"
                  max="2000"
                  value={carbonTransport}
                  onChange={(e) => setCarbonTransport(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Energy Usage: {carbonEnergy} kWh/month
                </label>
                <input
                  type="range"
                  min="100"
                  max="1500"
                  value={carbonEnergy}
                  onChange={(e) => setCarbonEnergy(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Food & Consumption: ${carbonFood}/month
                </label>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  value={carbonFood}
                  onChange={(e) => setCarbonFood(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Monthly Carbon Footprint</h4>
                <div className="text-3xl font-bold text-green-600">
                  {calculateCarbonFootprint()} kg CO₂
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Global average: 1,000 kg CO₂/month
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Reduce Your Impact</h3>
            
            <div className="space-y-4">
              <div className="border border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">🚗 Transportation</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Use public transport or bike</li>
                  <li>• Consider electric vehicles</li>
                  <li>• Work from home when possible</li>
                  <li>• Combine trips efficiently</li>
                </ul>
              </div>
              
              <div className="border border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-2">⚡ Energy</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Use LED light bulbs</li>
                  <li>• Improve home insulation</li>
                  <li>• Choose renewable energy</li>
                  <li>• Unplug unused devices</li>
                </ul>
              </div>
              
              <div className="border border-orange-200 rounded-lg p-4">
                <h4 className="font-bold text-orange-800 mb-2">🍎 Consumption</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Eat less meat</li>
                  <li>• Buy local and seasonal food</li>
                  <li>• Reduce food waste</li>
                  <li>• Choose sustainable products</li>
                </ul>
              </div>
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
        <h2 className="text-3xl font-bold text-white">Environmental Science</h2>
      </div>

      <div className="text-center mb-8">
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Explore environmental challenges and solutions through interactive tools and real-world calculations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  Explore Tool
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        <h3 className="text-2xl font-bold text-white mb-4">Why Environmental Science Matters</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white/80">
          <div>
            <h4 className="font-bold mb-2">🌍 Climate Change</h4>
            <p className="text-sm">Understanding greenhouse gases and their impact on global temperatures</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">♻️ Sustainability</h4>
            <p className="text-sm">Learning how to use resources responsibly for future generations</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">🔋 Renewable Energy</h4>
            <p className="text-sm">Exploring clean energy alternatives to fossil fuels</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnvironmentModule;