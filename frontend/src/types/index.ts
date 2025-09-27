export interface UserProfile {
  personalInfo: {
    name: string;
    email: string;
    currentRole: string;
    experience: string;
  };
  goals: {
    targetRole: string;
    timeline: string;
    priority: string;
    motivation: string;
  };
  skills: {
    currentSkills: string[];
    preferredLanguages: string[];
    interests: string[];
  };
  preferences: {
    learningStyle: string;
    timeCommitment: string;
    budget: string;
    format: string;
  };
}

export interface RoadmapNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: {
    label: string;
    description?: string;
    duration?: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    resources?: Resource[];
    completed?: boolean;
  };
}

export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'course' | 'documentation';
  url: string;
  duration?: string;
  description?: string;
}

export interface RoadmapEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  topics: CourseTopic[];
}

export interface CourseTopic {
  id: string;
  title: string;
  description: string;
  content: string;
  videoUrl?: string;
  flashcards: Flashcard[];
  mcqs: MCQ[];
  resources: Resource[];
  estimatedTime: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface CourseProgress {
  moduleId: string;
  topicId: string;
  completed: boolean;
  score?: number;
  timeSpent: number;
}