import React, { useState } from 'react';
import { ArrowLeft, Code, Brain, Shield, Binary } from 'lucide-react';

interface TechnologyModuleProps {
  onBack: () => void;
}

const TechnologyModule: React.FC<TechnologyModuleProps> = ({ onBack }) => {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);
  const [sortArray, setSortArray] = useState([64, 34, 25, 12, 22, 11, 90]);
  const [sortStep, setSortStep] = useState(0);
  const [binaryInput, setBinaryInput] = useState(42);
  const [encryptText, setEncryptText] = useState('HELLO');
  const [shift, setShift] = useState(3);

  const bubbleSortStep = (arr: number[], step: number) => {
    const newArr = [...arr];
    const n = newArr.length;
    let currentStep = 0;
    
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (currentStep === step && newArr[j] > newArr[j + 1]) {
          [newArr[j], newArr[j + 1]] = [newArr[j + 1], newArr[j]];
          return { array: newArr, swapped: [j, j + 1] };
        }
        if (newArr[j] > newArr[j + 1]) {
          currentStep++;
        }
      }
    }
    return { array: newArr, swapped: [] };
  };

  const nextSortStep = () => {
    setSortStep(prev => prev + 1);
  };

  const resetSort = () => {
    setSortArray([64, 34, 25, 12, 22, 11, 90]);
    setSortStep(0);
  };

  const decimalToBinary = (num: number) => {
    return num.toString(2);
  };

  const caesarCipher = (text: string, shift: number) => {
    return text.split('').map(char => {
      if (char.match(/[A-Z]/)) {
        return String.fromCharCode(((char.charCodeAt(0) - 65 + shift) % 26) + 65);
      }
      return char;
    }).join('');
  };

  const demos = [
    {
      id: 'algorithms',
      title: 'Algorithm Visualizer',
      description: 'See how sorting algorithms work step by step',
      icon: Code,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'binary',
      title: 'Binary Calculator',
      description: 'Convert between decimal and binary numbers',
      icon: Binary,
      color: 'from-green-500 to-teal-600'
    },
    {
      id: 'encryption',
      title: 'Data Encryption',
      description: 'Learn basic encryption with Caesar cipher',
      icon: Shield,
      color: 'from-purple-500 to-pink-600'
    },
    {
      id: 'ai',
      title: 'AI Decision Tree',
      description: 'Understand how AI makes decisions',
      icon: Brain,
      color: 'from-orange-500 to-red-600'
    }
  ];

  if (activeDemo === 'algorithms') {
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
          <h2 className="text-3xl font-bold text-white">Algorithm Visualizer</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Code className="h-5 w-5 mr-2 text-blue-500" />
              Bubble Sort Visualization
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-end space-x-2 h-40">
                {bubbleSortStep(sortArray, sortStep).array.map((value, index) => (
                  <div
                    key={index}
                    className={`bg-blue-500 text-white text-xs font-bold flex items-end justify-center transition-all duration-300 ${
                      bubbleSortStep(sortArray, sortStep).swapped.includes(index) ? 'bg-red-500' : 'bg-blue-500'
                    }`}
                    style={{ 
                      height: `${(value / 90) * 120}px`,
                      width: '40px'
                    }}
                  >
                    {value}
                  </div>
                ))}
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={nextSortStep}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Next Step
                </button>
                <button
                  onClick={resetSort}
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Reset
                </button>
              </div>

              <div className="text-sm text-gray-600">
                <p><strong>Step:</strong> {sortStep}</p>
                <p><strong>Algorithm:</strong> Bubble Sort compares adjacent elements and swaps them if they're in the wrong order</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">How Bubble Sort Works</h3>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">1. Compare Adjacent Elements</h4>
                <p className="text-sm text-gray-600">
                  Look at two neighboring numbers and check which is larger
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-red-100 to-pink-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">2. Swap if Needed</h4>
                <p className="text-sm text-gray-600">
                  If the left number is larger, swap their positions
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">3. Repeat Process</h4>
                <p className="text-sm text-gray-600">
                  Continue until no more swaps are needed
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Algorithm Efficiency</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• Time Complexity: O(n²)</p>
                <p>• Space Complexity: O(1)</p>
                <p>• Best for: Small datasets, educational purposes</p>
                <p>• Real use: Almost never in production!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeDemo === 'binary') {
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
          <h2 className="text-3xl font-bold text-white">Binary Calculator</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Binary className="h-5 w-5 mr-2 text-green-500" />
              Decimal to Binary Converter
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Decimal Number: {binaryInput}
                </label>
                <input
                  type="range"
                  min="0"
                  max="255"
                  value={binaryInput}
                  onChange={(e) => setBinaryInput(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Binary Result</h4>
                <div className="text-3xl font-bold text-green-600 font-mono">
                  {decimalToBinary(binaryInput).padStart(8, '0')}
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Breakdown</h4>
                <div className="space-y-2">
                  {decimalToBinary(binaryInput).padStart(8, '0').split('').map((bit, index) => {
                    const power = 7 - index;
                    const value = parseInt(bit) * Math.pow(2, power);
                    return (
                      <div key={index} className="flex justify-between text-sm">
                        <span>Position {power}: {bit} × 2^{power}</span>
                        <span className="font-bold">{value}</span>
                      </div>
                    );
                  })}
                  <div className="border-t pt-2 flex justify-between font-bold">
                    <span>Total:</span>
                    <span>{binaryInput}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Understanding Binary</h3>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Base 2 Number System</h4>
                <p className="text-sm text-gray-600">
                  Binary uses only 0s and 1s, representing ON/OFF states in computers
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Powers of 2</h4>
                <p className="text-sm text-gray-600">
                  Each position represents a power of 2: 128, 64, 32, 16, 8, 4, 2, 1
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Computer Storage</h4>
                <p className="text-sm text-gray-600">
                  8 bits = 1 byte, can represent 0-255 (256 different values)
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Real-World Uses</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Computer memory and storage</li>
                <li>• Digital communication</li>
                <li>• Image and video encoding</li>
                <li>• Internet protocols</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeDemo === 'encryption') {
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
          <h2 className="text-3xl font-bold text-white">Data Encryption</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-purple-500" />
              Caesar Cipher
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Text to Encrypt
                </label>
                <input
                  type="text"
                  value={encryptText}
                  onChange={(e) => setEncryptText(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter text (A-Z only)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shift Amount: {shift}
                </label>
                <input
                  type="range"
                  min="1"
                  max="25"
                  value={shift}
                  onChange={(e) => setShift(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-purple-50 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Encrypted Text</h4>
                <div className="text-2xl font-bold text-purple-600 font-mono">
                  {caesarCipher(encryptText, shift)}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Decryption</h4>
                <div className="text-lg font-mono text-gray-700">
                  {caesarCipher(caesarCipher(encryptText, shift), 26 - shift)}
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  (Shift back by {26 - shift} to decrypt)
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Encryption in the Modern World</h3>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">🔒 HTTPS Websites</h4>
                <p className="text-sm text-gray-600">
                  All secure websites use encryption to protect your data during transmission
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">💬 Messaging Apps</h4>
                <p className="text-sm text-gray-600">
                  WhatsApp, Signal, and others use end-to-end encryption for privacy
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">🏦 Banking</h4>
                <p className="text-sm text-gray-600">
                  Financial transactions rely on advanced encryption algorithms
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Caesar Cipher History</h4>
              <p className="text-sm text-gray-600 mb-2">
                Named after Julius Caesar, who used it to protect military messages around 50 BCE.
              </p>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• Simple substitution cipher</p>
                <p>• Easy to break with frequency analysis</p>
                <p>• Foundation for more complex ciphers</p>
                <p>• Still used for basic obfuscation</p>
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
        <h2 className="text-3xl font-bold text-white">Modern Technology</h2>
      </div>

      <div className="text-center mb-8">
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Discover the fundamental concepts behind modern computing and artificial intelligence
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {demos.map((demo) => {
          const Icon = demo.icon;
          return (
            <div key={demo.id} className="group">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${demo.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2">{demo.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{demo.description}</p>
                
                <button
                  onClick={() => setActiveDemo(demo.id)}
                  className={`w-full bg-gradient-to-r ${demo.color} text-white py-3 px-4 rounded-lg hover:shadow-lg transition-all duration-300 font-semibold text-sm`}
                >
                  Explore
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        <h3 className="text-2xl font-bold text-white mb-4">Technology Careers</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-white/80">
          <div>
            <h4 className="font-bold mb-2">💻 Software Developer</h4>
            <p className="text-sm">Create apps, websites, and computer programs</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">🛡️ Cybersecurity</h4>
            <p className="text-sm">Protect systems and data from digital threats</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">🤖 AI Engineer</h4>
            <p className="text-sm">Build intelligent systems and machine learning models</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">📊 Data Scientist</h4>
            <p className="text-sm">Analyze data to find patterns and insights</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnologyModule;