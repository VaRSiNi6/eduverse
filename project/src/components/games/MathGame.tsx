import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calculator, Timer, Star, Zap } from 'lucide-react';

interface MathGameProps {
  onBack: () => void;
}

const MathGame: React.FC<MathGameProps> = ({ onBack }) => {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'finished'>('menu');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [currentProblem, setCurrentProblem] = useState<{
    question: string;
    answer: number;
    options: number[];
    type: string;
  }>({ question: '', answer: 0, options: [], type: '' });
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [problemCount, setProblemCount] = useState(0);

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameState('finished');
    }
  }, [gameState, timeLeft]);

  const problemTypes = [
    'algebra',
    'geometry',
    'quadratic',
    'trigonometry'
  ];

  const generateProblem = () => {
    const type = problemTypes[Math.floor(Math.random() * problemTypes.length)];
    let problem;

    switch (type) {
      case 'algebra':
        problem = generateAlgebraProblem();
        break;
      case 'geometry':
        problem = generateGeometryProblem();
        break;
      case 'quadratic':
        problem = generateQuadraticProblem();
        break;
      case 'trigonometry':
        problem = generateTrigProblem();
        break;
      default:
        problem = generateAlgebraProblem();
    }

    setCurrentProblem(problem);
    setSelectedAnswer(null);
  };

  const generateAlgebraProblem = () => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 20) + 1;
    const c = Math.floor(Math.random() * 10) + 1;
    
    const answer = Math.round((b - c) / a);
    const question = `Solve for x: ${a}x + ${c} = ${b}`;
    
    const options = [
      answer,
      answer + Math.floor(Math.random() * 5) + 1,
      answer - Math.floor(Math.random() * 5) - 1,
      answer + Math.floor(Math.random() * 10) + 1
    ].sort(() => Math.random() - 0.5);

    return { question, answer, options, type: 'Algebra' };
  };

  const generateGeometryProblem = () => {
    const radius = Math.floor(Math.random() * 10) + 1;
    const answer = Math.round(Math.PI * radius * radius * 100) / 100;
    const question = `What is the area of a circle with radius ${radius}? (Use π ≈ 3.14)`;
    
    const options = [
      Math.round(answer),
      Math.round(answer * 2),
      Math.round(answer / 2),
      Math.round(answer + 5)
    ].sort(() => Math.random() - 0.5);

    return { question, answer: Math.round(answer), options, type: 'Geometry' };
  };

  const generateQuadraticProblem = () => {
    const a = 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const c = Math.floor(Math.random() * 10) + 1;
    
    const discriminant = b * b - 4 * a * c;
    const answer = Math.round((-b + Math.sqrt(Math.abs(discriminant))) / (2 * a));
    const question = `Find the positive root of: x² - ${b}x + ${c} = 0`;
    
    const options = [
      answer,
      answer + 1,
      answer - 1,
      answer + 2
    ].sort(() => Math.random() - 0.5);

    return { question, answer, options, type: 'Quadratic' };
  };

  const generateTrigProblem = () => {
    const angles = [0, 30, 45, 60, 90];
    const angle = angles[Math.floor(Math.random() * angles.length)];
    const functions = ['sin', 'cos'];
    const func = functions[Math.floor(Math.random() * functions.length)];
    
    let answer;
    if (func === 'sin') {
      answer = angle === 0 ? 0 : angle === 30 ? 0.5 : angle === 45 ? 0.71 : angle === 60 ? 0.87 : 1;
    } else {
      answer = angle === 0 ? 1 : angle === 30 ? 0.87 : angle === 45 ? 0.71 : angle === 60 ? 0.5 : 0;
    }
    
    const question = `What is ${func}(${angle}°)? (rounded to 2 decimal places)`;
    
    const options = [
      answer,
      Math.round((answer + 0.1) * 100) / 100,
      Math.round((answer - 0.1) * 100) / 100,
      Math.round((1 - answer) * 100) / 100
    ].sort(() => Math.random() - 0.5);

    return { question, answer, options, type: 'Trigonometry' };
  };

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTimeLeft(90);
    setStreak(0);
    setProblemCount(0);
    generateProblem();
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;

    setProblemCount(problemCount + 1);
    
    if (selectedAnswer === currentProblem.answer) {
      const streakBonus = Math.min(streak * 10, 50);
      const baseScore = 100;
      const totalPoints = baseScore + streakBonus;
      
      setScore(score + totalPoints);
      setStreak(streak + 1);
      setTimeLeft(timeLeft + 5); // Bonus time
    } else {
      setStreak(0);
      setTimeLeft(Math.max(0, timeLeft - 3)); // Penalty
    }

    setTimeout(() => {
      generateProblem();
    }, 1000);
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
          <h2 className="text-3xl font-bold text-white">Math Master</h2>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg max-w-2xl mx-auto text-center">
          <Calculator className="h-16 w-16 mx-auto text-purple-600 mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Mathematical Challenge</h3>
          <p className="text-gray-600 mb-8">
            Test your math skills with problems from algebra, geometry, trigonometry, and more! 
            Answer correctly to build your streak and earn bonus points.
          </p>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">Mixed</div>
              <div className="text-sm text-gray-600">Math Topics</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">90s</div>
              <div className="text-sm text-gray-600">Time Limit</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">Streak</div>
              <div className="text-sm text-gray-600">Bonus Points</div>
            </div>
          </div>

          <button
            onClick={startGame}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold text-lg"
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
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Math Master Results</h3>
          <div className="text-4xl font-bold text-purple-600 mb-6">{score} Points</div>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{problemCount}</div>
              <div className="text-sm text-gray-600">Problems Attempted</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{Math.round((score / (problemCount * 100)) * 100)}%</div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">
                {score > 1000 ? 'Expert' : score > 600 ? 'Advanced' : score > 300 ? 'Good' : 'Beginner'}
              </div>
              <div className="text-sm text-gray-600">Math Level</div>
            </div>
          </div>

          <div className="flex space-x-4 justify-center">
            <button
              onClick={startGame}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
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
          <h2 className="text-3xl font-bold text-white">Math Master</h2>
        </div>
        
        <div className="flex items-center space-x-6 text-white">
          <div className="flex items-center">
            <Star className="h-5 w-5 mr-2" />
            <span className="text-xl font-bold">{score}</span>
          </div>
          <div className="flex items-center">
            <Zap className="h-5 w-5 mr-2" />
            <span className="text-xl font-bold">{streak}</span>
          </div>
          <div className="flex items-center">
            <Timer className="h-5 w-5 mr-2" />
            <span className="text-xl font-bold">{timeLeft}s</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium mb-4">
              {currentProblem.type}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{currentProblem.question}</h3>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto mb-8">
            {currentProblem.options.map((option, index) => (
              <button
                key={index}
                onClick={() => setSelectedAnswer(option)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-lg font-semibold ${
                  selectedAnswer === option
                    ? 'border-purple-500 bg-purple-100 text-purple-800'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={submitAnswer}
              disabled={selectedAnswer === null}
              className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          </div>

          {streak > 0 && (
            <div className="mt-6 text-center">
              <div className="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full">
                <Zap className="h-4 w-4 mr-2" />
                <span className="font-semibold">{streak} Streak! +{Math.min(streak * 10, 50)} Bonus</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MathGame;