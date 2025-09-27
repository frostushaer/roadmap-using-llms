import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Play, RotateCcw, CheckCircle, XCircle, BookOpen, Brain, Target } from 'lucide-react';
import YouTube from 'react-youtube';
import type { CourseModule, CourseTopic, Flashcard, MCQ } from '../types/index.ts';

interface CourseViewProps {
  modules: CourseModule[];
  onBack: () => void;
}

const CourseView: React.FC<CourseViewProps> = ({ modules, onBack }) => {
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'content' | 'flashcards' | 'quiz'>('content');
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);
  const [showFlashcardAnswer, setShowFlashcardAnswer] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: number }>({});
  const [quizResults, setQuizResults] = useState<{ [key: string]: boolean }>({});
  const [showQuizResults, setShowQuizResults] = useState(false);

  const currentModule = modules[currentModuleIndex];
  const currentTopic = currentModule?.topics[currentTopicIndex];

  const canGoPrevious = currentModuleIndex > 0 || currentTopicIndex > 0;
  const canGoNext = currentModuleIndex < modules.length - 1 || currentTopicIndex < currentModule?.topics.length - 1;

  const handlePrevious = () => {
    if (currentTopicIndex > 0) {
      setCurrentTopicIndex(currentTopicIndex - 1);
    } else if (currentModuleIndex > 0) {
      setCurrentModuleIndex(currentModuleIndex - 1);
      setCurrentTopicIndex(modules[currentModuleIndex - 1].topics.length - 1);
    }
    resetTabState();
  };

  const handleNext = () => {
    if (currentTopicIndex < currentModule.topics.length - 1) {
      setCurrentTopicIndex(currentTopicIndex + 1);
    } else if (currentModuleIndex < modules.length - 1) {
      setCurrentModuleIndex(currentModuleIndex + 1);
      setCurrentTopicIndex(0);
    }
    resetTabState();
  };

  const resetTabState = () => {
    setActiveTab('content');
    setCurrentFlashcardIndex(0);
    setShowFlashcardAnswer(false);
    setQuizAnswers({});
    setQuizResults({});
    setShowQuizResults(false);
  };

  const handleFlashcardFlip = () => {
    setShowFlashcardAnswer(!showFlashcardAnswer);
  };

  const handleFlashcardNext = () => {
    if (currentFlashcardIndex < currentTopic.flashcards.length - 1) {
      setCurrentFlashcardIndex(currentFlashcardIndex + 1);
      setShowFlashcardAnswer(false);
    }
  };

  const handleFlashcardPrevious = () => {
    if (currentFlashcardIndex > 0) {
      setCurrentFlashcardIndex(currentFlashcardIndex - 1);
      setShowFlashcardAnswer(false);
    }
  };

  const handleQuizAnswer = (questionId: string, answerIndex: number) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleQuizSubmit = () => {
    const results: { [key: string]: boolean } = {};
    currentTopic.mcqs.forEach(mcq => {
      results[mcq.id] = quizAnswers[mcq.id] === mcq.correctAnswer;
    });
    setQuizResults(results);
    setShowQuizResults(true);
  };

  const getQuizScore = () => {
    const correct = Object.values(quizResults).filter(Boolean).length;
    const total = currentTopic.mcqs.length;
    return { correct, total, percentage: Math.round((correct / total) * 100) };
  };

  const extractVideoId = (url: string) => {
    return url;
  };

  if (!currentModule || !currentTopic) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft size={20} className="mr-2" />
                Back to Roadmap
              </button>
              <div className="h-6 w-px bg-gray-300"></div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{currentModule.title}</h1>
                <p className="text-sm text-gray-600">
                  Module {currentModuleIndex + 1} of {modules.length} • Topic {currentTopicIndex + 1} of {currentModule.topics.length}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <span className="font-medium">{currentTopic.estimatedTime}</span>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                currentModule.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                currentModule.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {currentModule.difficulty}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4">Course Progress</h3>
              <div className="space-y-2">
                {modules.map((module, moduleIdx) => (
                  <div key={module.id} className="space-y-1">
                    <div
                      className={`text-sm font-medium p-2 rounded-lg ${
                        moduleIdx === currentModuleIndex
                          ? 'bg-blue-100 text-blue-900'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {module.title}
                    </div>
                    {moduleIdx === currentModuleIndex && (
                      <div className="ml-4 space-y-1">
                        {module.topics.map((topic, topicIdx) => (
                          <button
                            key={topic.id}
                            onClick={() => {
                              setCurrentTopicIndex(topicIdx);
                              resetTabState();
                            }}
                            className={`w-full text-left text-xs p-2 rounded ${
                              topicIdx === currentTopicIndex
                                ? 'bg-blue-50 text-blue-800 border-l-2 border-blue-500'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            {topic.title.split(':')[0]}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              {/* Topic Header */}
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentTopic.title}</h2>
                <p className="text-gray-600">{currentTopic.description}</p>
              </div>

              {/* Tab Navigation */}
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {[
                    { id: 'content', label: 'Content', icon: BookOpen },
                    { id: 'flashcards', label: 'Flashcards', icon: Brain },
                    { id: 'quiz', label: 'Quiz', icon: Target }
                  ].map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                          activeTab === tab.id
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <Icon size={16} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'content' && (
                  <div className="space-y-6">
                    {/* Video Section */}
                    {currentTopic.videoUrl && (
                      <div className="bg-gray-900 rounded-lg overflow-hidden">
                        <YouTube
                          videoId={extractVideoId(currentTopic.videoUrl)}
                          opts={{
                            width: '100%',
                            height: '400',
                            playerVars: {
                              autoplay: 0,
                              modestbranding: 1,
                              rel: 0,
                            },
                          }}
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="prose max-w-none">
                      <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                        {currentTopic.content}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'flashcards' && (
                  <div className="space-y-6">
                    {currentTopic.flashcards.length > 0 ? (
                      <>
                        <div className="text-center">
                          <div className="text-sm text-gray-600 mb-4">
                            Flashcard {currentFlashcardIndex + 1} of {currentTopic.flashcards.length}
                          </div>
                          <div
                            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 min-h-[300px] flex items-center justify-center cursor-pointer transition-transform hover:scale-105 shadow-lg"
                            onClick={handleFlashcardFlip}
                          >
                            <div className="text-center">
                              <div className="text-lg font-medium text-gray-900 mb-4">
                                {showFlashcardAnswer
                                  ? currentTopic.flashcards[currentFlashcardIndex].back
                                  : currentTopic.flashcards[currentFlashcardIndex].front}
                              </div>
                              <div className="text-sm text-gray-500">
                                {showFlashcardAnswer ? 'Click to see question' : 'Click to reveal answer'}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <button
                            onClick={handleFlashcardPrevious}
                            disabled={currentFlashcardIndex === 0}
                            className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <ArrowLeft size={16} className="mr-2" />
                            Previous
                          </button>

                          <button
                            onClick={handleFlashcardFlip}
                            className="flex items-center px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                          >
                            <RotateCcw size={16} className="mr-2" />
                            Flip Card
                          </button>

                          <button
                            onClick={handleFlashcardNext}
                            disabled={currentFlashcardIndex === currentTopic.flashcards.length - 1}
                            className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Next
                            <ArrowRight size={16} className="ml-2" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-12 text-gray-500">
                        No flashcards available for this topic.
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'quiz' && (
                  <div className="space-y-6">
                    {currentTopic.mcqs.length > 0 ? (
                      <>
                        {!showQuizResults ? (
                          <>
                            {currentTopic.mcqs.map((mcq, index) => (
                              <div key={mcq.id} className="bg-gray-50 rounded-lg p-6">
                                <h4 className="font-medium text-gray-900 mb-4">
                                  {index + 1}. {mcq.question}
                                </h4>
                                <div className="space-y-2">
                                  {mcq.options.map((option, optionIndex) => (
                                    <button
                                      key={optionIndex}
                                      onClick={() => handleQuizAnswer(mcq.id, optionIndex)}
                                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                                        quizAnswers[mcq.id] === optionIndex
                                          ? 'border-blue-500 bg-blue-50 text-blue-900'
                                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                      }`}
                                    >
                                      <span className="font-medium mr-3">
                                        {String.fromCharCode(65 + optionIndex)}.
                                      </span>
                                      {option}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ))}

                            <div className="text-center">
                              <button
                                onClick={handleQuizSubmit}
                                disabled={Object.keys(quizAnswers).length !== currentTopic.mcqs.length}
                                className="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                              >
                                Submit Quiz
                              </button>
                            </div>
                          </>
                        ) : (
                          <div className="space-y-6">
                            <div className="text-center bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
                              <div className="text-3xl font-bold text-gray-900 mb-2">
                                {getQuizScore().percentage}%
                              </div>
                              <div className="text-gray-600">
                                {getQuizScore().correct} out of {getQuizScore().total} correct
                              </div>
                            </div>

                            {currentTopic.mcqs.map((mcq, index) => (
                              <div key={mcq.id} className="bg-gray-50 rounded-lg p-6">
                                <div className="flex items-start space-x-3 mb-4">
                                  {quizResults[mcq.id] ? (
                                    <CheckCircle className="text-green-500 mt-1" size={20} />
                                  ) : (
                                    <XCircle className="text-red-500 mt-1" size={20} />
                                  )}
                                  <div className="flex-1">
                                    <h4 className="font-medium text-gray-900 mb-2">
                                      {index + 1}. {mcq.question}
                                    </h4>
                                    <div className="text-sm text-gray-600 mb-2">
                                      Your answer: <span className="font-medium">
                                        {mcq.options[quizAnswers[mcq.id]]}
                                      </span>
                                    </div>
                                    {!quizResults[mcq.id] && (
                                      <div className="text-sm text-green-600 mb-2">
                                        Correct answer: <span className="font-medium">
                                          {mcq.options[mcq.correctAnswer]}
                                        </span>
                                      </div>
                                    )}
                                    <div className="text-sm text-gray-700 bg-white p-3 rounded border-l-4 border-blue-500">
                                      <strong>Explanation:</strong> {mcq.explanation}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}

                            <div className="text-center">
                              <button
                                onClick={() => {
                                  setQuizAnswers({});
                                  setQuizResults({});
                                  setShowQuizResults(false);
                                }}
                                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                              >
                                Retake Quiz
                              </button>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-center py-12 text-gray-500">
                        No quiz available for this topic.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <button
                    onClick={handlePrevious}
                    disabled={!canGoPrevious}
                    className="flex items-center px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ArrowLeft size={20} className="mr-2" />
                    Previous Topic
                  </button>

                  <div className="text-sm text-gray-500">
                    {currentModuleIndex + 1}.{currentTopicIndex + 1} of {modules.length}.{modules.reduce((acc, m) => acc + m.topics.length, 0)}
                  </div>

                  <button
                    onClick={handleNext}
                    disabled={!canGoNext}
                    className="flex items-center px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next Topic
                    <ArrowRight size={20} className="ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseView;