import React, { useState } from 'react';
import { Gamepad2, Zap, Atom, Calculator, Trophy, Star } from 'lucide-react';
import PhysicsGame from './games/PhysicsGame';
import ChemistryGame from './games/ChemistryGame';
import MathGame from './games/MathGame';

const MiniGameHub: React.FC = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const games = [
    {
      id: 'physics-game',
      title: 'Physics Challenge',
      description: 'Test your physics knowledge with fun mini-games',
      icon: Zap,
      difficulty: 'Medium',
      points: 150,
      color: 'from-blue-500 to-indigo-600',
      features: ['Projectile Target', 'Force Balance', 'Energy Match']
    },
    {
      id: 'chemistry-game',
      title: 'Chemical Quest',
      description: 'Match elements and build compounds in this puzzle game',
      icon: Atom,
      difficulty: 'Easy',
      points: 120,
      color: 'from-green-500 to-teal-600',
      features: ['Element Match', 'Molecule Builder', 'Reaction Race']
    },
    {
      id: 'math-game',
      title: 'Math Master',
      description: 'Solve equations and unlock mathematical mysteries',
      icon: Calculator,
      difficulty: 'Hard',
      points: 200,
      color: 'from-purple-500 to-pink-600',
      features: ['Quick Calc', 'Equation Quest', 'Graph Challenge']
    }
  ];

  if (activeGame) {
    const renderGame = () => {
      switch (activeGame) {
        case 'physics-game':
          return <PhysicsGame onBack={() => setActiveGame(null)} />;
        case 'chemistry-game':
          return <ChemistryGame onBack={() => setActiveGame(null)} />;
        case 'math-game':
          return <MathGame onBack={() => setActiveGame(null)} />;
        default:
          return null;
      }
    };
    
    return renderGame();
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Learning Mini-Games</h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Make learning fun with these interactive educational games
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {games.map((game) => {
          const Icon = game.icon;
          return (
            <div key={game.id} className="group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${game.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-yellow-500 mb-1">
                      <Star className="h-4 w-4 mr-1" />
                      <span className="text-sm font-semibold">{game.points} pts</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      game.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                      game.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {game.difficulty}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{game.title}</h3>
                <p className="text-gray-600 mb-6">{game.description}</p>
                
                <div className="space-y-2 mb-8">
                  <h4 className="font-semibold text-gray-900 text-sm">Game Modes:</h4>
                  <div className="space-y-1">
                    {game.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <Gamepad2 className="h-4 w-4 mr-2 text-gray-400" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={() => setActiveGame(game.id)}
                  className={`w-full bg-gradient-to-r ${game.color} text-white py-4 px-6 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold flex items-center justify-center group`}
                >
                  <Gamepad2 className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                  Play Game
                  <Trophy className="h-5 w-5 ml-2 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MiniGameHub;