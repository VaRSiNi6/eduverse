import React, { useState, useEffect } from 'react';
import { ArrowLeft, Target, Timer, Star, RotateCcw } from 'lucide-react';

interface PhysicsGameProps {
  onBack: () => void;
}

const PhysicsGame: React.FC<PhysicsGameProps> = ({ onBack }) => {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'finished'>('menu');
  const [currentLevel, setCurrentLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [targetPosition, setTargetPosition] = useState({ x: 300, y: 200 });
  const [cannonAngle, setCannonAngle] = useState(45);
  const [cannonPower, setCannonPower] = useState(50);
  const [projectiles, setProjectiles] = useState<Array<{ x: number; y: number; vx: number; vy: number; id: number }>>([]);

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameState('finished');
    }
  }, [gameState, timeLeft]);

  useEffect(() => {
    if (gameState === 'playing') {
      const interval = setInterval(() => {
        setProjectiles(prev => prev.map(projectile => ({
          ...projectile,
          x: projectile.x + projectile.vx,
          y: projectile.y + projectile.vy,
          vy: projectile.vy + 0.2 // gravity
        })).filter(projectile => 
          projectile.y < 400 && 
          projectile.x < 500 &&
          projectile.x > 0
        ));
      }, 16);

      return () => clearInterval(interval);
    }
  }, [gameState]);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTimeLeft(60);
    setCurrentLevel(1);
    generateNewTarget();
  };

  const generateNewTarget = () => {
    setTargetPosition({
      x: Math.random() * 300 + 150,
      y: Math.random() * 200 + 100
    });
  };

  const fireCannon = () => {
    const radians = (cannonAngle * Math.PI) / 180;
    const vx = Math.cos(radians) * (cannonPower / 5);
    const vy = -Math.sin(radians) * (cannonPower / 5);
    
    const newProjectile = {
      x: 50,
      y: 350,
      vx,
      vy,
      id: Date.now()
    };

    setProjectiles(prev => [...prev, newProjectile]);

    // Check for hits after a delay
    setTimeout(() => {
      setProjectiles(prev => {
        const updatedProjectiles = prev.filter(p => {
          const distance = Math.sqrt(
            Math.pow(p.x - targetPosition.x, 2) + 
            Math.pow(p.y - targetPosition.y, 2)
          );
          
          if (distance < 30) {
            setScore(s => s + 100);
            generateNewTarget();
            return false;
          }
          return true;
        });
        return updatedProjectiles;
      });
    }, 100);
  };

  const resetGame = () => {
    setGameState('menu');
    setProjectiles([]);
    setScore(0);
    setTimeLeft(60);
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
          <h2 className="text-3xl font-bold text-white">Physics Target Game</h2>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg max-w-2xl mx-auto text-center">
          <Target className="h-16 w-16 mx-auto text-indigo-600 mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Cannon Target Practice</h3>
          <p className="text-gray-600 mb-8">
            Use physics principles to hit targets! Adjust the angle and power of your cannon to score points. 
            You have 60 seconds to hit as many targets as possible.
          </p>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">Physics</div>
              <div className="text-sm text-gray-600">Projectile Motion</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">60s</div>
              <div className="text-sm text-gray-600">Time Limit</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">100pts</div>
              <div className="text-sm text-gray-600">Per Target</div>
            </div>
          </div>

          <button
            onClick={startGame}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold text-lg"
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
          <Star className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Final Score</h3>
          <div className="text-4xl font-bold text-indigo-600 mb-6">{score} Points</div>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{Math.floor(score / 100)}</div>
              <div className="text-sm text-gray-600">Targets Hit</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{score > 500 ? 'Expert' : score > 200 ? 'Good' : 'Beginner'}</div>
              <div className="text-sm text-gray-600">Physics Level</div>
            </div>
          </div>

          <div className="flex space-x-4 justify-center">
            <button
              onClick={startGame}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Play Again
            </button>
            <button
              onClick={resetGame}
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
          <h2 className="text-3xl font-bold text-white">Physics Target Game</h2>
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
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Game Canvas */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <svg width="500" height="400" className="border border-gray-200 rounded-lg bg-gradient-to-b from-blue-200 to-green-200">
              {/* Ground */}
              <rect x="0" y="380" width="500" height="20" fill="#8B5A2B" />
              
              {/* Cannon */}
              <g transform={`translate(50, 350)`}>
                <circle cx="0" cy="0" r="15" fill="#4B5563" />
                <line 
                  x1="0" 
                  y1="0" 
                  x2={Math.cos((cannonAngle * Math.PI) / 180) * 30}
                  y2={-Math.sin((cannonAngle * Math.PI) / 180) * 30}
                  stroke="#374151" 
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </g>
              
              {/* Target */}
              <g transform={`translate(${targetPosition.x}, ${targetPosition.y})`}>
                <circle cx="0" cy="0" r="30" fill="#ef4444" opacity="0.8" />
                <circle cx="0" cy="0" r="20" fill="#fff" opacity="0.8" />
                <circle cx="0" cy="0" r="10" fill="#ef4444" opacity="0.8" />
              </g>
              
              {/* Projectiles */}
              {projectiles.map(projectile => (
                <circle 
                  key={projectile.id}
                  cx={projectile.x} 
                  cy={projectile.y} 
                  r="4" 
                  fill="#1f2937" 
                />
              ))}
            </svg>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Cannon Controls</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Angle: {cannonAngle}°
                </label>
                <input
                  type="range"
                  min="10"
                  max="80"
                  value={cannonAngle}
                  onChange={(e) => setCannonAngle(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Power: {cannonPower}%
                </label>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={cannonPower}
                  onChange={(e) => setCannonPower(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <button
                onClick={fireCannon}
                className="w-full bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center"
              >
                <Target className="h-4 w-4 mr-2" />
                FIRE!
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Physics Tips</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Higher angles travel farther but slower</p>
              <p>• 45° gives maximum range</p>
              <p>• More power = higher velocity</p>
              <p>• Gravity pulls projectiles down</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhysicsGame;