import React from 'react';
import { BookOpen, CheckCircle, Star, Clock, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Active Courses', value: '3', icon: BookOpen, color: 'bg-blue-500' },
    { label: 'Completed Lessons', value: '21', icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Points Earned', value: '850', icon: Star, color: 'bg-yellow-500' },
  ];

  const courses = [
    {
      title: 'Introduction to Physics',
      description: 'Learn the fundamentals of motion, forces, and energy',
      progress: 65,
      lessons: '8/12 lessons',
      timeLeft: '2 hours left',
      level: 'beginner',
      nextTopic: 'Kinetic Energy'
    },
    {
      title: 'Chemistry Basics',
      description: 'Explore atoms, molecules, and chemical reactions',
      progress: 30,
      lessons: '4/15 lessons',
      timeLeft: '3 hours left',
      level: 'beginner',
      nextTopic: 'Chemical Bonds'
    },
    {
      title: 'Algebra Fundamentals',
      description: 'Master equations, variables, and problem solving',
      progress: 85,
      lessons: '9/10 lessons',
      timeLeft: '1 hour left',
      level: 'intermediate',
      nextTopic: 'Quadratic Equations'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome back!</h2>
        <p className="text-white/80 text-lg">Ready to continue your STEM journey?</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/10 rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="text-white/70 text-sm font-medium">{stat.label}</div>
              <div className="text-3xl font-bold text-white mt-1">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Continue Learning Section */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Continue Learning</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-gray-900">{course.title}</h4>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  course.level === 'beginner' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {course.level}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{course.description}</p>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>{course.lessons}</span>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{course.timeLeft}</span>
                  </div>
                </div>
                
                <button className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Continue: {course.nextTopic}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;