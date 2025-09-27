import React from 'react';
import { BookOpen, Sparkles, Brain } from 'lucide-react';

const CourseLoadingScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="w-24 h-24 mx-auto bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center animate-pulse">
            <BookOpen size={40} className="text-white" />
          </div>
          <div className="absolute -top-2 -right-2">
            <Sparkles size={24} className="text-yellow-500 animate-bounce" />
          </div>
          <div className="absolute -bottom-2 -left-2">
            <Brain size={20} className="text-pink-500 animate-pulse" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Generating Your Personalized Course
        </h2>
        
        <div className="space-y-3 mb-8">
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
            <span>Creating course modules...</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <span>Generating interactive content...</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <span>Preparing flashcards and quizzes...</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
            <span>Curating video resources...</span>
          </div>
        </div>
        
        <div className="w-64 mx-auto bg-gray-200 rounded-full h-2">
          <div className="bg-gradient-to-r from-purple-500 to-blue-600 h-2 rounded-full animate-pulse"></div>
        </div>
        
        <p className="text-sm text-gray-500 mt-4">
          Creating your comprehensive learning experience...
        </p>
      </div>
    </div>
  );
};

export default CourseLoadingScreen;