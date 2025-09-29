import React, { useState, useEffect } from 'react';
import { ArrowLeft, Atom, Timer, Star, Trophy } from 'lucide-react';

interface ChemistryGameProps {
  onBack: () => void;
}

interface Element {
  symbol: string;
  name: string;
  atomicNumber: number;
  color: string;
}

const ChemistryGame: React.FC<ChemistryGameProps> = ({ onBack }) => {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'finished'>('menu');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [currentRound, setCurrentRound] = useState(1);
  const [targetMolecule, setTargetMolecule] = useState<{ formula: string; name: string; elements: string[] }>({
    formula: 'H2O',
    name: 'Water',
    elements: ['H', 'H', 'O']
  });
  const [selectedElements, setSelectedElements] = useState<string[]>([]);

  const elements: Element[] = [
    { symbol: 'H', name: 'Hydrogen', atomicNumber: 1, color: 'bg-gray-400' },
    { symbol: 'C', name: 'Carbon', atomicNumber: 6, color: 'bg-gray-800' },
    { symbol: 'N', name: 'Nitrogen', atomicNumber: 7, color: 'bg-blue-500' },
    { symbol: 'O', name: 'Oxygen', atomicNumber: 8, color: 'bg-red-500' },
    { symbol: 'F', name: 'Fluorine', atomicNumber: 9, color: 'bg-green-500' },
    { symbol: 'Na', name: 'Sodium', atomicNumber: 11, color: 'bg-purple-500' },
    { symbol: 'Cl', name: 'Chlorine', atomicNumber: 17, color: 'bg-yellow-500' },
    { symbol: 'Ca', name: 'Calcium', atomicNumber: 20, color: 'bg-orange-500' }
  ];

  const molecules = [
    { formula: 'H2O', name: 'Water', elements: ['H', 'H', 'O'] },
    { formula: 'CO2', name: 'Carbon Dioxide', elements: ['C', 'O', 'O'] },
    { formula: 'NH3', name: 'Ammonia', elements: ['N', 'H', 'H', 'H'] },
    { formula: 'CH4', name: 'Methane', elements: ['C', 'H', 'H', 'H', 'H'] },
    { formula: 'NaCl', name: 'Salt', elements: ['Na', 'Cl'] },
    { formula: 'CaCl2', name: 'Calcium Chloride', elements: ['Ca', 'Cl', 'Cl'] },
    { formula: 'H2', name: 'Hydrogen Gas', elements: ['H', 'H'] },
    { formula: 'O2', name: 'Oxygen Gas', elements: ['O', 'O'] }
  ];

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameState('finished');
    }
  }, [gameState, timeLeft]);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTimeLeft(120);
    setCurrentRound(1);
    generateNewTarget();
    setSelectedElements([]);
  };

  const generateNewTarget = () => {
    const randomMolecule = molecules[Math.floor(Math.random() * molecules.length)];
    setTargetMolecule(randomMolecule);
  };

  const addElement = (symbol: string) => {
    if (selectedElements.length < 10) {
      setSelectedElements([...selectedElements, symbol]);
    }
  };

  const removeElement = (index: number) => {
    setSelectedElements(selectedElements.filter((_, i) => i !== index));
  };

  const checkAnswer = () => {
    const sortedSelected = [...selectedElements].sort();
    const sortedTarget = [...targetMolecule.elements].sort();
    
    if (JSON.stringify(sortedSelected) === JSON.stringify(sortedTarget)) {
      const points = Math.max(100, 200 - (selectedElements.length - targetMolecule.elements.length) * 10);
      setScore(score + points);
      setCurrentRound(currentRound + 1);
      generateNewTarget();
      setSelectedElements([]);
      
      // Bonus time for correct answers
      setTimeLeft(timeLeft + 10);
    } else {
      // Small penalty for wrong answer
      setTimeLeft(Math.max(0, timeLeft - 5));
    }
  };

  const clearSelection = () => {
    setSelectedElements([]);
  };

  if (gameState === 'menu') {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Games
          </button>
          <h2 className="text-3xl font-bold text-white">Chemical Quest</h2>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg max-w-2xl mx-auto text-center">
          <Atom className="h-16 w-16 mx-auto text-green-600 mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Molecule Builder Challenge</h3>
          <p className="text-gray-600 mb-8">
            Build molecules by selecting the correct elements! Match the target molecule formula 
            to score points. You have 2 minutes to build as many molecules as possible.
          </p>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">Chemistry</div>
              <div className="text-sm text-gray-600">Molecular Structure</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">120s</div>
              <div className="text-sm text-gray-600">Time Limit</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">Points</div>
              <div className="text-sm text-gray-600">Per Molecule</div>
            </div>
          </div>

          <button
            onClick={startGame}
            className="px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold text-lg"
          >
            Start Game
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Games
          </button>
          <h2 className="text-3xl font-bold text-white">Game Over</h2>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg max-w-2xl mx-auto text-center">
          <Trophy className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Chemistry Master!</h3>
          <div className="text-4xl font-bold text-green-600 mb-6">{score} Points</div>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{currentRound - 1}</div>
              <div className="text-sm text-gray-600">Molecules Built</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">
                {score > 800 ? 'Expert' : score > 400 ? 'Advanced' : score > 200 ? 'Good' : 'Beginner'}
              </div>
              <div className="text-sm text-gray-600">Chemistry Level</div>
            </div>
          </div>

          <div className="flex space-x-4 justify-center">
            <button
              onClick={startGame}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Play Again
            </button>
            <button
              onClick={() => setGameState('menu')}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Main Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Games
          </button>
          <h2 className="text-3xl font-bold text-white">Chemical Quest</h2>
        </div>
        
        <div className="flex items-center space-x-6 text-white">
          <div className="flex items-center">
            <Star className="h-5 w-5 mr-2" />
            <span className="text-xl font-bold">{score}</span>
          </div>
          <div className="flex items-center">
            <Timer className="h-5 w-5 mr-2" />
            <span className="text-xl font-bold">{timeLeft}s</span>
          </div>
          <div className="text-sm">Round {currentRound}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Target and Building Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Target Molecule */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Target Molecule</h3>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{targetMolecule.formula}</div>
              <div className="text-lg text-gray-700">{targetMolecule.name}</div>
              <p className="text-sm text-gray-500 mt-2">Build this molecule to score points!</p>
            </div>
          </div>

          {/* Element Selection */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Select Elements</h3>
            <div className="grid grid-cols-4 gap-4 mb-6">
              {elements.map((element, index) => (
                <button
                  key={index}
                  onClick={() => addElement(element.symbol)}
                  className={`${element.color} text-white p-4 rounded-lg hover:scale-105 transition-transform duration-200 shadow-md`}
                >
                  <div className="text-lg font-bold">{element.symbol}</div>
                  <div className="text-xs">{element.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Current Selection */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Your Molecule</h3>
            <div className="min-h-24 border-2 border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center">
              {selectedElements.length === 0 ? (
                <p className="text-gray-500">Select elements to build your molecule</p>
              ) : (
                <div className="flex items-center space-x-2 flex-wrap">
                  {selectedElements.map((symbol, index) => {
                    const element = elements.find(e => e.symbol === symbol);
                    return (
                      <button
                        key={index}
                        onClick={() => removeElement(index)}
                        className={`${element?.color} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold hover:scale-110 transition-transform duration-200 relative group`}
                      >
                        {symbol}
                        <div className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                          ×
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            
            <div className="flex space-x-4 mt-4">
              <button
                onClick={checkAnswer}
                disabled={selectedElements.length === 0}
                className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Check Molecule
              </button>
              <button
                onClick={clearSelection}
                className="px-4 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Help and Tips */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">How to Play</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>1. Look at the target molecule formula</p>
              <p>2. Select the correct elements from the periodic table</p>
              <p>3. Click "Check Molecule" when ready</p>
              <p>4. Correct molecules give you points and bonus time!</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Chemistry Tips</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• H₂O = 2 Hydrogen + 1 Oxygen</p>
              <p>• CO₂ = 1 Carbon + 2 Oxygen</p>
              <p>• NH₃ = 1 Nitrogen + 3 Hydrogen</p>
              <p>• Numbers in formulas show quantity</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Score</h3>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{score}</div>
              <div className="text-sm text-gray-600">Total Points</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChemistryGame;