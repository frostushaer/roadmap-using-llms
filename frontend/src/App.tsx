import React, { useState } from 'react';
import type { UserProfile, RoadmapNode, RoadmapEdge, CourseModule } from './types';
import UserProfileForm from './components/UserProfileForm';
import LoadingScreen from './components/LoadingScreen';
import CourseLoadingScreen from './components/CourseLoadingScreen';
import RoadmapVisualization from './components/RoadmapVisualization';
import CourseView from './components/CourseView';
import { useRoadmapGeneration } from './hooks/useRoadmaoGeneration';
import { useCourseGeneration } from './hooks/useCourseGeneration';

type AppState = 'form' | 'loading' | 'roadmap' | 'course-loading' | 'course';

function App() {
  const [appState, setAppState] = useState<AppState>('form');
  const [, setUserProfile] = useState<UserProfile | null>(null);
  const [roadmapData, setRoadmapData] = useState<{ nodes: RoadmapNode[]; edges: RoadmapEdge[] } | null>(null);
  const [courseModules, setCourseModules] = useState<CourseModule[]>([]);
  
  const { generateRoadmap } = useRoadmapGeneration();
  const { generateCourse } = useCourseGeneration();

  const handleProfileComplete = async (profile: UserProfile) => {
    setUserProfile(profile);
    setAppState('loading');

    try {
      const roadmap = await generateRoadmap(profile);
      setRoadmapData(roadmap);
      setAppState('roadmap');
    } catch (err) {
      console.error('Failed to generate roadmap:', err);
      // In a real app, you'd show an error state
      setAppState('form');
    }
  };

  const handleBackToForm = () => {
    setAppState('form');
    setUserProfile(null);
    setRoadmapData(null);
    setCourseModules([]);
  };

  const handleGenerateCourse = async (modules: CourseModule[]) => {
    setAppState('course-loading');
    // Simulate loading time for better UX
    setTimeout(() => {
      setCourseModules(modules);
      setAppState('course');
    }, 2000);
  };

  const handleBackToRoadmap = () => {
    setAppState('roadmap');
  };

  switch (appState) {
    case 'form':
      return <UserProfileForm onComplete={handleProfileComplete} />;
    
    case 'loading':
      return <LoadingScreen />;
    
    case 'roadmap':
      return roadmapData ? (
        <RoadmapVisualization 
          initialNodes={roadmapData.nodes} 
          initialEdges={roadmapData.edges} 
          onGenerateCourse={handleGenerateCourse}
        />
      ) : null;
    
    case 'course-loading':
      return <CourseLoadingScreen />;
    
    case 'course':
      return (
        <CourseView 
          modules={courseModules} 
          onBack={handleBackToRoadmap}
        />
      );
    
    default:
      return <UserProfileForm onComplete={handleProfileComplete} />;
  }
}

export default App;