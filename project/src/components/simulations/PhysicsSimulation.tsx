import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Play, Pause, RotateCcw, Sliders } from 'lucide-react';

interface PhysicsSimulationProps {
  onBack: () => void;
}

const PhysicsSimulation: React.FC<PhysicsSimulationProps> = ({ onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [velocity, setVelocity] = useState(50);
  const [angle, setAngle] = useState(45);
  const [gravity, setGravity] = useState(9.81);
  const animationRef = useRef<number>();

  // Projectile motion simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    const startX = 50;
    const startY = canvas.height - 50;
    const velocityX = velocity * Math.cos((angle * Math.PI) / 180);
    const velocityY = -velocity * Math.sin((angle * Math.PI) / 180);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw ground
      ctx.fillStyle = '#10b981';
      ctx.fillRect(0, canvas.height - 40, canvas.width, 40);

      // Calculate position
      const x = startX + velocityX * time;
      const y = startY + velocityY * time + 0.5 * gravity * time * time;

      // Draw trajectory path
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      for (let t = 0; t <= time; t += 0.1) {
        const pathX = startX + velocityX * t;
        const pathY = startY + velocityY * t + 0.5 * gravity * t * t;
        
        if (t === 0) {
          ctx.moveTo(pathX, pathY);
        } else {
          ctx.lineTo(pathX, pathY);
        }
      }
      ctx.stroke();

      // Draw projectile
      if (y <= canvas.height - 50) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, 2 * Math.PI);
        ctx.fill();

        // Draw velocity vector
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + velocityX * 0.5, y + (velocityY + gravity * time) * 0.5);
        ctx.stroke();

        time += 0.02;
      } else {
        setIsPlaying(false);
      }

      if (isPlaying) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    if (isPlaying) {
      animate();
    } else {
      // Draw static state
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(0, canvas.height - 40, canvas.width, 40);
      
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(startX, startY, 8, 0, 2 * Math.PI);
      ctx.fill();
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, velocity, angle, gravity]);

  const resetSimulation = () => {
    setIsPlaying(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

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
        <h2 className="text-3xl font-bold text-white">Physics Simulation</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Canvas */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Projectile Motion</h3>
            <canvas
              ref={canvasRef}
              width={600}
              height={400}
              className="border border-gray-200 rounded-lg w-full"
            />
            
            <div className="flex items-center space-x-4 mt-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                {isPlaying ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                {isPlaying ? 'Pause' : 'Start'}
              </button>
              
              <button
                onClick={resetSimulation}
                className="flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <Sliders className="h-5 w-5 mr-2 text-indigo-600" />
              <h3 className="text-lg font-bold text-gray-900">Parameters</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Initial Velocity: {velocity} m/s
                </label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={velocity}
                  onChange={(e) => setVelocity(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Launch Angle: {angle}°
                </label>
                <input
                  type="range"
                  min="15"
                  max="75"
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gravity: {gravity} m/s²
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="0.1"
                  value={gravity}
                  onChange={(e) => setGravity(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Physics Concepts</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div>
                <strong>Range:</strong> Distance traveled horizontally
              </div>
              <div>
                <strong>Maximum Height:</strong> Highest point of trajectory
              </div>
              <div>
                <strong>Time of Flight:</strong> Total time in air
              </div>
              <div>
                <strong>Velocity Vector:</strong> Speed and direction (yellow arrow)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhysicsSimulation;