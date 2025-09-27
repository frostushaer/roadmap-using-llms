import { useState } from 'react';
import type { RoadmapNode } from '../types/index.ts';
import type { CourseModule, CourseTopic, Flashcard, MCQ } from '../types/index.ts';

export const useCourseGeneration = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Accept roadmapData (with nodes and edges) and use roadmapData.nodes for course generation
  const generateCourse = async (roadmapData: { nodes: RoadmapNode[]; edges: any[] }): Promise<CourseModule[]> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:3001/api/course', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ roadmapNodes: roadmapData.nodes })
      });
      if (!response.ok) {
        throw new Error('Failed to fetch course from backend proxy');
      }
      const data = await response.json();
      return data.modules;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate course');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };


  return { generateCourse, isLoading, error };
};