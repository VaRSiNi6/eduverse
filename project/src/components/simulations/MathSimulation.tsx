import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calculator, TrendingUp } from 'lucide-react';

interface MathSimulationProps {
  onBack: () => void;
}

const MathSimulation: React.FC<MathSimulationProps> = ({ onBack }) => {
  const [equation, setEquation] = useState('x^2 - 4');
  const [xRange, setXRange] = useState({ min: -5, max: 5 });
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    calculatePoints();
  }, [equation, xRange]);

  const calculatePoints = () => {
    const newPoints = [];
    const step = (xRange.max - xRange.min) / 100;
    
    for (let x = xRange.min; x <= xRange.max; x += step) {
      try {
        let y = evaluateExpression(equation, x);
        if (!isNaN(y) && isFinite(y)) {
          newPoints.push({ x, y });
        }
      } catch (error) {
        // Skip invalid points
      }
    }
    setPoints(newPoints);
  };

  const evaluateExpression = (expr: string, x: number): number => {
    // Simple expression evaluator for basic math functions
    const sanitized = expr
      .replace(/\^/g, '**')
      .replace(/x/g, x.toString())
      .replace(/sin/g, 'Math.sin')
      .replace(/cos/g, 'Math.cos')
      .replace(/tan/g, 'Math.tan')
      .replace(/log/g, 'Math.log')
      .replace(/sqrt/g, 'Math.sqrt');
    
    return eval(sanitized);
  };

  const SVGGraph = () => {
    const width = 500;
    const height = 400;
    const padding = 40;
    
    if (points.length === 0) return null;

    const xMin = Math.min(...points.map(p => p.x));
    const xMax = Math.max(...points.map(p => p.x));
    const yMin = Math.min(...points.map(p => p.y));
    const yMax = Math.max(...points.map(p => p.y));

    const scaleX = (x: number) => padding + ((x - xMin) / (xMax - xMin)) * (width - 2 * padding);
    const scaleY = (y: number) => height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);

    const pathData = points
      .map((point, index) => {
        const x = scaleX(point.x);
        const y = scaleY(point.y);
        return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
      })
      .join(' ');

    return (
      <svg width={width} height={height} className="border border-gray-200 rounded-lg bg-white">
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f3f4f6" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Axes */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#374151" strokeWidth="2" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#374151" strokeWidth="2" />
        
        {/* Function curve */}
        <path d={pathData} fill="none" stroke="#6366f1" strokeWidth="3" />
        
        {/* Axis labels */}
        <text x={width - 20} y={height - padding + 20} textAnchor="middle" className="text-sm fill-gray-600">x</text>
        <text x={padding - 20} y={20} textAnchor="middle" className="text-sm fill-gray-600">y</text>
      </svg>
    );
  };

  const predefinedFunctions = [
    { name: 'Quadratic', equation: 'x^2 - 4' },
    { name: 'Cubic', equation: 'x^3 - 3*x' },
    { name: 'Sine Wave', equation: 'Math.sin(x)' },
    { name: 'Exponential', equation: 'Math.pow(2, x)' },
    { name: 'Square Root', equation: 'Math.sqrt(Math.abs(x))' },
    { name: 'Absolute Value', equation: 'Math.abs(x)' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Simulations
        </button>
        <h2 className="text-3xl font-bold text-white">Math Visualizer</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Graph */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Function Graph
            </h3>
            <div className="flex justify-center">
              <SVGGraph />
            </div>
            
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Current Function:</p>
              <code className="text-lg font-mono text-indigo-600">y = {equation}</code>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Calculator className="h-5 w-5 mr-2" />
              Function Input
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter Function (use x as variable):
                </label>
                <input
                  type="text"
                  value={equation}
                  onChange={(e) => setEquation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., x^2 + 2*x - 1"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">X Min:</label>
                  <input
                    type="number"
                    value={xRange.min}
                    onChange={(e) => setXRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">X Max:</label>
                  <input
                    type="number"
                    value={xRange.max}
                    onChange={(e) => setXRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Functions</h3>
            <div className="space-y-2">
              {predefinedFunctions.map((func, index) => (
                <button
                  key={index}
                  onClick={() => setEquation(func.equation)}
                  className="w-full text-left px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <div className="font-medium">{func.name}</div>
                  <code className="text-xs text-gray-600">{func.equation}</code>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Math Functions</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><code>x^2</code> - Square</p>
              <p><code>Math.sin(x)</code> - Sine</p>
              <p><code>Math.cos(x)</code> - Cosine</p>
              <p><code>Math.sqrt(x)</code> - Square root</p>
              <p><code>Math.abs(x)</code> - Absolute value</p>
              <p><code>Math.log(x)</code> - Natural log</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MathSimulation;